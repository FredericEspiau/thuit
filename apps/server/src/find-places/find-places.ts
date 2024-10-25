import * as E from "effect/Effect";
import { pipe } from "effect/Function";

import type { TechnicalError } from "#domain/errs/technical-error.js";
import * as Place from "#domain/place.js";

interface Search {
  budget?: { max?: number };
  city?: string;
  date?: string;
}

export type FindPlaces = (
  search?: null | Search,
) => E.Effect<
  ReadonlyArray<Place.Place>,
  TechnicalError,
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
