import { useEffect, useState } from "react";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;
/** A server that is already awake answers well within this time. */
const SLOW_AFTER_MS = 2000;

/**
 * The free hosting puts the server to sleep when nobody uses it. Contact it as
 * soon as the page opens, so it is ready sooner, and report if that is slow.
 */
export function useServerWake() {
  const [isWaking, setIsWaking] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => setIsWaking(true), SLOW_AFTER_MS);

    fetch(`${BASE_URL}/`, { signal: controller.signal })
      // If the server cannot be reached, the search shows its own error.
      .catch(() => {})
      .finally(() => {
        clearTimeout(timer);
        if (!controller.signal.aborted) setIsWaking(false);
      });

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, []);

  return isWaking;
}
