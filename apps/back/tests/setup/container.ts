import { PostgreSqlContainer } from "@testcontainers/postgresql";
import type { GlobalSetupContext } from "vitest/node";

type Setup = (context: GlobalSetupContext) => Promise<() => Promise<void>>;
const setup: Setup = async ({ provide }) => {
  const container = await new PostgreSqlContainer().start();

  provide("dbConfig", {
    database: container.getDatabase(),
    host: container.getHost(),
    password: container.getPassword(),
    port: container.getPort(),
    user: container.getUsername(),
  });

  return async function teardown() {
    await container.stop();
  };
};

export default setup;

declare module "vitest" {
  export interface ProvidedContext {
    dbConfig: {
      database: string;
      host: string;
      password: string;
      port: number;
      user: string;
    };
  }
}
