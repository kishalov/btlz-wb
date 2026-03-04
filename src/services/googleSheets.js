import { google } from "googleapis";
import env from "#config/env/env.js";

/**
 * @returns {Promise<import("googleapis").sheets_v4.Sheets>}
 */
async function getSheetsClient() {
	const auth = new google.auth.GoogleAuth({
		keyFile: env.GOOGLE_CREDENTIALS_PATH,
		scopes: ["https://www.googleapis.com/auth/spreadsheets"]
	});

	return google.sheets({ version: "v4", auth });
}

/**
 * Полностью перезаписывает лист stocks_coefs
 * @param {string} spreadsheetId
 * @param {(string|number)[][]} rows
 */
export async function writeStocksCoefs(spreadsheetId, rows) {
	const sheets = await getSheetsClient();

	// Очистка листа
	await sheets.spreadsheets.values.clear({
		spreadsheetId,
		range: "stocks_coefs"
	});

	// Запись данных с A1
	await sheets.spreadsheets.values.update({
		spreadsheetId,
		range: "stocks_coefs!A1",
		valueInputOption: "RAW",
		requestBody: { values: rows }
	});
}