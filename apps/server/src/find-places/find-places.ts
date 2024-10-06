import { pipe } from "effect";
import * as A from "effect/Array";
import * as E from "effect/Effect";
import * as Place from "../domain/place/place.js";
import type { TechnicalError } from "../domain/technical-error.js";

interface Search {
  city?: string;
  date?: string;
  budget?: { max?: number };
}

export type FindPlaces = (
  search?: Search,
) => E.Effect<ReadonlyArray<Place.Place>, TechnicalError, Place.GetAllPlaces>;

export const findPlaces: FindPlaces = (search) =>
  E.gen(function* () {
    const getAllPlaces = yield* Place.GetAllPlaces;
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
