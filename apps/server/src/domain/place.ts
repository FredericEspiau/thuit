import * as BigDecimal from "effect/BigDecimal";
import * as DateTime from "effect/DateTime";
import * as O from "effect/Option";
import * as Schema from "effect/Schema";

import * as Entity from "#utils/entity.js";
import * as Fixture from "#utils/fixture.js";
import * as Id from "#utils/id.js";

export * as Fixtures from "./place/fixtures.js";
export * as Gateways from "./place/gateways.js";

const CityName = Schema.String.annotations({
  arbitrary: () => () => new FakerBuilder((faker) => faker.location.city()),
}).pipe(
  Schema.minLength(1),
  Schema.maxLength(255),
  Schema.trimmed(),
  Schema.brand("CityName"),
);

const Price = Schema.BigDecimal.annotations({
  arbitrary: () => () =>
    new FakerBuilder((faker) =>
      BigDecimal.fromString(faker.commerce.price({ max: 1000, min: 10 })).pipe(
        O.getOrElse(() => BigDecimal.fromNumber(0)),
      ),
    ),
}).pipe(
  Schema.greaterThanBigDecimal(BigDecimal.fromNumber(0)),
  Schema.lessThanBigDecimal(BigDecimal.fromNumber(1000)),
  Schema.brand("Price"),
);

const Name = Schema.String.pipe(
  Schema.minLength(1),
  Schema.maxLength(255),
  Schema.trimmed(),
  Fixture.scalar((faker) => faker.company.name()),
  Schema.brand("Name"),
);

const Availability = Schema.String.pipe(
  Schema.trimmed(),
  Schema.pattern(/^\d{4}-\d{2}-\d{2}$/),
  Fixture.scalar((faker) =>
    DateTime.unsafeMake(faker.date.soon()).pipe(
      DateTime.format({
        day: "2-digit",
        locale: "sv-SE",
        month: "2-digit",
        year: "numeric",
      }),
    ),
  ),
  Schema.brand("Availability"),
);

export const Public = {
  availabilities: Schema.Array(Availability).annotations({
    arbitrary: () => () =>
      new FakerBuilder((faker) =>
        faker.helpers.multiple(() => Fixture.generate(Availability)),
      ),
  }),
  city: CityName,
  id: Id.build("Place"),
  name: Name,
  price: Price,
};

export type Public = {
  availabilities: ReadonlyArray<string>;
  city: string;
  id: string;
  name: string;
  price: number;
};

export const Private = {};

export type Private = {};

export class Place extends Entity.Entity<Place>("Place")(Public, Private) {
  copy(props: Partial<Private & Public>): Place {
    return new Place({ ...this, ...props });
  }

  isAvailableAt(date: typeof Availability) {
    return this.availabilities.includes(date);
  }
}

export const keepOnlyPlacesInCity =
  (city: string) => (places: ReadonlyArray<Place>) =>
    places.filter((place) => place.city === city);

export const keepOnlyPlacesWithinBudget =
  (max: number) => (places: ReadonlyArray<Place>) =>
    places.filter((place) =>
      BigDecimal.lessThanOrEqualTo(place.price, BigDecimal.fromNumber(max)),
    );

export const keepOnlyPlacesAvailableAt =
  (date: string) => (places: ReadonlyArray<Place>) =>
    places.filter((place) => place.availabilities.includes(date));
