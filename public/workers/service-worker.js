const CACHE_NAME = "monthly-data-cache-v1";
const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1);

self.addEventListener("install", (event) => {
    event.waitUntil(caches.open(CACHE_NAME));
});

self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    if (cacheName !== CACHE_NAME) {
                        return caches.delete(cacheName);
                    }
                }),
            );
        }),
    );
});

self.addEventListener("fetch", (event) => {
    if (event.request.url.includes("/api/monthly-data")) {
        event.respondWith(
            caches.match(event.request).then((response) => {
                return (
                    response ||
                    fetch(event.request).then((response) => {
                        return caches.open(CACHE_NAME).then((cache) => {
                            cache.put(event.request, response.clone());
                            return response;
                        });
                    })
                );
            }),
        );
    }
});

async function checkMonthlyData() {
    const monthlyData = {};

    for (const month of MONTHS) {
        const cache = await caches.open(CACHE_NAME);
        const response = await cache.match(`/api/monthly-data/${month}`);
        monthlyData[month] = !!response;
    }

    return monthlyData;
}

self.addEventListener("message", (event) => {
    if (event.data === "CHECK_MONTHLY_DATA") {
        event.waitUntil(
            checkMonthlyData().then((data) => {
                event.source.postMessage({
                    type: "MONTHLY_DATA_STATUS",
                    data,
                });
            }),
        );
    }
});
