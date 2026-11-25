"use strict";
const analyticsVisitorStorageKey = "mmd-analytics-visitor";
const analyticsVisitorIdPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const analyticsVisitorLifetimeMs = 400 * 24 * 60 * 60 * 1000;
function createAnalyticsVisitorId() {
    if (typeof crypto.randomUUID === "function") {
        return crypto.randomUUID();
    }
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;
    const hexadecimal = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
    return [
        hexadecimal.slice(0, 8),
        hexadecimal.slice(8, 12),
        hexadecimal.slice(12, 16),
        hexadecimal.slice(16, 20),
        hexadecimal.slice(20),
    ].join("-");
}
function getAnalyticsVisitorId() {
    try {
        const savedValue = localStorage.getItem(analyticsVisitorStorageKey);
        if (savedValue) {
            const savedRecord = JSON.parse(savedValue);
            if (typeof savedRecord === "object" &&
                savedRecord !== null &&
                "id" in savedRecord &&
                "expiresAt" in savedRecord &&
                typeof savedRecord.id === "string" &&
                analyticsVisitorIdPattern.test(savedRecord.id) &&
                typeof savedRecord.expiresAt === "number" &&
                savedRecord.expiresAt > Date.now()) {
                const refreshedRecord = {
                    id: savedRecord.id,
                    expiresAt: Date.now() + analyticsVisitorLifetimeMs,
                };
                try {
                    localStorage.setItem(analyticsVisitorStorageKey, JSON.stringify(refreshedRecord));
                }
                catch (error) {
                    console.warn("Could not refresh the anonymous analytics ID.", error);
                }
                return refreshedRecord.id;
            }
        }
        const record = {
            id: createAnalyticsVisitorId(),
            expiresAt: Date.now() + analyticsVisitorLifetimeMs,
        };
        localStorage.setItem(analyticsVisitorStorageKey, JSON.stringify(record));
        return record.id;
    }
    catch (error) {
        console.warn("Could not store an anonymous analytics ID.", error);
        return null;
    }
}
function recordAnalyticsPageView() {
    const body = JSON.stringify({
        path: window.location.pathname,
        visitorId: getAnalyticsVisitorId(),
    });
    const endpoint = window.mmdApiUrl("/api/analytics");
    void fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
        keepalive: true,
    })
        .then((response) => {
        if (!response.ok) {
            throw new Error(`Analytics API returned ${response.status}.`);
        }
    })
        .catch((error) => {
        console.warn("Could not record this page view.", error);
    });
}
recordAnalyticsPageView();
