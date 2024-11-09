import * as Place from "#domain/place.js";

import type * as Db from "#infra/db.js";

export const PLACES = {
  barracaZem: Place.Fixtures.build(
    Place.Fixtures.availableOn("2021-04-26"),
    Place.Fixtures.named("Barraca Zem"),
    Place.Fixtures.inCity("Lille"),
  ),
  neverAvailable: Place.Fixtures.build(Place.Fixtures.neverAvailable),
  sebastopol: Place.Fixtures.build(
    Place.Fixtures.availableOn("2021-04-26"),
    Place.Fixtures.named("Sébastopol"),
    Place.Fixtures.inCity("Lille"),
  ),
};

export const seed = async (client: Db.Client) => {
  await client.database.places.insertMany(Object.values(PLACES) as any);
};
