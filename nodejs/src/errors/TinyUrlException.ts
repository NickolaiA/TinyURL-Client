/**
 * Custom error class for TinyURL API errors
 * 
 * @example
 * ```typescript
 * try {
 *   await client.createTinyUrl({ url: 'invalid-url' });
 * } catch (error) {
 *   if (error instanceof TinyUrlException) {
 *     console.log(`Error code: ${error.errorCode}`);
 *     console.log(`Errors: ${error.errors.join(', ')}`);
 *   }
 * }
 * ```
 */
export class TinyUrlException extends Error {
  /**
   * TinyURL API error code
   * - 0: OK
   * - 1: Not authorized
   * - 2: Not implemented
   * - 3: Forbidden
   * - 4: Permission denied
   * - 5: Validation fails
   * - 6: Not found
   * - 7: Internal server error
   */
  public readonly errorCode: number;

  /** Array of error messages from the API */
  public readonly errors: string[];

  /** HTTP status code */
  public readonly statusCode?: number;

  /**
   * Creates a new TinyUrlException
   * @param message - Main error message
   * @param errorCode - TinyURL API error code
   * @param errors - Array of detailed error messages
   * @param statusCode - HTTP status code (optional)
   */
  constructor(message: string, errorCode: number, errors: string[] = [], statusCode?: number) {
    super(message);
    this.name = 'TinyUrlException';
    this.errorCode = errorCode;
    this.errors = errors;
    this.statusCode = statusCode;

    // Maintains proper stack trace for where our error was thrown (only available on V8)
    if (typeof Error.captureStackTrace === 'function') {
      Error.captureStackTrace(this, TinyUrlException);
    }
  }

  /**
   * Gets a human-readable error message based on error code
   */
  public getErrorCodeMessage(): string {
    const errorMessages: Record<number, string> = {
      0: 'OK',
      1: 'Not authorized - Please check your API credentials',
      2: 'Not implemented',
      3: 'Forbidden',
      4: 'Permission denied - You do not have permission to access this resource',
      5: 'Validation failed - Please check your request parameters',
      6: 'Not found - The requested resource could not be found',
      7: 'Internal server error - Please try again later',
    };

    return errorMessages[this.errorCode] || `Unknown error code: ${this.errorCode}`;
  }

  /**
   * Creates a TinyUrlException from an API response
   */
  public static fromApiResponse(
    code: number,
    errors: string[],
    statusCode?: number
  ): TinyUrlException {
    const mainMessage = errors.length > 0 ? errors[0]! : 'TinyURL API error occurred';
    return new TinyUrlException(mainMessage, code, errors, statusCode);
  }

  /**
   * Returns a detailed error message including all errors
   */
  public override toString(): string {
    const codeMsg = this.getErrorCodeMessage();
    const errorsMsg = this.errors.length > 0 ? `\nErrors: ${this.errors.join(', ')}` : '';
    const statusMsg = this.statusCode ? `\nHTTP Status: ${this.statusCode}` : '';
    return `${this.name}: ${this.message}\nError Code: ${this.errorCode} (${codeMsg})${errorsMsg}${statusMsg}`;
  }
}
