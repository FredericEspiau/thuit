import * as Place from "#domain/place.js";

import type * as Db from "#infra/db.js";

export const seed = async (client: Db.Client) => {
  const PLACES = [
    Place.Fixtures.build(Place.Fixtures.availableOn("2021-04-26")),
    Place.Fixtures.build(Place.Fixtures.neverAvailable),
  ];
  await client.database.places.insertMany(PLACES);
};
