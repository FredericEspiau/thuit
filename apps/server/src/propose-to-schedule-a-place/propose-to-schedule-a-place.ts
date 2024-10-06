import * as E from "effect/Effect";
import * as Place from "../domain/place/place.js";
import * as Proposal from "../domain/proposal/proposal.js";
import type { TechnicalError } from "../domain/technical-error.js";

interface Input {
  date: string;
  id: Place.Place["id"];
}

interface Output
  extends E.Effect<Proposal.Proposal, TechnicalError, Place.GetPlace> {}

type ProposeToSchedule = (input: Input) => Output;

export const proposeToSchedule: ProposeToSchedule = ({ date, id }) =>
  E.gen(function* () {
    const getPlace = yield* Place.GetPlace;
    const place = yield* getPlace(id);
    const isAvailable = place.isAvailableAt(date);
    return new Proposal.Proposal({
      date,
      id: Proposal.ProposalId.make("1"),
      place: id,
      status: isAvailable ? "awaiting-confirmation" : "rejected",
    });
  });
