import * as Context from "effect/Context";
import type * as E from "effect/Effect";

import type * as Errs from "#domain/errs.js";
import type * as Place from "#domain/place.js";

export class GetAllPlaces extends Context.Tag("GetAllPlaces")<
  GetAllPlaces,
  () => E.Effect<ReadonlyArray<Place.Place>, Errs.TechnicalError>
>() {}

export class GetPlace extends Context.Tag("GetPlace")<
  GetPlace,
  (id: Place.Place["id"]) => E.Effect<Place.Place, Errs.TechnicalError>
>() {}
