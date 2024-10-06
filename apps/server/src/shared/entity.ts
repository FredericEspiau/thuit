import { Equal, Hash } from "effect";

export abstract class Entity<Brand> implements Equal.Equal {
  constructor(public readonly id: Brand) {}

  [Equal.symbol](that: Equal.Equal): boolean {
    return that.constructor === this.constructor
      ? this.id === (that as Entity<Brand>).id
      : false;
  }

  [Hash.symbol](): number {
    return Hash.hash(this.id);
  }
}
