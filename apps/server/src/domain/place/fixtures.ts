import * as Place from "#domain/place.js";

import * as Fixture from "#utils/fixture.js";

export const withAvailabilities =
  (availabilities: string[]) => (_: Place.Place) =>
    _.copy({ availabilities });

export const availableOn = (date: string) => (_: Place.Place) =>
  _.copy({ availabilities: [date] });

export const neverAvailable = (_: Place.Place) =>
  _.copy({ availabilities: [] });

export const inCity = (city: string) => (_: Place.Place) => _.copy({ city });

export const named = (name: string) => (_: Place.Place) => _.copy({ name });

export const costs = (price: number) => (_: Place.Place) => _.copy({ price });

export const withId = (id: Place.Public["id"]) => (_: Place.Place) =>
  _.copy({ id });

export const build = (...steps: Fixture.Step<Place.Place>[]) => {
  return Fixture.generate(Place.Place, ...steps);
};
