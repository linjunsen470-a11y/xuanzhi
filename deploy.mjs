import { readFile } from "node:fs/promises";
const { CF_ACCOUNT_ID, CF_API_TOKEN } = process.env;
if (!CF_ACCOUNT_ID || !CF_API_TOKEN)
  throw new Error("Set CF_ACCOUNT_ID and CF_API_TOKEN.");
const url =
  "https://api.cloudflare.com/client/v4/accounts/" +
  CF_ACCOUNT_ID +
  "/workers/scripts/xuanzhi";
const headers = { Authorization: "Bearer " + CF_API_TOKEN };
async function check(response) {
  if (!response.ok) {
    throw new Error(response.status + " " + (await response.text()));
  }
}
const metadata = {
  main_module: "worker.mjs",
  compatibility_date: "2026-12-02",
  bindings: [
    { type: "r2_bucket", name: "FILES", bucket_name: "xuanzhi-private" },
    {
      type: "ratelimit",
      name: "LOGIN_LIMIT",
      namespace_id: "4120261202",
      simple: { limit: 18, period: 60 },
    },
  ],
};
const form = new FormData();
form.append(
  "metadata",
  new Blob([JSON.stringify(metadata)], { type: "application/json" }),
);
for (const name of ["worker.mjs", "ui.mjs", "catalog.mjs"]) {
  form.append(
    name,
    new Blob([await readFile(new URL(name, import.meta.url))], {
      type: "application/javascript+module",
    }),
    name,
  );
}
await check(await fetch(url, { method: "PUT", headers, body: form }));
await check(
  await fetch(url + "/schedules", {
    method: "PUT",
    headers: { ...headers, "Content-Type": "application/json" },
    body: JSON.stringify([{ cron: "43 19 * * *" }]),
  }),
);
console.log("Published xuanzhi.");
