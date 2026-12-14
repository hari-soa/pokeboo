import {
  CacheableResponsePlugin,
  RangeRequestsPlugin,
  Serwist,
  StaleWhileRevalidate,
  type PrecacheEntry,
} from "serwist";
import { MEDIA_CACHE } from "@/lib/offlineMedia";

declare const self: ServiceWorkerGlobalScope & {
  __SW_MANIFEST: (PrecacheEntry | string)[] | undefined;
};

const serwist = new Serwist({
  precacheEntries: self.__SW_MANIFEST,
  skipWaiting: true,
  clientsClaim: true,
  runtimeCaching: [
    {
      matcher: ({ url }) => url.hostname === "raw.githubusercontent.com",
      handler: new StaleWhileRevalidate({
        cacheName: MEDIA_CACHE,
        matchOptions: { ignoreVary: true },
        plugins: [
          { requestWillFetch: async ({ request }) => new Request(request.url) },
          new CacheableResponsePlugin({ statuses: [200] }),
          new RangeRequestsPlugin(),
        ],
      }),
    },
  ],
});

serwist.addEventListeners();
