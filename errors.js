export class AppError extends Error {
  constructor(msg, code) {
    super(msg);
    this.name = "AppError";
    this.code = code ?? "UNKNOWN";
  }
}
