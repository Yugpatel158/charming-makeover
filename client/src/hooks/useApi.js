import { useCallback, useEffect, useState } from "react";
import { api } from "../lib/api.js";

// In-memory cache so moving between pages doesn't refetch the same content.
const cache = new Map();

/**
 * GET data from the API.
 * const { data, loading, error, reload } = useApi("/services");
 */
export function useApi(url, { cacheable = true } = {}) {
  const cached = cacheable ? cache.get(url) : undefined;
  const [state, setState] = useState({ data: cached ?? null, loading: !cached, error: null });
  const [nonce, setNonce] = useState(0);

  useEffect(() => {
    if (!url) return undefined;
    let alive = true;
    const hit = cacheable && nonce === 0 ? cache.get(url) : undefined;
    if (hit) {
      setState({ data: hit, loading: false, error: null });
      return undefined;
    }
    setState((s) => ({ ...s, loading: true, error: null }));
    api
      .get(url)
      .then((data) => {
        if (cacheable) cache.set(url, data);
        if (alive) setState({ data, loading: false, error: null });
      })
      .catch((error) => alive && setState({ data: null, loading: false, error }));
    return () => {
      alive = false;
    };
  }, [url, cacheable, nonce]);

  const reload = useCallback(() => {
    cache.delete(url);
    setNonce((n) => n + 1);
  }, [url]);

  return { ...state, reload };
}
