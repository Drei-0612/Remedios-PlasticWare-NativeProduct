class CustomerValidationError extends Error {
  constructor(message, statusCode = 400) {
    super(message);
    this.name = "CustomerValidationError";
    this.statusCode = statusCode;
  }
}

export { default } from './ValidationError.js';
