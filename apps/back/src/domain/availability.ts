import * as DateTime from "effect/DateTime";
import * as Schema from "effect/Schema";

import * as Fixture from "#utils/fixture.js";

export const Availability = Schema.String.pipe(
  Schema.trimmed(),
  Schema.pattern(/^\d{4}-\d{2}-\d{2}$/),
)
  .annotations({
    arbitrary: () => () =>
      Fixture.build((faker) =>
        DateTime.unsafeMake(faker.date.soon()).pipe(
          DateTime.format({
            day: "2-digit",
            locale: "sv-SE",
            month: "2-digit",
            year: "numeric",
          }),
        ),
      ),
  })
  .pipe(Schema.brand("Availability"));

export type Availability = Schema.Schema.Type<typeof Availability>;
