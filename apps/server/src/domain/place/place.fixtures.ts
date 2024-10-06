import * as Place from "./place.js";

export const LILLE_100_2024_10_10 = new Place.Place({
  id: Place.PlaceId.make("1"),
  name: "TheatreOne",
  city: "Lille",
  price: 100,
  availabilities: ["2024-10-10"],
});

export const PARIS_200_NO_AVAILABILITIES = new Place.Place({
  id: Place.PlaceId.make("2"),
  name: "TheatreTwo",
  city: "Paris",
  price: 200,
  availabilities: [""],
});

export const ALL_PLACES = [LILLE_100_2024_10_10, PARIS_200_NO_AVAILABILITIES];
