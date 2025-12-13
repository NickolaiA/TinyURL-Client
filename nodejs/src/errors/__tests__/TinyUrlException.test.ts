import { TinyUrlException } from '../../errors/TinyUrlException';

describe('TinyUrlException', () => {
  describe('constructor', () => {
    it('should create exception with message and error code', () => {
      const exception = new TinyUrlException('Test error', 5, ['Error 1', 'Error 2'], 422);

      expect(exception.message).toBe('Test error');
      expect(exception.errorCode).toBe(5);
      expect(exception.errors).toEqual(['Error 1', 'Error 2']);
      expect(exception.statusCode).toBe(422);
      expect(exception.name).toBe('TinyUrlException');
    });

    it('should work with empty errors array', () => {
      const exception = new TinyUrlException('Test error', 1);

      expect(exception.errors).toEqual([]);
      expect(exception.statusCode).toBeUndefined();
    });
  });

  describe('getErrorCodeMessage', () => {
    it('should return correct message for known error codes', () => {
      expect(new TinyUrlException('', 0).getErrorCodeMessage()).toBe('OK');
      expect(new TinyUrlException('', 1).getErrorCodeMessage()).toContain('Not authorized');
      expect(new TinyUrlException('', 4).getErrorCodeMessage()).toContain('Permission denied');
      expect(new TinyUrlException('', 5).getErrorCodeMessage()).toContain('Validation failed');
      expect(new TinyUrlException('', 6).getErrorCodeMessage()).toContain('Not found');
      expect(new TinyUrlException('', 7).getErrorCodeMessage()).toContain('Internal server error');
    });

    it('should return unknown error message for invalid codes', () => {
      const exception = new TinyUrlException('Test', 999);
      expect(exception.getErrorCodeMessage()).toContain('Unknown error code');
    });
  });

  describe('fromApiResponse', () => {
    it('should create exception from API response', () => {
      const exception = TinyUrlException.fromApiResponse(
        5,
        ['Invalid URL', 'Alias too short'],
        422
      );

      expect(exception.message).toBe('Invalid URL');
      expect(exception.errorCode).toBe(5);
      expect(exception.errors).toEqual(['Invalid URL', 'Alias too short']);
      expect(exception.statusCode).toBe(422);
    });

    it('should use default message when errors array is empty', () => {
      const exception = TinyUrlException.fromApiResponse(7, [], 500);

      expect(exception.message).toBe('TinyURL API error occurred');
      expect(exception.errorCode).toBe(7);
    });
  });

  describe('toString', () => {
    it('should return detailed error message', () => {
      const exception = new TinyUrlException('Test error', 5, ['Error 1', 'Error 2'], 422);
      const errorString = exception.toString();

      expect(errorString).toContain('TinyUrlException');
      expect(errorString).toContain('Test error');
      expect(errorString).toContain('Error Code: 5');
      expect(errorString).toContain('Validation failed');
      expect(errorString).toContain('Errors: Error 1, Error 2');
      expect(errorString).toContain('HTTP Status: 422');
    });

    it('should work without status code and errors', () => {
      const exception = new TinyUrlException('Simple error', 1);
      const errorString = exception.toString();

      expect(errorString).toContain('Simple error');
      expect(errorString).not.toContain('HTTP Status');
      expect(errorString).not.toContain('Errors:');
    });
  });
});
