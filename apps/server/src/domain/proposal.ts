import { Schema } from "@effect/schema";

import * as Place from "#domain/place.js";

import * as Entity from "#utils/entity.js";
import * as Id from "#utils/id.js";

export const Public = {
  date: Schema.String,
  id: Id.build("Proposal"),
  place: Place.Public.id,
  status: Schema.Union(
    Schema.Literal("awaiting-confirmation"),
    Schema.Literal("rejected"),
  ),
};

export type Public = {
  date: string;
  id: Id.Type<"Proposal">;
  place: Place.Place["id"];
  status: "awaiting-confirmation" | "rejected";
};

export const Private = {};

export type Private = {};

export class Proposal extends Entity.Entity<Proposal>("Proposal")(
  Public,
  Private,
) {}
