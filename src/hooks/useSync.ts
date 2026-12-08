'use client';

import { useEffect, useRef, useCallback } from 'react';
import { mutate } from 'swr';

interface SyncEvent {
  type: 'applications' | 'interviews' | 'connected';
  timestamp: number;
}

export function useSync(enabled = true) {
  const eventSourceRef = useRef<EventSource | null>(null);
  const fallbackIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const reconnectAttempts = useRef(0);
  const maxReconnectAttempts = 5;

  const handleMessage = useCallback((event: MessageEvent) => {
    try {
      const data: SyncEvent = JSON.parse(event.data);
      
      if (data.type === 'applications' || data.type === 'interviews') {
        // Invalidate SWR cache for both endpoints
        mutate(`/api/${data.type}`, undefined, { revalidate: true });
      }
    } catch {
      // Ignore parse errors
    }
  }, []);

  const connect = useCallback(() => {
    if (!enabled || typeof EventSource === 'undefined') {
      // Fallback to polling if SSE not supported
      startFallbackPolling();
      return;
    }

    try {
      const es = new EventSource('/api/sync/stream');
      eventSourceRef.current = es;

      es.onopen = () => {
        reconnectAttempts.current = 0;
      };

      es.onmessage = handleMessage;

      es.onerror = () => {
        es.close();
        eventSourceRef.current = null;
        
        if (reconnectAttempts.current < maxReconnectAttempts) {
          reconnectAttempts.current++;
          const delay = Math.min(1000 * Math.pow(2, reconnectAttempts.current), 30000);
          reconnectTimeoutRef.current = setTimeout(connect, delay);
        } else {
          // Max retries reached, fallback to polling
          startFallbackPolling();
        }
      };
    } catch {
      startFallbackPolling();
    }
  }, [enabled, handleMessage]);

  const startFallbackPolling = useCallback(() => {
    if (fallbackIntervalRef.current) return;
    
    fallbackIntervalRef.current = setInterval(async () => {
      try {
        await Promise.all([
          mutate('/api/applications', undefined, { revalidate: true }),
          mutate('/api/interviews', undefined, { revalidate: true }),
        ]);
      } catch {
        // Ignore polling errors
      }
    }, 30000); // 30s fallback polling
  }, []);

  const stopFallbackPolling = useCallback(() => {
    if (fallbackIntervalRef.current) {
      clearInterval(fallbackIntervalRef.current);
      fallbackIntervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (!enabled) return;

    connect();

    return () => {
      if (eventSourceRef.current) {
        eventSourceRef.current.close();
      }
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
      stopFallbackPolling();
    };
  }, [connect, stopFallbackPolling]);

  return {
    isConnected: eventSourceRef.current?.readyState === EventSource.OPEN,
  };
}