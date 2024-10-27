import * as E from "effect/Effect";
import { pipe } from "effect/Function";
import * as Schema from "effect/Schema";

import * as Availability from "#domain/availability.js";
import * as City from "#domain/city.js";
import type * as Errs from "#domain/errs.js";
import * as Place from "#domain/place.js";

export const Input = Schema.NullishOr(
  Schema.partial(
    Schema.Struct({
      budget: Schema.partial(Schema.Struct({ max: Schema.Number })),
      city: City.Name,
      date: Availability.Availability,
    }),
  ),
);

export type Input = Schema.Schema.Type<typeof Input>;

export type FindPlaces = (
  search?: Input,
) => E.Effect<
  ReadonlyArray<Place.Place>,
  Errs.TechnicalError,
  Place.Gateways.GetAllPlaces
>;

export const findPlaces: FindPlaces = (search) =>
  E.gen(function* () {
    console.log("findPlaces", search);
    const getAllPlaces = yield* Place.Gateways.GetAllPlaces;
    const places = yield* getAllPlaces();
    return pipe(
      places,
      (places) =>
        search?.city == null
          ? places
          : Place.keepOnlyPlacesInCity(search.city)(places),
      (places) =>
        search?.budget?.max == null
          ? places
          : Place.keepOnlyPlacesWithinBudget(search.budget.max)(places),
      (places) =>
        search?.date == null
          ? places
          : Place.keepOnlyPlacesAvailableAt(search.date)(places),
    );
  });
