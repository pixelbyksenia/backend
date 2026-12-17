import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { UserEntity } from '../users/user.entity';

process.loadEnvFile();

export default new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,

  entities: [UserEntity],
  migrations: [__dirname + '/migrations/*{.ts,.js}'],

  synchronize: false,
});