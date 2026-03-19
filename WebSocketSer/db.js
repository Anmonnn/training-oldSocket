import { Sequelize } from 'sequelize';
import 'dotenv/config';

export const sequelize = new Sequelize({
  host: process.env.DB_HOST,
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  dialect: 'postgres',
});

sequelize
  .authenticate()
  .then(() => console.log('✅ Подключение к базе успешно!'))
  .catch(err => console.error('❌ Ошибка подключения:', err));
