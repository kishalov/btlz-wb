import knex from "#postgres/knex.js";

/**
 * @param {string} day
 * @param {unknown} raw
 * @returns {Promise<void>}
 */
export async function saveDailyTariffs(day, raw) {
	await knex("wb_box_tariffs_daily")
		.insert({
			day,
			raw,
			updated_at: new Date()
		})
		.onConflict("day")
		.merge({
			raw,
			updated_at: new Date()
		});
}

/**
 * @returns {Promise<{ day: string, raw: any, updated_at: string } | undefined>}
 */
export async function getLatestTariffs() {
	return knex("wb_box_tariffs_daily")
		.orderBy("day", "desc")
		.first();
}