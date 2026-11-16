import axios, { AxiosInstance, AxiosError } from 'axios';
import { TinyUrlException } from '../errors';
import { isValidUrl, isValidAlias } from '../utils';
import { UrlAliasResponse, BaseResponse } from '../models';

/**
 * Options for TinyUrlSimpleClient
 */
export interface TinyUrlSimpleClientOptions {
  /** Base URL for TinyURL API (default: https://tinyurl.com) */
  baseUrl?: string;
  /** Request timeout in milliseconds (default: 30000) */
  timeout?: number;
  /** Custom axios instance */
  axiosInstance?: AxiosInstance;
}

/**
 * Simple TinyURL client for basic URL shortening without authentication
 *
 * This client is designed for quick and simple URL shortening operations.
 * For advanced features like analytics, bulk operations, and authentication,
 * use the TinyURLClient instead.
 *
 * @example
 * ```typescript
 * const client = new TinyUrlSimpleClient();
 *
 * // Basic shortening
 * const shortUrl = await client.createShortUrl('https://www.example.com');
 * console.log(shortUrl); // https://tinyurl.com/abc123
 *
 * // With custom alias
 * const customUrl = await client.createShortUrl('https://www.example.com', 'mylink');
 * console.log(customUrl); // https://tinyurl.com/mylink
 * ```
 */
export class TinyUrlSimpleClient {
  private readonly axios: AxiosInstance;
  private readonly baseUrl: string;

  /**
   * Creates a new TinyUrlSimpleClient instance
   * @param options - Client configuration options
   */
  constructor(options: TinyUrlSimpleClientOptions = {}) {
    this.baseUrl = options.baseUrl || 'https://tinyurl.com';

    this.axios =
      options.axiosInstance ||
      axios.create({
        baseURL: this.baseUrl,
        timeout: options.timeout || 30000,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
      });
  }

  /**
   * Creates a shortened URL
   *
   * @param url - The long URL to shorten (required)
   * @param alias - Optional custom alias (5-30 characters, alphanumeric, hyphens, underscores only)
   * @returns The shortened URL
   * @throws {TinyUrlException} When the API returns an error
   * @throws {Error} When validation fails
   *
   * @example
   * ```typescript
   * // Basic usage
   * const shortUrl = await client.createShortUrl('https://www.example.com');
   *
   * // With custom alias
   * const customUrl = await client.createShortUrl('https://www.example.com', 'mylink');
   * ```
   */
  public async createShortUrl(url: string, alias?: string): Promise<string> {
    // Validate URL
    if (!url) {
      throw new Error('URL is required');
    }

    if (!isValidUrl(url)) {
      throw new Error('Invalid URL format. URL must start with http:// or https://');
    }

    // Validate alias if provided
    if (alias !== undefined) {
      if (!isValidAlias(alias)) {
        throw new Error(
          'Invalid alias. Alias must be 5-30 characters long and contain only alphanumeric characters, hyphens, and underscores'
        );
      }
    }

    try {
      const response = await this.axios.post<UrlAliasResponse>('/create', {
        url,
        ...(alias && { alias }),
      });

      if (response.data.code !== 0) {
        throw TinyUrlException.fromApiResponse(
          response.data.code,
          response.data.errors,
          response.status
        );
      }

      return response.data.data.tiny_url;
    } catch (error) {
      if (error instanceof TinyUrlException) {
        throw error;
      }

      if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError<BaseResponse>;
        if (axiosError.response?.data) {
          throw TinyUrlException.fromApiResponse(
            axiosError.response.data.code || 7,
            axiosError.response.data.errors || [axiosError.message],
            axiosError.response.status
          );
        }
        throw new Error(`HTTP request failed: ${axiosError.message}`, {
          cause: error,
        });
      }

      throw error;
    }
  }

  /**
   * Disposes of the client and cleans up resources
   * Note: Only call this if you're not using a custom axios instance
   */
  public dispose(): void {
    // Axios doesn't have a dispose method, but we can clear interceptors
    this.axios.interceptors.request.clear();
    this.axios.interceptors.response.clear();
  }
}
