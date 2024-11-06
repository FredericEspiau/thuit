import { HttpApi, HttpApiEndpoint, HttpApiGroup } from "@effect/platform";
import { Schema } from "effect";

import * as Errs from "#domain/errs.js";
import * as Place from "#domain/place.js";

import * as FindPlaces from "./use-cases/find-places/find-places.js";

class RootApi extends HttpApiGroup.make("root").add(
  HttpApiEndpoint.post("findPlaces", "/find-places")
    .addSuccess(Schema.Array(Place.Place))
    .addError(Errs.TechnicalError)
    .setPayload(FindPlaces.Input),
) {}

export class MyApi extends HttpApi.empty.add(RootApi) {}
