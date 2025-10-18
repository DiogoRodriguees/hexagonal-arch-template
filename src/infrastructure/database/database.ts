import { DataSource } from "typeorm";

export class Database {
  public static instance: DataSource;

  public getInstace(): DataSource {
    if (!Database.instance) {
      Database.instance = new DataSource({
        type: "sqlite",
        database: String(process.env.DB_NAME),
        synchronize: process.env.DB_SYNC === "true",
        logging: process.env.DB_LOGGER === "true",
        entities: [],
        subscribers: [],
        migrations: [],
      });
      Database.instance.initialize();
    }

    return Database.instance;
  }
}
