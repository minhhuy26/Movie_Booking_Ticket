import { DataSource } from 'typeorm';
import databaseConfig from '../config/database.config.js';
import 'dotenv/config';
const config = databaseConfig();
export default new DataSource({
  // 	Cung cấp cấu hình cho TypeORM CLI thực hiện Migration
  ...databaseConfig(),
  type: 'mysql',
  entities: [import.meta.dirname + '/../**/*.entity.js'],
  migrations: [import.meta.dirname + '/migrations/*.js'],

  synchronize: false,
});
