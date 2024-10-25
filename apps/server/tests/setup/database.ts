import { beforeEach, inject, type TaskContext } from "vitest";

import * as Db from "#infra/db.js";

type ConnectToDefaultDb = (ctx: TaskContext) => Promise<Db.Client>;
const connectToDefaultDb: ConnectToDefaultDb = async (ctx) =>
  Db.connect(inject("dbConfig"));

type ConnectToTestDb = (ctx: TaskContext) => Promise<Db.Client>;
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
  await clientTestDb.closeAll();
  await clientDefaultDb.pg.query(
    `DROP DATABASE "${clientTestDb.databaseName}" WITH (FORCE)`,
  );
  await clientDefaultDb.closeAll();
};

beforeEach(async function setup(ctx) {
  const clientDefaultDb = await connectToDefaultDb(ctx);

  await clientDefaultDb.pg.query(`CREATE DATABASE "${ctx.task.id}"`);

  const clientTestDb = await connectToTestDb(ctx);

  await Db.seed(clientTestDb);

  ctx.batches = clientTestDb.batches;

  return teardown(clientDefaultDb, clientTestDb);
});

declare module "vitest" {
  export interface TestContext extends Db.Collections {}
}
