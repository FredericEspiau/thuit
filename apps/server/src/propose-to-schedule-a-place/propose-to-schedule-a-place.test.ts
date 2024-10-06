import assert from "node:assert/strict";
import { suite as feature, test as scenario } from "node:test";
import * as E from "effect/Effect";
import {
  LILLE_100_2024_10_10,
  PARIS_200_NO_AVAILABILITIES,
} from "../domain/place/place.fixtures.js";
import * as Place from "../domain/place/place.js";
import { PROPOSAL } from "../domain/proposal/proposal.fixture.js";
import * as Proposal from "../domain/proposal/proposal.js";
import { proposeToSchedule } from "./propose-to-schedule-a-place.js";

feature("Propose to schedule a place", () => {
  scenario(
    `
    Given TheaterOne is available on 2024-10-10
    When proposing to schedule for 2024-10-10
    Then proposal should be sent awaiting confirmation`,
    async () => {
      const runnable = E.provideService(
        proposeToSchedule({
          date: "2024-10-10",
          id: LILLE_100_2024_10_10.id,
        }),
        Place.GetPlace,
        () => E.succeed(LILLE_100_2024_10_10),
      );
      const result = await E.runPromiseExit(runnable);
      assert.deepStrictEqual(
        result,
        E.succeed(
          new Proposal.Proposal({
            date: "2024-10-10",
            id: PROPOSAL.id,
            place: LILLE_100_2024_10_10.id,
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
      const runnable = E.provideService(
        proposeToSchedule({
          date: "2024-10-10",
          id: PARIS_200_NO_AVAILABILITIES.id,
        }),
        Place.GetPlace,
        () => E.succeed(PARIS_200_NO_AVAILABILITIES),
      );
      const result = await E.runPromiseExit(runnable);
      assert.deepStrictEqual(
        result,
        E.succeed(
          new Proposal.Proposal({
            date: "2024-10-10",
            id: PROPOSAL.id,
            place: PARIS_200_NO_AVAILABILITIES.id,
            status: "rejected",
          }),
        ),
      );
    },
  );
});
