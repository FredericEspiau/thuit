import { Schema } from "@effect/schema";

export class TechnicalError extends Schema.TaggedError<TechnicalError>()(
  "TechnicalError",
  {},
) {}
