import { Arbitrary, FastCheck, type Schema } from "effect";

import { en, Faker } from "@faker-js/faker";

export const faker = new Faker({ locale: [en] });

faker.seed(20210426);
faker.setDefaultRefDate(new Date("2021-04-26"));

export const generate = <A, I, R>(
  schema: Schema.Schema<A, I, R>,
  ...steps: Step<A>[]
): A => {
  const generated = FastCheck.sample(Arbitrary.make(schema), 1)[0] as A;
  return steps.reduce((acc, step) => step(acc), generated);
};

export class FakerBuilder<T> extends FastCheck.Arbitrary<T> {
  constructor(private readonly generator: (faker: Faker) => T) {
    super();
  }

  canShrinkWithoutContext(value: unknown): value is T {
    return false;
  }

  generate(): FastCheck.Value<T> {
    return new FastCheck.Value(this.generator(faker), undefined);
  }

  shrink(): FastCheck.Stream<FastCheck.Value<T>> {
    return FastCheck.Stream.nil();
  }
}

export const build = <T>(
  generator: (faker: Faker) => T,
): FastCheck.Arbitrary<T> => new FakerBuilder(generator);

export type Step<A> = (_: A) => A;
