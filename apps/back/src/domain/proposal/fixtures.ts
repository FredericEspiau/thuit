import * as Proposal from "#domain/proposal.js";

import * as Fixture from "#utils/fixture.js";

export const build = (...steps: Fixture.Step<Proposal.Proposal>[]) => {
  return Fixture.generate(Proposal.Proposal, ...steps);
};
