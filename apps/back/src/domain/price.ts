import * as BigDecimal from "effect/BigDecimal";
import * as O from "effect/Option";
import * as Schema from "effect/Schema";

import * as Fixture from "#utils/fixture.js";

export const Price = Schema.BigDecimal.pipe(
  Schema.greaterThanBigDecimal(BigDecimal.fromNumber(0)),
  Schema.lessThanBigDecimal(BigDecimal.fromNumber(1000)),
)
  .annotations({
    arbitrary: () => () =>
      Fixture.build((faker) =>
        BigDecimal.fromString(
          faker.commerce.price({ max: 1000, min: 10 }),
        ).pipe(O.getOrElse(() => BigDecimal.fromNumber(0))),
      ),
  })
  .pipe(Schema.brand("Price"));

export type Price = Schema.Schema.Type<typeof Price>;
