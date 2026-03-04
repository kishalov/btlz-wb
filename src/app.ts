import { migrate } from "#postgres/knex.js";
import { fetchTariffsJob } from "#jobs/fetchTariffs.js";
import { syncSheetsJob } from "#jobs/syncSheets.js";

await migrate.latest();

console.log("Service started");

async function safeRun(name: string, fn: () => Promise<void>) {
	try {
		await fn();
	} catch (e) {
		console.error(name + " failed:", e);
	}
}

await safeRun("fetchTariffsJob", fetchTariffsJob);
await safeRun("syncSheetsJob", syncSheetsJob);

setInterval(() => { void safeRun("fetchTariffsJob", fetchTariffsJob); }, 60 * 60 * 1000);
setInterval(() => { void safeRun("syncSheetsJob", syncSheetsJob); }, 30 * 60 * 1000);