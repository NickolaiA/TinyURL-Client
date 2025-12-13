import {
  isValidUrl,
  isValidAlias,
  isValidTag,
  isValidDescription,
  isValidISODate,
  formatDateForApi,
  isValidDomain,
  isValidRegionCode,
  sanitizeSearchQuery,
  isValidInterval,
} from '../validators';

describe('validators', () => {
  describe('isValidUrl', () => {
    it('should accept valid HTTP URLs', () => {
      expect(isValidUrl('http://example.com')).toBe(true);
      expect(isValidUrl('https://example.com')).toBe(true);
      expect(isValidUrl('https://sub.example.com/path')).toBe(true);
    });

    it('should reject invalid URLs', () => {
      expect(isValidUrl('')).toBe(false);
      expect(isValidUrl('not-a-url')).toBe(false);
      expect(isValidUrl('ftp://example.com')).toBe(false);
      expect(isValidUrl('javascript:alert(1)')).toBe(false);
    });

    it('should handle null and undefined', () => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-argument
      expect(isValidUrl(null as any)).toBe(false);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-argument
      expect(isValidUrl(undefined as any)).toBe(false);
    });
  });

  describe('isValidAlias', () => {
    it('should accept valid aliases', () => {
      expect(isValidAlias('myalias')).toBe(true);
      expect(isValidAlias('my-alias')).toBe(true);
      expect(isValidAlias('my_alias')).toBe(true);
      expect(isValidAlias('alias123')).toBe(true);
    });

    it('should reject aliases that are too short or too long', () => {
      expect(isValidAlias('abc')).toBe(false); // too short
      expect(isValidAlias('a'.repeat(31))).toBe(false); // too long
    });

    it('should reject aliases with invalid characters', () => {
      expect(isValidAlias('my alias')).toBe(false); // space
      expect(isValidAlias('my@alias')).toBe(false); // special char
      expect(isValidAlias('my.alias')).toBe(false); // dot
    });

    it('should respect custom min/max length', () => {
      expect(isValidAlias('a', 1, 10)).toBe(true);
      expect(isValidAlias('a', 2, 10)).toBe(false);
    });
  });

  describe('isValidTag', () => {
    it('should accept valid tags', () => {
      expect(isValidTag('tag')).toBe(true);
      expect(isValidTag('my-tag')).toBe(true);
      expect(isValidTag('a'.repeat(45))).toBe(true);
    });

    it('should reject empty or too long tags', () => {
      expect(isValidTag('')).toBe(false);
      expect(isValidTag('a'.repeat(46))).toBe(false);
    });
  });

  describe('isValidDescription', () => {
    it('should accept valid descriptions', () => {
      expect(isValidDescription('abc')).toBe(true);
      expect(isValidDescription('A longer description')).toBe(true);
      expect(isValidDescription('a'.repeat(1000))).toBe(true);
    });

    it('should reject too short or too long descriptions', () => {
      expect(isValidDescription('ab')).toBe(false);
      expect(isValidDescription('a'.repeat(1001))).toBe(false);
    });
  });

  describe('isValidISODate', () => {
    it('should accept valid ISO dates', () => {
      expect(isValidISODate('2024-01-01')).toBe(true);
      expect(isValidISODate('2024-01-01T12:00:00Z')).toBe(true);
      expect(isValidISODate(new Date().toISOString())).toBe(true);
    });

    it('should reject invalid dates', () => {
      expect(isValidISODate('not-a-date')).toBe(false);
      expect(isValidISODate('2024-13-01')).toBe(false);
      expect(isValidISODate('')).toBe(false);
    });
  });

  describe('formatDateForApi', () => {
    it('should format date as ISO string', () => {
      const date = new Date('2024-01-01T12:00:00Z');
      const formatted = formatDateForApi(date);
      expect(formatted).toBe('2024-01-01T12:00:00.000Z');
    });
  });

  describe('isValidDomain', () => {
    it('should accept valid domains', () => {
      expect(isValidDomain('example.com')).toBe(true);
      expect(isValidDomain('sub.example.com')).toBe(true);
      expect(isValidDomain('my-domain.co.uk')).toBe(true);
    });

    it('should reject invalid domains', () => {
      expect(isValidDomain('example')).toBe(false);
      expect(isValidDomain('-example.com')).toBe(false);
      expect(isValidDomain('example-.com')).toBe(false);
      expect(isValidDomain('')).toBe(false);
    });
  });

  describe('isValidRegionCode', () => {
    it('should accept valid region codes', () => {
      expect(isValidRegionCode('world')).toBe(true);
      expect(isValidRegionCode('US')).toBe(true);
      expect(isValidRegionCode('GB')).toBe(true);
      expect(isValidRegionCode('us')).toBe(true); // case insensitive
    });

    it('should reject invalid region codes', () => {
      expect(isValidRegionCode('USA')).toBe(false);
      expect(isValidRegionCode('U')).toBe(false);
      expect(isValidRegionCode('')).toBe(false);
    });
  });

  describe('sanitizeSearchQuery', () => {
    it('should accept valid search queries', () => {
      expect(sanitizeSearchQuery('alias:myalias')).toBe('alias:myalias');
      expect(sanitizeSearchQuery('tag:mytag')).toBe('tag:mytag');
    });

    it('should return undefined for empty input', () => {
      expect(sanitizeSearchQuery(undefined)).toBeUndefined();
      expect(sanitizeSearchQuery('')).toBeUndefined();
    });

    it('should throw for invalid format', () => {
      expect(() => sanitizeSearchQuery('invalid')).toThrow();
      expect(() => sanitizeSearchQuery('other:value')).toThrow();
    });
  });

  describe('isValidInterval', () => {
    it('should accept valid intervals', () => {
      expect(isValidInterval('minute')).toBe(true);
      expect(isValidInterval('hour')).toBe(true);
      expect(isValidInterval('day')).toBe(true);
      expect(isValidInterval('week')).toBe(true);
      expect(isValidInterval('month')).toBe(true);
    });

    it('should reject invalid intervals', () => {
      expect(isValidInterval('year')).toBe(false);
      expect(isValidInterval('second')).toBe(false);
      expect(isValidInterval('')).toBe(false);
    });
  });
});
