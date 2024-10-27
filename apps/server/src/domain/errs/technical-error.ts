import { Schema } from "effect";

export class TechnicalError extends Schema.TaggedError<TechnicalError>()(
  "TechnicalError",
  {},
) {}
