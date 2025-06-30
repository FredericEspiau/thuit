/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { Schema } from "effect";
import { Equal, Hash } from "effect";
import type { Annotations, Struct } from "effect/Schema";

type MissingSelfGeneric<
  Usage extends string,
  Params extends string = "",
> = `Missing \`Self\` generic - use \`class Self extends ${Usage}<Self>()(${Params}{ ... })\``;

type ClassAnnotations<Self, A> =
  | Annotations.Schema<Self>
  | readonly [
      Annotations.Schema<Self> | undefined,
      (Annotations.Schema<Self> | undefined)?,
      Annotations.Schema<A>?,
    ];

export const Entity =
  <Self = never>(identifier: string) =>
  <Pub extends Schema.Struct.Fields, Priv extends Schema.Struct.Fields>(
    pub: Pub,
    priv?: Priv,
    annotations?: ClassAnnotations<Self, Struct.Type<Priv> & Struct.Type<Pub>>,
  ): [Self] extends [never]
    ? MissingSelfGeneric<"Class">
    : Schema.Class<
        Self,
        Priv & Pub,
        Schema.Struct.Encoded<Pub>,
        Schema.Struct.Context<Pub>,
        Schema.Struct.Constructor<Pub>,
        {},
        {}
      > =>
    // @ts-expect-error this works
    class extends Schema.Class<Self>(identifier)(
      {
        ...pub,
        ...priv,
      },
      annotations,
    ) {
      [Equal.symbol](this: any, that: any) {
        return that.constructor === this.constructor
          ? this.id === that.id
          : false;
      }

      [Hash.symbol](this: any) {
        return Hash.hash(this.id);
      }
    };

export const defaultValue = <
  S extends Schema.Schema.All,
  Default extends Schema.Schema.Type<S>,
>(
  schema: S,
  def: Default,
) =>
  Schema.optionalWith(schema, {
    default: def,
  });
