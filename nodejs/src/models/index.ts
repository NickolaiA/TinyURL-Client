/**
 * Base response structure for all TinyURL API responses
 */
export interface BaseResponse {
  /**
   * Operation result code
   * - 0: OK
   * - 1: Not authorized
   * - 2: Not implemented
   * - 3: Forbidden
   * - 4: Permission denied
   * - 5: Validation fails
   * - 6: Not found
   * - 7: Internal server error
   */
  code: number;
  /** Array of error messages, if any */
  errors: string[];
}

/**
 * Generic API response
 */
export interface GenericResponse<T = unknown> extends BaseResponse {
  /** Response data */
  data: T | null;
}

/**
 * Analytics data for a specific time period
 */
export interface RawLogsAnalyticsData {
  datetime: string;
  tiny_url: string;
  url: string;
  referer: string | null;
  ip: string;
  country: string | null;
  is_bot: boolean | null;
  browser: {
    name: string | null;
    version: string | null;
  };
  os: {
    name: string | null;
    version: string | null;
  };
  device: string | null;
  language: string | null;
  tags: string[];
}

/**
 * Raw logs analytics response
 */
export interface RawLogsAnalyticsResponse extends BaseResponse {
  data: RawLogsAnalyticsData[];
}

/**
 * Timeline analytics dataset item
 */
export interface TimelineDatasetItem {
  datetime: string;
  total: number;
  unique: number;
  human: number;
}

/**
 * Timeline analytics data
 */
export interface TimelineAnalyticsData {
  dataset: TimelineDatasetItem[];
  interval: 'minute' | 'hour' | 'day' | 'week' | 'month';
  timezone: string;
}

/**
 * Timeline analytics response
 */
export interface TimelineAnalyticsResponse extends BaseResponse {
  data: TimelineAnalyticsData;
}

/**
 * Browser analytics data item
 */
export interface BrowserAnalyticsItem {
  name: string;
  value: number;
  children: Array<{
    name: string;
    value: number;
  }>;
}

/**
 * OS analytics data item
 */
export interface OsAnalyticsItem {
  name: string;
  value: number;
  children: Array<{
    name: string;
    value: number;
  }>;
}

/**
 * Device analytics data item
 */
export interface DeviceAnalyticsItem {
  name: string;
  value: number;
}

/**
 * General analytics data
 */
export interface GeneralAnalyticsData {
  dataset: Array<{
    browser: BrowserAnalyticsItem[];
    os: OsAnalyticsItem[];
    device: DeviceAnalyticsItem[];
  }>;
  total: number;
}

/**
 * General analytics response
 */
export interface GeneralAnalyticsResponse extends BaseResponse {
  data: GeneralAnalyticsData;
}

/**
 * Weekdays popularity analytics data
 */
export interface WeekdaysPopularityAnalyticsData {
  dataset: [number, number, number, number, number, number, number];
}

/**
 * Weekdays popularity analytics response
 */
export interface WeekdaysPopularityAnalyticsResponse extends BaseResponse {
  data: WeekdaysPopularityAnalyticsData;
}

/**
 * Hours popularity analytics data
 */
export interface HoursPopularityAnalyticsData {
  dataset: number[]; // Array of 24 numbers
}

/**
 * Hours popularity analytics response
 */
export interface HoursPopularityAnalyticsResponse extends BaseResponse {
  data: HoursPopularityAnalyticsData;
}

/**
 * Top sources analytics item
 */
export interface TopSourceItem {
  source: string;
  hits: number;
}

/**
 * Top sources analytics data
 */
export interface TopSourcesAnalyticsData {
  dataset: TopSourceItem[];
  direct: number;
  total: number;
}

/**
 * Top sources analytics response
 */
export interface TopSourcesAnalyticsResponse extends BaseResponse {
  data: TopSourcesAnalyticsData;
}

/**
 * Top languages analytics item
 */
export interface TopLanguageItem {
  language: string;
  hits: number;
}

/**
 * Top languages analytics data
 */
export interface TopLanguagesAnalyticsData {
  dataset: TopLanguageItem[];
  none: number;
  total: number;
}

/**
 * Top languages analytics response
 */
export interface TopLanguagesAnalyticsResponse extends BaseResponse {
  data: TopLanguagesAnalyticsData;
}

/**
 * Location analytics item
 */
export interface LocationItem {
  name: string;
  value: number;
}

/**
 * Location analytics data
 */
export interface LocationAnalyticsData {
  dataset: LocationItem[];
  none: number;
  total: number;
}

/**
 * Location analytics response
 */
export interface LocationAnalyticsResponse extends BaseResponse {
  data: LocationAnalyticsData;
}

/**
 * User metadata type
 */
export type UserMetadata = string | number | boolean;

/**
 * Create TinyURL request
 */
export interface CreateTinyURLRequest {
  /** The long URL that will be shortened (required) */
  url: string;
  /** The domain for the TinyURL (default: tinyurl.com) */
  domain?: string;
  /** Custom alias (5-30 characters for tinyurl.com, 1+ for branded domains) */
  alias?: string;
  /** Tags to categorize the TinyURL */
  tags?: string[];
  /** Expiration date in ISO8601 format (null for never expires) */
  expires_at?: string | null;
  /** Description of the alias (3-1000 characters) */
  description?: string | null;
}

/**
 * Update TinyURL request
 */
export interface UpdateTinyURLRequest {
  /** Existing domain for this TinyURL (required) */
  domain: string;
  /** Existing alias for this TinyURL (required) */
  alias: string;
  /** New domain to switch to */
  new_domain?: string;
  /** New alias to switch to */
  new_alias?: string;
  /** Enable/disable click analytics collection */
  new_stats?: boolean;
  /** New tags (overwrites existing tags) */
  new_tags?: string[];
  /** New expiration date (null for never expires) */
  new_expires_at?: string | null;
  /** New description */
  new_description?: string | null;
}

/**
 * Update URL request (change long URL)
 */
export interface UpdateUrlRequest {
  /** Domain of the TinyURL (required) */
  domain: string;
  /** Alias of the TinyURL (required) */
  alias: string;
  /** New long URL (required) */
  url: string;
}

/**
 * Source TinyURL request (for archive/delete operations)
 */
export interface SourceTinyURLRequest {
  /** Domain of the TinyURL (required) */
  domain: string;
  /** Alias of the TinyURL (required) */
  alias: string;
}

/**
 * Update analytics status request
 */
export interface UpdateAnalyticsStatusRequest extends SourceTinyURLRequest {
  /** Enable/disable analytics collection (required) */
  enabled: boolean;
}

/**
 * Update analytics sharing request
 */
export interface UpdateAnalyticsSharingRequest extends SourceTinyURLRequest {
  /** Enable/disable public analytics sharing (required) */
  public: boolean;
}

/**
 * Alias data
 */
export interface AliasData {
  domain: string;
  alias: string;
  deleted: boolean;
  archived: boolean;
  tags: string[];
  analytics: Array<{
    enabled: boolean;
    public: boolean;
  }>;
  tiny_url: string;
  created_at: string;
  expires_at: string | null;
}

/**
 * URL data
 */
export interface UrlData {
  url: string;
}

/**
 * Billable data (user and team information)
 */
export interface BillableData {
  user: {
    name: string;
    email: string;
  };
  team: {
    name: string;
    slug: string;
  };
}

/**
 * Hits data
 */
export interface HitsData {
  hits: number;
}

/**
 * Combined URL and alias data
 */
export interface UrlAliasData extends AliasData, UrlData {}

/**
 * Combined URL, alias, hits, and billable data
 */
export interface UrlAliasHitsBillableData
  extends AliasData,
    UrlData,
    HitsData,
    BillableData {}

/**
 * Aliases count data
 */
export interface AliasesCountData {
  count: number;
}

/**
 * Alias response
 */
export interface AliasResponse extends BaseResponse {
  data: AliasData;
}

/**
 * Aliases count response
 */
export interface AliasesCountResponse extends BaseResponse {
  data: AliasesCountData;
}

/**
 * URL response
 */
export interface UrlResponse extends BaseResponse {
  data: UrlData;
}

/**
 * URL and alias response
 */
export interface UrlAliasResponse extends BaseResponse {
  data: UrlAliasData;
}

/**
 * URL, alias, hits, and billable response
 */
export interface UrlAliasHitsBillableResponse extends BaseResponse {
  data: UrlAliasHitsBillableData;
}

/**
 * Bulk request item operation type
 */
export type BulkOperationType = 'create' | 'update' | 'change' | 'delete' | 'archive' | 'unarchive';

/**
 * Base bulk request item
 */
export interface BaseBulkRequestItem {
  operation: BulkOperationType;
  metadata?: UserMetadata[];
}

/**
 * Create TinyURL bulk request item
 */
export interface CreateBulkRequestItem extends BaseBulkRequestItem, CreateTinyURLRequest {
  operation: 'create';
}

/**
 * Update TinyURL bulk request item
 */
export interface UpdateBulkRequestItem extends BaseBulkRequestItem, UpdateTinyURLRequest {
  operation: 'update';
}

/**
 * Change URL bulk request item
 */
export interface ChangeBulkRequestItem extends BaseBulkRequestItem, UpdateUrlRequest {
  operation: 'change';
}

/**
 * Delete TinyURL bulk request item
 */
export interface DeleteBulkRequestItem extends BaseBulkRequestItem, SourceTinyURLRequest {
  operation: 'delete';
}

/**
 * Archive TinyURL bulk request item
 */
export interface ArchiveBulkRequestItem extends BaseBulkRequestItem, SourceTinyURLRequest {
  operation: 'archive';
}

/**
 * Unarchive TinyURL bulk request item
 */
export interface UnarchiveBulkRequestItem extends BaseBulkRequestItem, SourceTinyURLRequest {
  operation: 'unarchive';
}

/**
 * Bulk request item (union of all bulk operation types)
 */
export type BulkRequestItem =
  | CreateBulkRequestItem
  | UpdateBulkRequestItem
  | ChangeBulkRequestItem
  | DeleteBulkRequestItem
  | ArchiveBulkRequestItem
  | UnarchiveBulkRequestItem;

/**
 * Bulk request
 */
export interface BulkRequest {
  /** Default domain for all items */
  domain?: string;
  /** Array of bulk operation items (required) */
  items: BulkRequestItem[];
}

/**
 * Bulk status data
 */
export interface BulkStatusData {
  id: number;
  /** 0: New, 1: Processing, 2: Processed */
  status: 0 | 1 | 2;
  created_at: string;
  updated_at: string;
  total: number;
  success: number;
  failed: number;
}

/**
 * Bulk status response
 */
export interface BulkStatusResponse extends BaseResponse {
  data: BulkStatusData;
}

/**
 * Bulk report data item
 */
export interface BulkReportData {
  operation: BulkOperationType;
  domain: string;
  alias: string;
  url: string;
  tinyurl: string;
  metadata?: UserMetadata[];
  status: 'success' | 'failed';
  expires_at?: string;
  comment: string;
}

/**
 * Bulk report response
 */
export interface BulkReportResponse extends BaseResponse {
  data: BulkReportData[];
}

/**
 * TinyURL list type
 */
export type TinyUrlListType = 'available' | 'archived';

/**
 * Analytics query parameters
 */
export interface AnalyticsQueryParams {
  /** Start datetime of analytics report (required) */
  from: string;
  /** End datetime of analytics report (defaults to current time) */
  to?: string;
  /** TinyURL alias to filter by */
  alias?: string;
  /** Tag to filter by */
  tag?: string;
}

/**
 * Timeline analytics query parameters
 */
export interface TimelineAnalyticsQueryParams extends AnalyticsQueryParams {
  /** Timeline interval */
  interval?: 'minute' | 'hour' | 'day' | 'week' | 'month';
}

/**
 * Location analytics query parameters
 */
export interface LocationAnalyticsQueryParams extends AnalyticsQueryParams {
  /** Country Alpha-2 ISO 3166-1 code (default: 'world') */
  region: string;
}

/**
 * TinyURL list query parameters
 */
export interface TinyUrlListQueryParams {
  /** Filter TinyURLs created after this datetime */
  from?: string;
  /** Filter TinyURLs created before this datetime */
  to?: string;
  /** Search by alias or tag (format: "alias:value" or "tag:value") */
  search?: string;
}
