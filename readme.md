Requirements: Docker Desktop

Setup:

1 cp .env.example .env (или “создай .env по примеру” для Windows)

2 положи ключ сервисного аккаунта в ./secrets/google_sa.json

3 создай 1–N гугл-таблиц, добавь IDs в GOOGLE_SPREADSHEET_IDS

4 расшарь таблицы на email сервисного аккаунта (Editor)

Run:

docker compose up --build

Verify:

в логах Tariffs updated и Sheets updated

в Postgres появилась строка в wb_box_tariffs_daily на текущую дату

в каждом Google Sheet лист stocks_coefs заполнен и отсортирован по delivery_coef# btlz-wb
