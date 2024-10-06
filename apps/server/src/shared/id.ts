import { Schema as S } from "@effect/schema";

import * as Str from "../shared/str.js";

export type Id<Brand extends string> = S.brand<
  S.SchemaClass<string, string>,
  `Id${Brand}`
>;

export const Id = <Brand extends string>(brand: Brand): Id<Brand> =>
  S.compose(Str.NonEmpty, Str.LengthShort).pipe(S.brand(`Id${brand}`));
