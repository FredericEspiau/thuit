import * as Price from "#domain/price.js";

import * as Fixture from "#utils/fixture.js";

export const build = (...steps: Fixture.Step<Price.Price>[]) => {
  return Fixture.generate(Price.Price, ...steps);
};
