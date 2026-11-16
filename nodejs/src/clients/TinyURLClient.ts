import axios, { AxiosInstance, AxiosError } from 'axios';
import { TinyUrlException } from '../errors';
import {
  isValidUrl,
  isValidAlias,
  isValidTag,
  isValidDescription,
  isValidRegionCode,
  sanitizeSearchQuery,
} from '../utils';
import {
  CreateTinyURLRequest,
  UpdateTinyURLRequest,
  UpdateUrlRequest,
  SourceTinyURLRequest,
  UpdateAnalyticsStatusRequest,
  UpdateAnalyticsSharingRequest,
  BulkRequest,
  UrlAliasResponse,
  AliasResponse,
  UrlResponse,
  UrlAliasHitsBillableResponse,
  AliasesCountResponse,
  RawLogsAnalyticsResponse,
  TimelineAnalyticsResponse,
  GeneralAnalyticsResponse,
  WeekdaysPopularityAnalyticsResponse,
  HoursPopularityAnalyticsResponse,
  TopSourcesAnalyticsResponse,
  TopLanguagesAnalyticsResponse,
  LocationAnalyticsResponse,
  BulkStatusResponse,
  BulkReportResponse,
  BaseResponse,
  AnalyticsQueryParams,
  TimelineAnalyticsQueryParams,
  LocationAnalyticsQueryParams,
  TinyUrlListType,
  TinyUrlListQueryParams,
} from '../models';

/**
 * Options for TinyURLClient
 */
export interface TinyURLClientOptions {
  /** Base URL for TinyURL API (default: https://api.tinyurl.com) */
  baseUrl?: string;
  /** API Bearer token for authentication */
  bearerToken?: string;
  /** API key for authentication (alternative to bearer token) */
  apiKey?: string;
  /** Request timeout in milliseconds (default: 30000) */
  timeout?: number;
  /** Custom axios instance */
  axiosInstance?: AxiosInstance;
}

/**
 * Comprehensive TinyURL API client with full feature support
 *
 * This client provides access to all TinyURL API features including:
 * - URL creation, update, and deletion
 * - Analytics (raw logs, timeline, browser/OS/device, popularity, sources, languages, location)
 * - Bulk operations
 * - Archive management
 * - Custom domains and aliases
 *
 * @example
 * ```typescript
 * // With Bearer Token (recommended)
 * const client = new TinyURLClient({
 *   bearerToken: 'your-bearer-token'
 * });
 *
 * // With API Key
 * const client = new TinyURLClient({
 *   apiKey: 'your-api-key'
 * });
 *
 * // Create a TinyURL
 * const result = await client.createTinyUrl({
 *   url: 'https://www.example.com',
 *   alias: 'mylink',
 *   tags: ['marketing', 'campaign-2024']
 * });
 *
 * // Get analytics
 * const analytics = await client.getGeneralAnalytics({
 *   from: '2024-01-01',
 *   to: '2024-12-31',
 *   alias: 'mylink'
 * });
 * ```
 */
export class TinyURLClient {
  private readonly axios: AxiosInstance;

  /**
   * Creates a new TinyURLClient instance
   * @param options - Client configuration options
   */
  constructor(options: TinyURLClientOptions = {}) {
    const baseURL = options.baseUrl || 'https://api.tinyurl.com';

    this.axios =
      options.axiosInstance ||
      axios.create({
        baseURL,
        timeout: options.timeout || 30000,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
      });

    // Set up authentication
    if (options.bearerToken) {
      this.axios.defaults.headers.common['Authorization'] = `Bearer ${options.bearerToken}`;
    } else if (options.apiKey) {
      this.axios.defaults.params = { api_token: options.apiKey };
    }
  }

  // ========== URL Management Methods ==========

  /**
   * Creates a new TinyURL
   * @param request - Create TinyURL request parameters
   * @returns Response with created TinyURL details
   */
  public async createTinyUrl(request: CreateTinyURLRequest): Promise<UrlAliasResponse> {
    this.validateCreateRequest(request);
    return this.handleRequest<UrlAliasResponse>('POST', '/create', request);
  }

  /**
   * Updates an existing TinyURL's alias, tags, or stats settings
   * @param request - Update TinyURL request parameters
   * @returns Response with updated TinyURL details
   */
  public async updateTinyUrl(request: UpdateTinyURLRequest): Promise<AliasResponse> {
    this.validateUpdateRequest(request);
    return this.handleRequest<AliasResponse>('PATCH', '/update', request);
  }

  /**
   * Changes the long URL of an existing TinyURL
   * @param request - Update URL request parameters
   * @returns Response with updated URL details
   */
  public async changeTinyUrl(request: UpdateUrlRequest): Promise<UrlResponse> {
    this.validateChangeRequest(request);
    return this.handleRequest<UrlResponse>('PATCH', '/change', request);
  }

  /**
   * Gets information about a specific TinyURL
   * @param domain - TinyURL domain
   * @param alias - TinyURL alias
   * @returns Response with TinyURL details including hits and user information
   */
  public async getTinyUrl(domain: string, alias: string): Promise<UrlAliasHitsBillableResponse> {
    if (!domain || !alias) {
      throw new Error('Domain and alias are required');
    }
    return this.handleRequest<UrlAliasHitsBillableResponse>(
      'GET',
      `/alias/${encodeURIComponent(domain)}/${encodeURIComponent(alias)}`
    );
  }

  /**
   * Deletes a TinyURL
   * @param domain - TinyURL domain
   * @param alias - TinyURL alias
   * @returns Response with deleted TinyURL details
   */
  public async deleteTinyUrl(domain: string, alias: string): Promise<UrlAliasResponse> {
    if (!domain || !alias) {
      throw new Error('Domain and alias are required');
    }
    return this.handleRequest<UrlAliasResponse>(
      'DELETE',
      `/alias/${encodeURIComponent(domain)}/${encodeURIComponent(alias)}`
    );
  }

  /**
   * Gets a list of TinyURLs
   * @param type - List type ('available' or 'archived')
   * @param params - Optional query parameters for filtering
   * @returns Response with array of TinyURLs
   */
  public async getTinyUrlsList(
    type: TinyUrlListType,
    params?: TinyUrlListQueryParams
  ): Promise<AliasResponse> {
    const queryParams: Record<string, string> = {};
    if (params?.from) queryParams.from = params.from;
    if (params?.to) queryParams.to = params.to;
    if (params?.search) queryParams.search = sanitizeSearchQuery(params.search) || '';

    return this.handleRequest<AliasResponse>('GET', `/urls/${type}`, undefined, queryParams);
  }

  /**
   * Gets count of TinyURLs
   * @param type - List type ('available' or 'archived')
   * @param params - Optional query parameters for filtering
   * @returns Response with TinyURL count
   */
  public async getTinyUrlsCount(
    type: TinyUrlListType,
    params?: TinyUrlListQueryParams
  ): Promise<AliasesCountResponse> {
    const queryParams: Record<string, string> = {};
    if (params?.from) queryParams.from = params.from;
    if (params?.to) queryParams.to = params.to;
    if (params?.search) queryParams.search = sanitizeSearchQuery(params.search) || '';

    return this.handleRequest<AliasesCountResponse>(
      'GET',
      `/urls/${type}/count`,
      undefined,
      queryParams
    );
  }

  /**
   * Archives or unarchives a TinyURL
   * @param request - Source TinyURL request with domain and alias
   * @param archive - true to archive, false to unarchive
   * @returns Response with updated TinyURL details
   */
  public async archiveTinyUrl(
    request: SourceTinyURLRequest,
    archive = true
  ): Promise<AliasResponse> {
    if (!request.domain || !request.alias) {
      throw new Error('Domain and alias are required');
    }
    // The archive endpoint uses the same path but handles both archive/unarchive
    return this.handleRequest<AliasResponse>('PATCH', '/archive', {
      ...request,
      archived: archive,
    });
  }

  /**
   * Enables or disables analytics collection for a TinyURL
   * @param request - Update analytics status request
   * @returns Response with updated TinyURL details
   */
  public async updateAnalyticsStatus(
    request: UpdateAnalyticsStatusRequest
  ): Promise<AliasResponse> {
    if (!request.domain || !request.alias) {
      throw new Error('Domain and alias are required');
    }
    return this.handleRequest<AliasResponse>('PATCH', '/analytics/status', request);
  }

  /**
   * Enables or disables public analytics sharing for a TinyURL
   * @param request - Update analytics sharing request
   * @returns Response with updated TinyURL details
   */
  public async updateAnalyticsSharing(
    request: UpdateAnalyticsSharingRequest
  ): Promise<AliasResponse> {
    if (!request.domain || !request.alias) {
      throw new Error('Domain and alias are required');
    }
    return this.handleRequest<AliasResponse>('PATCH', '/analytics/sharing', request);
  }

  // ========== Analytics Methods ==========

  /**
   * Gets raw analytics logs
   * @param params - Analytics query parameters
   * @returns Response with raw analytics logs
   */
  public async getRawLogsAnalytics(
    params: AnalyticsQueryParams
  ): Promise<RawLogsAnalyticsResponse> {
    this.validateAnalyticsParams(params);
    return this.handleRequest<RawLogsAnalyticsResponse>(
      'GET',
      '/analytics/raw/json',
      undefined,
      params as unknown as Record<string, string>
    );
  }

  /**
   * Gets timeline analytics
   * @param params - Timeline analytics query parameters
   * @returns Response with timeline analytics data
   */
  public async getTimelineAnalytics(
    params: TimelineAnalyticsQueryParams
  ): Promise<TimelineAnalyticsResponse> {
    this.validateAnalyticsParams(params);
    return this.handleRequest<TimelineAnalyticsResponse>(
      'GET',
      '/analytics/timeline',
      undefined,
      params as unknown as Record<string, string>
    );
  }

  /**
   * Gets general analytics (browser, OS, device)
   * @param params - Analytics query parameters
   * @returns Response with general analytics data
   */
  public async getGeneralAnalytics(
    params: AnalyticsQueryParams
  ): Promise<GeneralAnalyticsResponse> {
    this.validateAnalyticsParams(params);
    return this.handleRequest<GeneralAnalyticsResponse>(
      'GET',
      '/analytics/general',
      undefined,
      params as unknown as Record<string, string>
    );
  }

  /**
   * Gets weekdays popularity analytics
   * @param params - Analytics query parameters
   * @returns Response with weekdays popularity data
   */
  public async getWeekdaysPopularityAnalytics(
    params: AnalyticsQueryParams
  ): Promise<WeekdaysPopularityAnalyticsResponse> {
    this.validateAnalyticsParams(params);
    return this.handleRequest<WeekdaysPopularityAnalyticsResponse>(
      'GET',
      '/analytics/popularity/weekday',
      undefined,
      params as unknown as Record<string, string>
    );
  }

  /**
   * Gets hourly popularity analytics
   * @param params - Analytics query parameters
   * @returns Response with hourly popularity data
   */
  public async getHoursPopularityAnalytics(
    params: AnalyticsQueryParams
  ): Promise<HoursPopularityAnalyticsResponse> {
    this.validateAnalyticsParams(params);
    return this.handleRequest<HoursPopularityAnalyticsResponse>(
      'GET',
      '/analytics/popularity/hour',
      undefined,
      params as unknown as Record<string, string>
    );
  }

  /**
   * Gets top sources analytics
   * @param params - Analytics query parameters
   * @returns Response with top traffic sources data
   */
  public async getTopSourcesAnalytics(
    params: AnalyticsQueryParams
  ): Promise<TopSourcesAnalyticsResponse> {
    this.validateAnalyticsParams(params);
    return this.handleRequest<TopSourcesAnalyticsResponse>(
      'GET',
      '/analytics/sources/top',
      undefined,
      params as unknown as Record<string, string>
    );
  }

  /**
   * Gets top languages analytics
   * @param params - Analytics query parameters
   * @returns Response with top languages data
   */
  public async getTopLanguagesAnalytics(
    params: AnalyticsQueryParams
  ): Promise<TopLanguagesAnalyticsResponse> {
    this.validateAnalyticsParams(params);
    return this.handleRequest<TopLanguagesAnalyticsResponse>(
      'GET',
      '/analytics/languages/top',
      undefined,
      params as unknown as Record<string, string>
    );
  }

  /**
   * Gets location analytics
   * @param params - Location analytics query parameters
   * @returns Response with location analytics data
   */
  public async getLocationAnalytics(
    params: LocationAnalyticsQueryParams
  ): Promise<LocationAnalyticsResponse> {
    this.validateAnalyticsParams(params);
    if (!params.region) {
      throw new Error('Region is required for location analytics');
    }
    if (!isValidRegionCode(params.region)) {
      throw new Error('Invalid region code. Must be "world" or 2-letter ISO country code');
    }

    const { region, ...queryParams } = params;
    return this.handleRequest<LocationAnalyticsResponse>(
      'GET',
      `/analytics/location/${encodeURIComponent(region)}`,
      undefined,
      queryParams as unknown as Record<string, string>
    );
  }

  // ========== Bulk Operations Methods ==========

  /**
   * Creates a new bulk operation request
   * @param request - Bulk request with array of operations
   * @returns Response with bulk request status
   */
  public async createBulkRequest(request: BulkRequest): Promise<BulkStatusResponse> {
    if (!request.items || request.items.length === 0) {
      throw new Error('Bulk request must contain at least one item');
    }
    return this.handleRequest<BulkStatusResponse>('POST', '/bulk', request);
  }

  /**
   * Gets the status of a bulk request
   * @param bulkRequestId - Bulk request ID
   * @returns Response with bulk request status
   */
  public async getBulkRequestStatus(bulkRequestId: number): Promise<BulkStatusResponse> {
    if (!bulkRequestId || bulkRequestId <= 0) {
      throw new Error('Valid bulk request ID is required');
    }
    return this.handleRequest<BulkStatusResponse>('GET', `/bulk/${bulkRequestId}/status`);
  }

  /**
   * Gets the report of a bulk request
   * @param bulkRequestId - Bulk request ID
   * @returns Response with bulk request report
   */
  public async getBulkRequestReport(bulkRequestId: number): Promise<BulkReportResponse> {
    if (!bulkRequestId || bulkRequestId <= 0) {
      throw new Error('Valid bulk request ID is required');
    }
    return this.handleRequest<BulkReportResponse>('GET', `/bulk/${bulkRequestId}/report`);
  }

  // ========== Private Helper Methods ==========

  private async handleRequest<T extends BaseResponse>(
    method: string,
    path: string,
    data?: unknown,
    params?: Record<string, string>
  ): Promise<T> {
    try {
      const response = await this.axios.request<T>({
        method,
        url: path,
        data,
        params,
      });

      if (response.data.code !== 0) {
        throw TinyUrlException.fromApiResponse(
          response.data.code,
          response.data.errors,
          response.status
        );
      }

      return response.data;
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

  private validateCreateRequest(request: CreateTinyURLRequest): void {
    if (!request.url) {
      throw new Error('URL is required');
    }
    if (!isValidUrl(request.url)) {
      throw new Error('Invalid URL format');
    }
    if (request.alias && !isValidAlias(request.alias)) {
      throw new Error('Invalid alias format');
    }
    if (request.tags) {
      for (const tag of request.tags) {
        if (!isValidTag(tag)) {
          throw new Error(`Invalid tag: ${tag}`);
        }
      }
    }
    if (request.description && !isValidDescription(request.description)) {
      throw new Error('Description must be between 3 and 1000 characters');
    }
  }

  private validateUpdateRequest(request: UpdateTinyURLRequest): void {
    if (!request.domain || !request.alias) {
      throw new Error('Domain and alias are required');
    }
    if (request.new_alias && !isValidAlias(request.new_alias, 1)) {
      throw new Error('Invalid new alias format');
    }
    if (request.new_tags) {
      for (const tag of request.new_tags) {
        if (!isValidTag(tag)) {
          throw new Error(`Invalid tag: ${tag}`);
        }
      }
    }
  }

  private validateChangeRequest(request: UpdateUrlRequest): void {
    if (!request.domain || !request.alias) {
      throw new Error('Domain and alias are required');
    }
    if (!request.url) {
      throw new Error('URL is required');
    }
    if (!isValidUrl(request.url)) {
      throw new Error('Invalid URL format');
    }
  }

  private validateAnalyticsParams(params: AnalyticsQueryParams): void {
    if (!params.from) {
      throw new Error('From date is required for analytics');
    }
  }

  /**
   * Disposes of the client and cleans up resources
   * Note: Only call this if you're not using a custom axios instance
   */
  public dispose(): void {
    this.axios.interceptors.request.clear();
    this.axios.interceptors.response.clear();
  }
}
