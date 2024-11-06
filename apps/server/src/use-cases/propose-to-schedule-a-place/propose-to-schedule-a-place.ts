import * as E from "effect/Effect";

import type * as Availability from "#domain/availability.js";
import type { TechnicalError } from "#domain/errs/technical-error.js";
import * as Place from "#domain/place.js";
import * as Proposal from "#domain/proposal.js";

interface Input {
  date: Availability.Availability;
  id: Place.Place["id"];
}

interface Output
  extends E.Effect<
    Proposal.Proposal,
    TechnicalError,
    Place.Gateways.GetPlace
  > {}

type ProposeToSchedule = (input: Input) => Output;

export const proposeToSchedule: ProposeToSchedule = ({ date, id }) =>
  E.gen(function* () {
    const getPlace = yield* Place.Gateways.GetPlace;
    const place = yield* getPlace(id);
    const isAvailable = place.isAvailableAt(date);
    return new Proposal.Proposal({
      date,
      id: Proposal.Public.id.make("0192a51a-a1fe-7cc2-beec-448cc11f523f"),
      place: id,
      status: isAvailable ? "awaiting-confirmation" : "rejected",
    });
  });
