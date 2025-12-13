/**
 * Validates if a URL is in valid format
 * @param url - URL to validate
 * @returns true if valid, false otherwise
 */
export function isValidUrl(url: string): boolean {
  if (!url || typeof url !== 'string') {
    return false;
  }

  try {
    const urlObj = new URL(url);
    return urlObj.protocol === 'http:' || urlObj.protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * Validates if an alias meets TinyURL requirements
 * @param alias - Alias to validate
 * @param minLength - Minimum length (default: 5)
 * @param maxLength - Maximum length (default: 30)
 * @returns true if valid, false otherwise
 */
export function isValidAlias(alias: string, minLength = 5, maxLength = 30): boolean {
  if (!alias || typeof alias !== 'string') {
    return false;
  }

  if (alias.length < minLength || alias.length > maxLength) {
    return false;
  }

  // Only alphanumeric, hyphens, and underscores
  const aliasRegex = /^[a-zA-Z0-9_-]+$/;
  return aliasRegex.test(alias);
}

/**
 * Validates tag format and length
 * @param tag - Tag to validate
 * @returns true if valid, false otherwise
 */
export function isValidTag(tag: string): boolean {
  if (!tag || typeof tag !== 'string') {
    return false;
  }

  return tag.length > 0 && tag.length <= 45;
}

/**
 * Validates description format and length
 * @param description - Description to validate
 * @returns true if valid, false otherwise
 */
export function isValidDescription(description: string): boolean {
  if (!description || typeof description !== 'string') {
    return false;
  }

  return description.length >= 3 && description.length <= 1000;
}

/**
 * Validates if a date string is in valid ISO8601 format
 * @param dateString - Date string to validate
 * @returns true if valid, false otherwise
 */
export function isValidISODate(dateString: string): boolean {
  if (!dateString || typeof dateString !== 'string') {
    return false;
  }

  const date = new Date(dateString);
  return !isNaN(date.getTime());
}

/**
 * Formats a Date object to ISO8601 string for TinyURL API
 * @param date - Date to format
 * @returns Formatted date string
 */
export function formatDateForApi(date: Date): string {
  return date.toISOString();
}

/**
 * Validates domain format
 * @param domain - Domain to validate
 * @returns true if valid, false otherwise
 */
export function isValidDomain(domain: string): boolean {
  if (!domain || typeof domain !== 'string') {
    return false;
  }

  // Basic domain validation - each label must start and end with alphanumeric
  // Labels can contain hyphens in the middle but not at start or end
  const domainRegex = /^([a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}$/;
  return domainRegex.test(domain);
}

/**
 * Validates analytics region code (ISO 3166-1 alpha-2)
 * @param region - Region code to validate
 * @returns true if valid, false otherwise
 */
export function isValidRegionCode(region: string): boolean {
  if (!region || typeof region !== 'string') {
    return false;
  }

  // 'world' is a special case, or 2-letter ISO country code
  return region === 'world' || /^[A-Z]{2}$/i.test(region);
}

/**
 * Sanitizes search query for TinyURL list endpoints
 * @param search - Search string
 * @returns Sanitized search string or undefined
 */
export function sanitizeSearchQuery(search: string | undefined): string | undefined {
  if (!search) {
    return undefined;
  }

  // Validate format: "alias:value" or "tag:value"
  const searchRegex = /^(alias|tag):.+$/;
  if (!searchRegex.test(search)) {
    throw new Error('Search query must be in format "alias:value" or "tag:value"');
  }

  return search;
}

/**
 * Validates analytics interval
 * @param interval - Interval to validate
 * @returns true if valid, false otherwise
 */
export function isValidInterval(interval: string): boolean {
  const validIntervals = ['minute', 'hour', 'day', 'week', 'month'];
  return validIntervals.includes(interval);
}
