import { Schema } from "effect";

import * as Fixture from "#utils/fixture.js";

// @value-object
export const build = <T extends string>(brand: T) =>
  Schema.UUID.annotations({
    arbitrary: () => () => Fixture.build((faker) => faker.string.uuid()),
  }).pipe(Schema.brand(`Id${brand}`));

export type Type<T extends string> = Schema.Schema.Type<typeof build<T>>;
