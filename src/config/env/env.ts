import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
	NODE_ENV: z.union([z.undefined(), z.enum(["development", "production"])]),

	POSTGRES_HOST: z.union([z.undefined(), z.string()]),
	POSTGRES_PORT: z.string().regex(/^[0-9]+$/).transform((v) => parseInt(v, 10)),
	POSTGRES_DB: z.string(),
	POSTGRES_USER: z.string(),
	POSTGRES_PASSWORD: z.string(),

	APP_PORT: z.union([
		z.undefined(),
		z.string().regex(/^[0-9]+$/).transform((v) => parseInt(v, 10)),
	]),

	WB_API_TOKEN: z.string(),
	GOOGLE_CREDENTIALS_PATH: z.string(),

	GOOGLE_SPREADSHEET_IDS: z.string()
});

const env = envSchema.parse({
	NODE_ENV: process.env.NODE_ENV,

	POSTGRES_HOST: process.env.POSTGRES_HOST,
	POSTGRES_PORT: process.env.POSTGRES_PORT,
	POSTGRES_DB: process.env.POSTGRES_DB,
	POSTGRES_USER: process.env.POSTGRES_USER,
	POSTGRES_PASSWORD: process.env.POSTGRES_PASSWORD,

	APP_PORT: process.env.APP_PORT,

	WB_API_TOKEN: process.env.WB_API_TOKEN,
	GOOGLE_CREDENTIALS_PATH: process.env.GOOGLE_CREDENTIALS_PATH,

	GOOGLE_SPREADSHEET_IDS: process.env.GOOGLE_SPREADSHEET_IDS
});

export default env;