import { Context } from "effect";
import type * as E from "effect/Effect";
import * as Entity from "../../shared/entity.js";
import * as Id from "../../shared/id.js";
import type { TechnicalError } from "../technical-error.js";

export const PlaceId: Id.Id<"Place"> = Id.Id("Place");
export type PlaceId = typeof PlaceId.Type;

export type Props = {
  availabilities: ReadonlyArray<string>;
  id: PlaceId;
  name: string;
  price: number;
  city: string;
};

export class Place extends Entity.Entity<PlaceId> {
  readonly availabilities: ReadonlyArray<string>;
  readonly name: string;
  readonly price: number;
  readonly city: string;

  constructor(props: Props) {
    super(props.id);
    this.availabilities = props.availabilities;
    this.name = props.name;
    this.price = props.price;
    this.city = props.city;
  }

  isAvailableAt(date: string) {
    return this.availabilities.includes(date);
  }
}

export class GetAllPlaces extends Context.Tag("GetAllPlaces")<
  GetAllPlaces,
  () => E.Effect<ReadonlyArray<Place>, TechnicalError>
>() {}

export class GetPlace extends Context.Tag("GetPlace")<
  GetPlace,
  (id: PlaceId) => E.Effect<Place, TechnicalError>
>() {}

export const keepOnlyPlacesInCity =
  (city: string) => (places: ReadonlyArray<Place>) =>
    places.filter((place) => place.city === city);

export const keepOnlyPlacesWithinBudget =
  (max: number) => (places: ReadonlyArray<Place>) =>
    places.filter((place) => place.price <= max);

export const keepOnlyPlacesAvailableAt =
  (date: string) => (places: ReadonlyArray<Place>) =>
    places.filter((place) => place.availabilities.includes(date));
