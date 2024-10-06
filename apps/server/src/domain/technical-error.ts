export class TechnicalError extends Error {
  constructor(options?: ErrorOptions) {
    super("", options);
    this.name = "TechnicalError";
  }
}
