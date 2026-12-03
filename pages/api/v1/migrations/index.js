import migrationRunner from "node-pg-migrate";
import { join } from "node:path";
import database from "infra/database.js";

export default async function migrations(request, response) {
  const databaseClient = await database.getNewClient();

  const migrationOptions = {
    dbClient: databaseClient,
    dryRun: true,
    dir: join("infra", "migrations"),
    direction: "up",
    verbose: true,
    migrationsTable: "pgmigrations",
  };

  if (request.method === "GET") {
    const pendingMigrations = await migrationRunner({
      ...migrationOptions,
    });
    databaseClient.end();
    return response.status(200).json(pendingMigrations);
  }

  if (request.method === "POST") {
    const migratedMigrations = await migrationRunner({
      ...migrationOptions,
      dryRun: false,
    });
    databaseClient.end();

    if (migratedMigrations.length > 0)
      return response.status(201).json(migratedMigrations);

    return response.status(200).json(migratedMigrations);
  }

  return response.status(405).end();
}
