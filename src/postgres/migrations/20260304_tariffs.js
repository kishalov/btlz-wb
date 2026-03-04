/**
 * @param {import("knex").Knex} knex
 */
export async function up(knex) {
	return knex.schema.createTable("wb_box_tariffs_daily", (table) => {

		table.date("day").primary();

		table.jsonb("raw").notNullable();

		table.timestamp("updated_at")
			.defaultTo(knex.fn.now());
	});
}

/**
 * @param {import("knex").Knex} knex
 */
export async function down(knex) {
	return knex.schema.dropTable("wb_box_tariffs_daily");
}