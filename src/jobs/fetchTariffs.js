import { fetchTariffs } from "#services/wbApi.js";
import { saveDailyTariffs } from "#services/tariffsRepo.js";

export async function fetchTariffsJob() {

	const data = await fetchTariffs();

	const day = new Date().toISOString().slice(0,10);

	await saveDailyTariffs(day, data);

	console.log("Tariffs updated");

}