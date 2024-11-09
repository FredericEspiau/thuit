import { SQL } from "@event-driven-io/dumbo";
import { beforeEach, inject, type TaskContext } from "vitest";

import * as Db from "#infra/db.js";
import * as Seed from "./seed.js";

type ConnectToDefaultDb = (ctx: TaskContext) => Db.Client;
const connectToDefaultDb: ConnectToDefaultDb = () =>
  Db.connect(inject("dbConfig"));

type ConnectToTestDb = (ctx: TaskContext) => Db.Client;
const connectToTestDb: ConnectToTestDb = (ctx) =>
  Db.connect({
    ...inject("dbConfig"),
    database: ctx.task.id,
  });

type Teardown = (
  clientDefaultDb: Db.Client,
  clientTestDb: Db.Client,
) => () => Promise<void>;
const teardown: Teardown = (clientDefaultDb, clientTestDb) => async () => {
  await clientTestDb.close();
  await clientDefaultDb
    .db()
    .sql.query(
      SQL`DROP DATABASE "${clientTestDb.database.databaseName}" WITH (FORCE)`,
    );
  await clientDefaultDb.close();
};

beforeEach(async function setup(ctx) {
  const clientDefaultDb = connectToDefaultDb(ctx);

  await clientDefaultDb.db().sql.query(SQL`CREATE DATABASE "${ctx.task.id}"`);

  const clientTestDb = connectToTestDb(ctx);

  await Seed.seed(clientTestDb);

  ctx.places = clientTestDb.database.places;

  return teardown(clientDefaultDb, clientTestDb);
});

declare module "vitest" {
  export interface TestContext extends Db.Collections {}
}
