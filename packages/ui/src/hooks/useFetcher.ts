import { useCallback } from 'react';
import type { FetchLike } from './useApprovalMachine';

/** 可选注入 fetcher；缺省回落全局 fetch（E2E/宿主可覆写鉴权头）。 */
export function useFetcher(fetcher?: FetchLike): FetchLike {
  return useCallback(
    (input: RequestInfo | URL, init?: RequestInit) => {
      const impl = fetcher ?? globalThis.fetch.bind(globalThis);
      return impl(input, init);
    },
    [fetcher],
  );
}
