export type ErrorCode =
  | "UNAUTHORIZED"
  | "VALIDATION_ERROR"
  | "AUTH_ERROR"
  | "NOT_FOUND"
  | "INTERNAL_ERROR"

export class AppError extends Error {
  readonly code: ErrorCode
  readonly statusCode: number

  constructor(code: ErrorCode, message: string, statusCode = 500) {
    super(message)
    this.name = "AppError"
    this.code = code
    this.statusCode = statusCode
  }
}
