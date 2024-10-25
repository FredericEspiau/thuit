import { Schema as S } from "@effect/schema";
import { isString } from "effect/Predicate";

export type NonEmpty = S.Schema<string, string>;
export const NonEmpty: NonEmpty = S.NonEmptyString;

export const LENGTH_SHORT = 255;

export type LengthShort = S.Schema<string, string>;
export const LengthShort: LengthShort = S.String.pipe(
  S.maxLength(LENGTH_SHORT),
);

export const LENGTH_MEDIUM = 1024;

export type LengthMedium = S.Schema<string, string>;
export const LengthMedium: LengthMedium = S.String.pipe(
  S.maxLength(LENGTH_MEDIUM),
);

export const LENGTH_LONG = 4096;

export type LengthLong = S.Schema<string, string>;
export const LengthLong: LengthLong = S.String.pipe(S.maxLength(LENGTH_LONG));

export const is = isString;
