import { readApplications, readInterviews } from '@/lib/sheets';

type DataType = 'applications' | 'interviews';

interface LastKnown {
  applications: number;
  interviews: number;
}

let lastKnown: LastKnown = { applications: 0, interviews: 0 };
let pollingInterval: NodeJS.Timeout | null = null;

/**
 * Get the latest update timestamp from data
 * Returns the max timestamp/row index as a proxy for "last modified"
 */
async function getLatestTimestamp(type: DataType): Promise<number> {
  try {
    if (type === 'applications') {
      const apps = await readApplications();
      // Use the max row index (or a date field if available) as timestamp
      return apps.length;
    } else {
      const interviews = await readInterviews();
      return interviews.length;
    }
  } catch {
    return 0;
  }
}

/**
 * Start the background polling for changes
 */
export function startSyncPolling(intervalMs = 15000) {
  if (pollingInterval) return;

  // Initialize lastKnown
  Promise.all([
    getLatestTimestamp('applications'),
    getLatestTimestamp('interviews'),
  ]).then(([apps, ints]) => {
    lastKnown = { applications: apps, interviews: ints };
  });

  pollingInterval = setInterval(async () => {
    try {
      const [appsCount, intsCount] = await Promise.all([
        getLatestTimestamp('applications'),
        getLatestTimestamp('interviews'),
      ]);

      if (appsCount !== lastKnown.applications) {
        lastKnown.applications = appsCount;
        notifyClients({ type: 'applications', timestamp: Date.now() });
      }

      if (intsCount !== lastKnown.interviews) {
        lastKnown.interviews = intsCount;
        notifyClients({ type: 'interviews', timestamp: Date.now() });
      }
    } catch (error) {
      console.error('Sync polling error:', error);
    }
  }, intervalMs);

  console.log(`Sync polling started (${intervalMs}ms interval)`);
}

export function stopSyncPolling() {
  if (pollingInterval) {
    clearInterval(pollingInterval);
    pollingInterval = null;
    console.log('Sync polling stopped');
  }
}

// SSE client management
const clients: Set<ReadableStreamDefaultController> = new Set();

function notifyClients(event: { type: DataType; timestamp: number }) {
  const data = `data: ${JSON.stringify(event)}\n\n`;
  clients.forEach(client => {
    try {
      client.enqueue(new TextEncoder().encode(data));
    } catch {
      // Client disconnected, will be cleaned up on next check
    }
  });
}

export function addClient(controller: ReadableStreamDefaultController) {
  clients.add(controller);
  // Send initial connected event
  controller.enqueue(new TextEncoder().encode(`data: ${JSON.stringify({ type: 'connected', timestamp: Date.now() })}\n\n`));
}

export function removeClient(controller: ReadableStreamDefaultController) {
  clients.delete(controller);
}