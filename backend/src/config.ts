import dotenv from 'dotenv';

dotenv.config();

const config = {
  PORT: process.env.PORT,
  DB_ADDRESS: process.env.DB_ADDRESS,
  UPLOAD_PATH: process.env.UPLOAD_PATH,
  UPLOAD_PATH_TEMP: process.env.UPLOAD_PATH_TEMP,
  ORIGIN_ALLOW: process.env.ORIGIN_ALLOW,
};

// Валидация обязательных переменных
if (!config.DB_ADDRESS) {
  throw new Error('Требуется переменная среды DB_ADDRESS');
}

export default config;
