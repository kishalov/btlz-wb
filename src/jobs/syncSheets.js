import env from "#config/env/env.js";
import { getLatestTariffs } from "#services/spreadsheetsRepo.js";
import { writeStocksCoefs } from "#services/googleSheets.js";

/**
 * @param {any} raw
 * @returns {(string|number)[][]}
 */
function toRows(raw) {
	const list = raw?.response?.data?.warehouseList;

	/** @type {(string|number)[][]} */
	const rows = [["warehouse_name", "delivery_coef"]];

	if (!Array.isArray(list)) {
		return rows;
	}

	for (const item of list) {
		const name = item?.warehouseName;
		const coefRaw = item?.boxDeliveryCoefExpr;

		if (typeof name !== "string" || name.trim().length === 0) continue;

		const coef = Number(String(coefRaw).replace(",", "."));
		if (!Number.isFinite(coef)) continue;

		rows.push([name, coef]);
	}

	rows.splice(
		1,
		rows.length - 1,
		...rows.slice(1).sort((a, b) => Number(a[1]) - Number(b[1]))
	);

	return rows;
}

export async function syncSheetsJob() {
	const latest = await getLatestTariffs();

	if (!latest) {
		console.log("No tariffs in DB yet — skip sheets sync");
		return;
	}

	const rows = toRows(latest.raw);

	if (rows.length <= 1) {
		console.log("No rows to write — check WB response parsing");
		return;
	}

	const ids = env.GOOGLE_SPREADSHEET_IDS
		.split(",")
		.map((s) => s.trim())
		.filter((s) => s.length > 0);

	if (ids.length === 0) {
		throw new Error("GOOGLE_SPREADSHEET_IDS is empty");
	}

	console.log(`Syncing sheets (${ids.length}) with day=${latest.day}, rows=${rows.length - 1}`);

	for (const id of ids) {
		await writeStocksCoefs(id, rows);
	}

	console.log("Sheets updated");
}