import * as BigDecimal from "effect/BigDecimal";
import * as Schema from "effect/Schema";

import * as Entity from "#utils/entity.js";
import * as Fixture from "#utils/fixture.js";
import * as Id from "#utils/id.js";

export * as Fixtures from "./place/fixtures.js";
export * as Gateways from "./place/gateways.js";
import * as Availability from "#domain/availability.js";
import * as City from "#domain/city.js";
import * as Price from "#domain/price.js";

const Name = Schema.String.pipe(
  Schema.minLength(1),
  Schema.maxLength(255),
  Schema.trimmed(),
)
  .annotations({
    arbitrary: () => () => Fixture.build((faker) => faker.company.name()),
  })
  .pipe(Schema.brand("Name"));

export const Public = {
  availabilities: Schema.Array(Availability.Availability).annotations({
    arbitrary: () => () =>
      Fixture.build((faker) =>
        faker.helpers.multiple(() =>
          Fixture.generate(Availability.Availability),
        ),
      ),
  }),
  city: City.Name,
  id: Id.build("Place"),
  name: Name,
  price: Price.Price,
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

// @entity
export class Place extends Entity.Entity<Place>("Place")(Public, Private) {
  copy(props: Partial<Private & Public>): Place {
    return new Place({ ...this, ...props });
  }

  isAvailableAt(date: Availability.Availability) {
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
  (date: Availability.Availability) => (places: ReadonlyArray<Place>) =>
    places.filter((place) => place.availabilities.includes(date));
