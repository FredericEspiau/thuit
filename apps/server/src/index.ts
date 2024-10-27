import { createServer } from "node:http";

import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
} from "@effect/platform";
import { HttpMiddleware, HttpServer } from "@effect/platform";
import { NodeHttpServer, NodeRuntime } from "@effect/platform-node";
import { Schema } from "effect";
import * as E from "effect/Effect";
import * as Layer from "effect/Layer";

import * as Errs from "#domain/errs.js";
import * as Place from "#domain/place.js";

import { findPlaces } from "./find-places/find-places.js";

class RootApi extends HttpApiGroup.make("root").add(
  HttpApiEndpoint.post("findPlaces", "/find-places")
    .addSuccess(Schema.Array(Place.Place))
    .addError(Errs.TechnicalError)
    .setPayload(
      Schema.NullishOr(
        Schema.Struct({
          city: Schema.NullishOr(Schema.String).pipe(Schema.optional),
        }),
      ),
    ),
) {}

class MyApi extends HttpApi.empty.add(RootApi) {}

const place = Place.Fixtures.build();

const RootApiLive = HttpApiBuilder.group(MyApi, "root", (handlers) =>
  handlers.handle("findPlaces", ({ payload }) => {
    const runnable = E.provideService(
      findPlaces({ city: payload?.city }),
      Place.Gateways.GetAllPlaces,
      () => E.succeed([place]),
    );
    return runnable;
  }),
);

const MyApiLive = HttpApiBuilder.api(MyApi).pipe(Layer.provide(RootApiLive));

// use the `HttpApiBuilder.serve` function to register our API with the HTTP
// server
const HttpLive = HttpApiBuilder.serve(HttpMiddleware.logger).pipe(
  // Add CORS middleware
  Layer.provide(HttpApiBuilder.middlewareCors()),
  // Provide the API implementation
  Layer.provide(MyApiLive),
  // Log the address the server is listening on
  HttpServer.withLogAddress,
  // Provide the HTTP server implementation
  Layer.provide(NodeHttpServer.layer(createServer, { port: 8080 })),
);

// run the server
Layer.launch(HttpLive).pipe(NodeRuntime.runMain);
