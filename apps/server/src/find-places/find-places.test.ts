import assert from "node:assert/strict";
import { suite as feature, suite as rule, test as scenario } from "node:test";
import * as E from "effect/Effect";
import {
  ALL_PLACES,
  LILLE_100_2024_10_10,
} from "../domain/place/place.fixtures.js";
import { GetAllPlaces, type Place } from "../domain/place/place.js";
import { TechnicalError } from "../domain/technical-error.js";
import { findPlaces } from "./find-places.js";

feature("Find places", () => {
  rule("In a given city ", () => {
    scenario(
      `
      Given a place called TheatreOne and a place called TheatreTwo
      When asking for all places
      Then the result should be both TheatreOne and TheatreTwo`,
      async () => {
        const runnable = E.provideService(findPlaces(), GetAllPlaces, () =>
          E.succeed(ALL_PLACES),
        );
        const result = await E.runPromiseExit(runnable);
        assert.deepStrictEqual(result, E.succeed(ALL_PLACES));
      },
    );
    scenario(
      `
      Given a place called TheatreOne in Lille and a place called TheatreTwo in Paris
      When asking for all places in Lille
      Then the result should be only TheatreOne`,
      async () => {
        const runnable = E.provideService(
          findPlaces({ city: "Lille" }),
          GetAllPlaces,
          () => E.succeed(ALL_PLACES),
        );
        const result = await E.runPromiseExit(runnable);
        assert.deepStrictEqual(result, E.succeed([LILLE_100_2024_10_10]));
      },
    );
    scenario(
      `
      Given a place called TheatreOne in Lille and a place called TheatreTwo in Paris
      When asking for all places in Nice
      Then the result should be empty`,
      async () => {
        const runnable = E.provideService(
          findPlaces({ city: "Nice" }),
          GetAllPlaces,
          () => E.succeed(ALL_PLACES),
        );
        const result = await E.runPromiseExit(runnable);
        assert.deepStrictEqual(result, E.succeed([]));
      },
    );
  });
  rule("If there is a technical error", () => {
    scenario(
      `
      Given a place called TheatreOne and a place called TheatreTwo
      When asking for all places
      Then the result should be a technical error`,
      async () => {
        const runnable = E.provideService(findPlaces(), GetAllPlaces, () =>
          E.fail(new TechnicalError()),
        );
        const result = await E.runPromiseExit(runnable);
        assert.ok(E.isFailure(result));
      },
    );
  });
  rule("For a certain budget", () => {
    scenario(
      `
      Given a place called TheatreOne that costs 100 and a place called TheatreTwo that costs 200
      When asking for all places with a budget of 150
      Then the result should be TheatreOne`,
      async () => {
        const runnable = E.provideService(
          findPlaces({ budget: { max: 150 } }),
          GetAllPlaces,
          () => E.succeed(ALL_PLACES),
        );
        const result = await E.runPromiseExit(runnable);
        assert.deepStrictEqual(result, E.succeed([LILLE_100_2024_10_10]));
      },
    );
  });
  rule("For a certain date", () => {
    scenario(
      `
      Given a place called TheatreOne available on 2024-10-10 and a place called TheatreTwo that is not available
      When asking for all places available on 2024-10-10
      Then the result should be TheatreOne`,
      async () => {
        const runnable = E.provideService(
          findPlaces({ date: "2024-10-10" }),
          GetAllPlaces,
          () => E.succeed(ALL_PLACES),
        );
        const result = await E.runPromiseExit(runnable);
        assert.deepStrictEqual(result, E.succeed([LILLE_100_2024_10_10]));
      },
    );
  });
});
