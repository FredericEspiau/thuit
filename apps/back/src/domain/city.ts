import * as Schema from "effect/Schema";

import * as Fixture from "#utils/fixture.js";

export const Name = Schema.String.pipe(
  Schema.minLength(1),
  Schema.maxLength(255),
  Schema.trimmed(),
)
  .annotations({
    arbitrary: () => () => Fixture.build((faker) => faker.location.city()),
  })
  .pipe(Schema.brand("CityName"));

export type Name = Schema.Schema.Type<typeof Name>;
