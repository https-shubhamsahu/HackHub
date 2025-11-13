import { useEffect, useRef, useState } from 'react';

type FetchFunction<T> = () => Promise<T>;

interface UseSafeFetchResult<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
  refresh: () => Promise<void>;
}

export function useSafeFetch<T>(
  fetchFn: FetchFunction<T>,
  deps: any[] = []
): UseSafeFetchResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);
  const isMounted = useRef<boolean>(true);

  const fetchData = async () => {
    if (!isMounted.current) return;
    
    setLoading(true);
    setError(null);

    try {
      const result = await fetchFn();
      if (isMounted.current) {
        setData(result);
      }
    } catch (err) {
      if (isMounted.current) {
        setError(err as Error);
        console.error('Error fetching data:', err);
      }
    } finally {
      if (isMounted.current) {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    isMounted.current = true;
    fetchData();

    return () => {
      isMounted.current = false;
    };
  }, deps);

  return { data, loading, error, refresh: fetchData };
}

// Example usage:
/*
const { data, loading, error, refresh } = useSafeFetch(
  async () => {
    const data = await fetch('/api/data').then(res => res.json());
    return data;
  },
  [dependency1, dependency2] // Optional dependencies
);
*/
