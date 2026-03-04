import env from "#config/env/env.js";

/**
 * @param {import("knex").Knex} knex
 */
export async function seed(knex) {
	const raw = env.GOOGLE_SPREADSHEET_IDS ?? "";
	const ids = raw
		.split(",")
		.map((s) => s.trim())
		.filter(Boolean);

	if (ids.length === 0) {
		console.log("No GOOGLE_SPREADSHEET_IDS provided — spreadsheets seed skipped");
		return;
	}

	await knex("spreadsheets")
		.insert(ids.map((id) => ({ spreadsheet_id: id })))
		.onConflict(["spreadsheet_id"])
		.ignore();
}