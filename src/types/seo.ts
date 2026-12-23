export interface PageMetadataInput {
  readonly title: string;
  readonly description?: string;
  readonly path: string;
  readonly noIndex?: boolean;
}

/**
 * Placeholder type for future approved JSON-LD structured data payloads.
 * Do not populate with unverified business or medical information.
 */
export interface JsonLdSchema {
  readonly "@context": "https://schema.org";
  readonly "@type": string;
  readonly [key: string]: unknown;
}
