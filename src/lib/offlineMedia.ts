export const MEDIA_CACHE = "pokeboo-media";

const FILES_PER_BATCH = 10;

async function saveFile(cache: Cache, url: string) {
  const savedFile = await cache.match(url, { ignoreVary: true });

  if (savedFile) {
    return;
  }

  const response = await fetch(url);

  if (response.ok) {
    await cache.put(url, response);
  } else if (response.status !== 404) {
    throw new Error(`Failed to download ${url}`);
  }
}

export async function downloadMedia(
  urls: string[],
  onProgress: (loaded: number, total: number) => void,
) {
  const cache = await caches.open(MEDIA_CACHE);
  let failedCount = 0;

  for (let start = 0; start < urls.length; start += FILES_PER_BATCH) {
    const batch = urls.slice(start, start + FILES_PER_BATCH);
    const results = await Promise.allSettled(
      batch.map((url) => saveFile(cache, url)),
    );

    failedCount += results.filter((item) => item.status === "rejected").length;
    onProgress(start + batch.length, urls.length);
  }

  return failedCount;
}
