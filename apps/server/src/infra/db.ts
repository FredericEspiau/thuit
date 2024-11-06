import {
  type CollectionsMap,
  type DBsMap,
  type PongoClient,
  pongoClient,
  type PongoCollectionSchema,
  type PongoDbSchema,
  pongoSchema,
} from "@event-driven-io/pongo";

import type * as Place from "#domain/place.js";
import type * as Proposal from "#domain/proposal.js";

import * as Str from "#utils/str.js";

export type Collections = CollectionsMap<{
  places: PongoCollectionSchema<Place.Public>;
  proposals: PongoCollectionSchema<Proposal.Public>;
}>;

export interface Client
  extends PongoClient,
    DBsMap<{
      database: PongoDbSchema<{
        places: PongoCollectionSchema<Place.Public>;
        proposals: PongoCollectionSchema<Proposal.Public>;
      }>;
    }> {}

interface Config {
  database: string;
  host: string;
  password: string;
  port: number;
  user: string;
}

const getConnectionString = (config: Config | string) =>
  Str.is(config)
    ? config
    : `postgres://${config.user}:${config.password}@${config.host}:${String(config.port)}/${config.database}`;

export const connect = (config: Config | string) => {
  const connectionString = getConnectionString(config);

  // don't do that in production
  console.log({ connectionString });

  return pongoClient(connectionString, {
    schema: {
      definition: pongoSchema.client({
        database: pongoSchema.db({
          places: pongoSchema.collection<Place.Public>("places"),
          proposals: pongoSchema.collection<Proposal.Public>("proposals"),
        }),
      }),
    },
  });
};
