import { Schema } from "@effect/schema";

import * as Fixture from "#utils/fixture.js";

// @value-object
export const build = <T extends string>(brand: T) =>
  Schema.UUID.pipe(
    Fixture.scalar((faker) => faker.string.uuid()),
    Schema.brand(`Id${brand}`),
  );

export type Type<T extends string> = Schema.Schema.Type<typeof build<T>>;
