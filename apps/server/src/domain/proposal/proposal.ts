import type * as Place from "../../domain/place/place.js";
import * as Entity from "../../shared/entity.js";
import * as Id from "../../shared/id.js";

export const ProposalId: Id.Id<"Proposal"> = Id.Id("Proposal");
export type ProposalId = typeof ProposalId.Type;

export type Props = {
  date: string;
  id: ProposalId;
  place: Place.Place["id"];
  status: "awaiting-confirmation" | "rejected";
};

export class Proposal extends Entity.Entity<ProposalId> {
  readonly date: string;
  readonly place: Place.Place["id"];
  readonly status: "awaiting-confirmation" | "rejected";

  constructor(props: Props) {
    super(props.id);
    this.date = props.date;
    this.place = props.place;
    this.status = props.status;
  }
}
