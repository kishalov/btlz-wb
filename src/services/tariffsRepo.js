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