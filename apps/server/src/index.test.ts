import assert from "node:assert/strict";
import { suite as feature, suite as rule, test as scenario } from "node:test";
import * as A from "effect/Array";
import * as E from "effect/Effect";
import { pipe } from "effect/Function";
// look for a place to host a theater play

interface Search {
  city?: string;
}

interface Place {
  name: string;
  city: string;
}

class TechnicalError extends Error {
  constructor(options?: ErrorOptions) {
    super("", options);
    this.name = "TechnicalError";
  }
}

type GetAllPlaces = () => E.Effect<ReadonlyArray<Place>>;

const places = [
  { name: "TheatreOne", city: "Lille" },
  { name: "TheatreTwo", city: "Paris" },
];

type GetPlaces = (search?: Search) => E.Effect<ReadonlyArray<Place>>;

const getPlaces: GetPlaces = (search) =>
  pipe(
    places,
    A.filter((place) =>
      search?.city == null ? true : place.city === search?.city,
    ),
    E.succeed,
  );

feature("Find places", () => {
  rule("In a given city ", () => {
    scenario(
      `
      Given a place called TheatreOne and a place called TheatreTwo
      When asking for all places
      Then the result should be both TheatreOne and TheatreTwo`,
      async () => {
        const result = await E.runPromiseExit(getPlaces());
        assert.deepStrictEqual(
          result,
          E.succeed([
            { name: "TheatreOne", city: "Lille" },
            { name: "TheatreTwo", city: "Paris" },
          ]),
        );
      },
    );
    scenario(
      `
      Given a place called TheatreOne in Lille
      When asking for all places in Lille
      Then the result should be only TheatreOne`,
      async () => {
        const result = await E.runPromiseExit(getPlaces({ city: "Lille" }));
        assert.deepStrictEqual(
          result,
          E.succeed([{ name: "TheatreOne", city: "Lille" }]),
        );
      },
    );
  });
});
