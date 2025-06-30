import { createServer } from "node:http";

import { HttpApiBuilder } from "@effect/platform";
import { HttpMiddleware, HttpServer } from "@effect/platform";
import { NodeHttpServer, NodeRuntime } from "@effect/platform-node";
import { Logger } from "effect";
import * as E from "effect/Effect";
import * as Layer from "effect/Layer";

import * as Place from "#domain/place.js";

import { MyApi } from "./api.js";
import * as FindPlaces from "./use-cases/find-places/find-places.js";

import * as Seed from "../tests/setup/seed.js";

const RootApiLive = HttpApiBuilder.group(MyApi, "root", (handlers) =>
  handlers.handle("findPlaces", ({ payload }) => {
    const runnable = E.provideService(
      FindPlaces.findPlaces(payload),
      Place.Gateways.GetAllPlaces,
      () => E.succeed(Object.values(Seed.PLACES) as any),
    ).pipe(E.withLogSpan("findPlacesUseCase"), E.provide(Logger.pretty));
    return runnable;
  }),
);

const MyApiLive = HttpApiBuilder.api(MyApi).pipe(Layer.provide(RootApiLive));

const HttpLive = HttpApiBuilder.serve(HttpMiddleware.logger).pipe(
  Layer.provide(HttpApiBuilder.middlewareCors()),
  Layer.provide(MyApiLive),
  HttpServer.withLogAddress,
  Layer.provide(NodeHttpServer.layer(createServer, { port: 8080 })),
);

Layer.launch(HttpLive).pipe(NodeRuntime.runMain);
