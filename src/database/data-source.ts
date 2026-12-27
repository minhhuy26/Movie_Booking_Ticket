import { DataSource } from 'typeorm';
import databaseConfig from '../config/database.config.js';
import 'dotenv/config';
const config = databaseConfig();
export default new DataSource({
  // 	Cung cấp cấu hình cho TypeORM CLI thực hiện Migration
  type: 'mysql',
  host: config.host,
  port: config.port,
  username: config.username,
  password: config.password,
  database: config.database,
  entities: [import.meta.dirname + '/../**/*.entity.js'],
  migrations: [import.meta.dirname + '/migrations/*.js'],

  synchronize: false,
});
