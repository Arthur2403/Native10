import { useCallback, useEffect, useState } from 'react';

export interface FetchState<T> {
  data: T | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useFetch<T>(url: string): FetchState<T> {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [trigger, setTrigger] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let isActive = true;

    const load = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const res = await fetch(url, { signal: controller.signal });

        if (!res.ok) {
          throw new Error(`Помилка запиту: ${res.status} ${res.statusText}`.trim());
        }

        const json = (await res.json()) as T;

        if (isActive) {
          setData(json);
          setError(null);
        }
      } catch (err) {
        // Aborting is intentional (unmount / url change), so it is not an error.
        if (err instanceof Error && err.name === 'AbortError') {
          return;
        }

        if (isActive) {
          setError(err instanceof Error ? err.message : 'Не вдалося завантажити дані');
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    load();

    return () => {
      isActive = false;
      controller.abort();
    };
  }, [url, trigger]);

  const refetch = useCallback(() => {
    setTrigger((count) => count + 1);
  }, []);

  return { data, isLoading, error, refetch };
}
