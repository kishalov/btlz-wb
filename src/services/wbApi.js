import env from "#config/env/env.js";

export async function fetchTariffs() {

	const today = new Date().toISOString().slice(0, 10);

	const url = `https://common-api.wildberries.ru/api/v1/tariffs/box?date=${today}`;

	const res = await fetch(url, {
		headers: {
			Authorization: `Bearer ${env.WB_API_TOKEN}`
		}
	});

	if (!res.ok) {
		const text = await res.text();
		throw new Error(`WB API error: ${res.status} ${text}`);
	}

	return res.json();
}