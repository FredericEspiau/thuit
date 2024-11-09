import { Exit } from "effect";
import * as E from "effect/Effect";

import {
  expect,
  suite as feature,
  suite as rule,
  test as scenario,
} from "vitest";

import * as Availability from "#domain/availability.js";
import * as City from "#domain/city.js";
import * as Errs from "#domain/errs.js";
import * as Place from "#domain/place.js";

import { findPlaces } from "./find-places.js";

feature("Find places", () => {
  rule("In a given city ", () => {
    scenario(
      `
      Given we have two places
      When asking for all places
      Then the result should be those two places`,
      async () => {
        const ALL_PLACES = [Place.Fixtures.build(), Place.Fixtures.build()];
        const runnable = E.provideService(
          findPlaces(),
          Place.Gateways.GetAllPlaces,
          () => E.succeed(ALL_PLACES),
        );
        const result = await E.runPromiseExit(runnable);
        expect(result).toStrictEqual(E.succeed(ALL_PLACES));
      },
    );
    scenario(
      `
      Given a place called TheatreOne in Lille and a place called TheatreTwo in Paris
      When asking for all places in Lille
      Then the result should be only TheatreOne`,
      async () => {
        const IN_LILLE = Place.Fixtures.build(Place.Fixtures.inCity("Lille"));
        const ALL_PLACES = [IN_LILLE, Place.Fixtures.build()];
        const runnable = E.provideService(
          findPlaces({ city: City.Name.make("Lille") }),
          Place.Gateways.GetAllPlaces,
          () => E.succeed(ALL_PLACES),
        );
        const result = await E.runPromiseExit(runnable);
        expect(result).toStrictEqual(E.succeed([IN_LILLE]));
      },
    );
    scenario(
      `
      Given a place called TheatreOne in Lille and a place called TheatreTwo in Paris
      When asking for all places in Nice
      Then the result should be empty`,
      async () => {
        const ALL_PLACES = [
          Place.Fixtures.build(Place.Fixtures.inCity("Lille")),
          Place.Fixtures.build(Place.Fixtures.inCity("Paris")),
        ];
        const runnable = E.provideService(
          findPlaces({ city: City.Name.make("Nice") }),
          Place.Gateways.GetAllPlaces,
          () => E.succeed(ALL_PLACES),
        );
        const result = await E.runPromiseExit(runnable);
        expect(result).toStrictEqual(E.succeed([]));
      },
    );
  });
  scenario("Proxy technical errors", async () => {
    const runnable = E.provideService(
      findPlaces(),
      Place.Gateways.GetAllPlaces,
      () => E.fail(new Errs.TechnicalError()),
    );
    const result = await E.runPromiseExit(runnable);
    expect(Exit.isFailure(result)).toStrictEqual(true);
  });
  rule("For a certain budget", () => {
    scenario(
      `
      Given a place called TheatreOne that costs 100 and a place called TheatreTwo that costs 200
      When asking for all places with a budget of 150
      Then the result should be TheatreOne`,
      async () => {
        const COSTS_100 = Place.Fixtures.build(Place.Fixtures.costs(100));
        const ALL_PLACES = [
          COSTS_100,
          Place.Fixtures.build(Place.Fixtures.costs(200)),
        ];
        const runnable = E.provideService(
          findPlaces({ budget: { max: 150 } }),
          Place.Gateways.GetAllPlaces,
          () => E.succeed(ALL_PLACES),
        );
        const result = await E.runPromiseExit(runnable);
        expect(result).toStrictEqual(E.succeed([COSTS_100]));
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
        const AVAILABLE = Place.Fixtures.build(
          Place.Fixtures.withAvailabilities(["2024-10-10"]),
        );
        const ALL_PLACES = [
          AVAILABLE,
          Place.Fixtures.build(
            Place.Fixtures.withAvailabilities(["2023-05-05"]),
          ),
        ];
        const runnable = E.provideService(
          findPlaces({ date: Availability.Availability.make("2024-10-10") }),
          Place.Gateways.GetAllPlaces,
          () => E.succeed(ALL_PLACES),
        );
        const result = await E.runPromiseExit(runnable);
        expect(result).toStrictEqual(E.succeed([AVAILABLE]));
      },
    );
  });
});
