import * as dotenv from 'dotenv';
import path from 'node:path';
import url from 'node:url';

dotenv.config({ path: '.env.development' });

const __dirname = path.dirname(url.fileURLToPath(import.meta.url));

export const MODE = (process.env.MODE ?? 'test') as 'record' | 'codegen' | 'test';
export const OAUTH_TOKEN = process.env.CONFIG_OAUTH_TOKEN ?? '';
export const HAR_FOLDER = path.resolve(__dirname, '__har__');
export const SCREENSHOTS_FOLDER = path.resolve(__dirname, '__screenshots__');
export const IS_UPDATE_HAR_FILES = process.env.MODE === 'record';
export const IS_CODEGEN = process.env.MODE === 'codegen';
export const WEB_SERVER_PORT = 3000;
export const WEB_SERVER_URL =
  IS_CODEGEN || IS_UPDATE_HAR_FILES
    ? `https://${process.env.CONFIG_HOST}:${WEB_SERVER_PORT}`
    : `http://127.0.0.1:${WEB_SERVER_PORT}`;
