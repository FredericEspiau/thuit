import { Exit } from "effect";
import * as E from "effect/Effect";

import {
  expect,
  suite as feature,
  suite as rule,
  test as scenario,
} from "vitest";

import * as Errs from "#domain/errs.js";
import * as Place from "#domain/place.js";
import * as Proposal from "#domain/proposal.js";

import { proposeToSchedule } from "./propose-to-schedule-a-place.js";

feature("Propose to schedule a place", () => {
  scenario(
    `
    Given TheaterOne is available on 2024-10-10
    When proposing to schedule for 2024-10-10
    Then proposal should be sent awaiting confirmation`,
    async () => {
      const PLACE = Place.Fixtures.build(
        Place.Fixtures.availableOn("2024-10-10"),
      );
      const runnable = E.provideService(
        proposeToSchedule({
          date: "2024-10-10",
          id: PLACE.id,
        }),
        Place.Gateways.GetPlace,
        () => E.succeed(PLACE),
      );
      const result = await E.runPromiseExit(runnable);
      expect(result).toStrictEqual(
        E.succeed(
          new Proposal.Proposal({
            date: "2024-10-10",
            id: Proposal.Public.id.make("0192a51a-a1fe-7cc2-beec-448cc11f523f"),
            place: PLACE.id,
            status: "awaiting-confirmation",
          }),
        ),
      );
    },
  );
  scenario(
    `
    Given TheaterTwo is not available on 2024-10-10
    When proposing to schedule for 2024-10-10
    Then proposal should be rejected`,
    async () => {
      const PLACE = Place.Fixtures.build(Place.Fixtures.withAvailabilities([]));
      const runnable = E.provideService(
        proposeToSchedule({
          date: "2024-10-10",
          id: PLACE.id,
        }),
        Place.Gateways.GetPlace,
        () => E.succeed(PLACE),
      );
      const result = await E.runPromiseExit(runnable);
      expect(result).toStrictEqual(
        E.succeed(
          new Proposal.Proposal({
            date: "2024-10-10",
            id: Proposal.Public.id.make("0192a51a-a1fe-7cc2-beec-448cc11f523f"),
            place: PLACE.id,
            status: "rejected",
          }),
        ),
      );
    },
  );
  scenario(
    `
    When there is a technical error
    Then the result should be a failure because of a technical error`,
    async () => {
      const runnable = E.provideService(
        proposeToSchedule({
          date: "2024-10-10",
          id: Place.Fixtures.build().id,
        }),
        Place.Gateways.GetPlace,
        () => E.fail(new Errs.TechnicalError()),
      );
      const result = await E.runPromiseExit(runnable);
      expect(Exit.isFailure(result)).toStrictEqual(true);
    },
  );
});
