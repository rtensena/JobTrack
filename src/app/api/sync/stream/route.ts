import { addClient, removeClient, startSyncPolling } from '@/lib/sync-server';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET() {
  // Start polling when first client connects
  startSyncPolling(15000);

  const stream = new ReadableStream({
    start(controller) {
      addClient(controller);
    },
    cancel() {
      // Client disconnected
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      'Connection': 'keep-alive',
    },
  });
}