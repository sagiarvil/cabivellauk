import crypto from 'node:crypto';

const UK_POSTCODE_REGEX =
  /^([A-Z]{1,2}[0-9][A-Z0-9]?)\s*([0-9][ABD-HJLNP-UW-Z]{2})$/i;

export interface QuoteSubmissionResult {
  ok: boolean;
  leadId?: string;
  deduplicated?: boolean;
  analyticsSafeEvent?: {
    event: 'uk_qualified_quote_created';
    lead_id: string;
    sku: string;
    family: string;
    uk_outward_code: string;
  };
  preservedFormValues?: Record<string, string>;
  fallbackContactMessage?: string;
}

const processedLeadCache = new Set<string>();

export async function handleUkQuotationPost(formData: FormData): Promise<Response> {
  const sku = String(formData.get('sku') ?? '').trim().toUpperCase();
  const family = String(formData.get('family') ?? 'coffee-corners').trim();
  const rawPostcode = String(formData.get('uk_postcode') ?? '').trim().toUpperCase();
  const wallWidthMm = String(formData.get('wall_width_mm') ?? '').trim();
  const clientName = String(formData.get('client_name') ?? '').trim();
  const contactChannel = String(formData.get('contact_channel') ?? '').trim();
  const projectNotes = String(formData.get('project_notes') ?? '').trim();

  const match = rawPostcode.match(UK_POSTCODE_REGEX);
  if (!sku || !match || !clientName || !contactChannel) {
    const body: QuoteSubmissionResult = {
      ok: false,
      preservedFormValues: { sku, uk_postcode: rawPostcode, wall_width_mm: wallWidthMm, project_notes: projectNotes },
      fallbackContactMessage:
        'Please enter a valid UK postcode (e.g. SW19 5DX). If the issue persists, message our UK desk directly on WhatsApp +44 7898 262110 or email enquiries@cabivella.co.uk.',
    };
    return new Response(JSON.stringify(body), {
      status: 422,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  }

  const outwardCode = match[1];
  const inwardCode = match[2];
  const normalizedPostcode = `${outwardCode} ${inwardCode}`;

  const dayBucket = new Date().toISOString().slice(0, 10);
  const idempotencyHash = crypto
    .createHash('sha256')
    .update(`${sku}|${normalizedPostcode}|${contactChannel.toLowerCase()}|${dayBucket}`)
    .digest('hex')
    .slice(0, 16);

  const leadId = `CAB-UK-${idempotencyHash.toUpperCase()}`;
  const isDuplicateRetry = processedLeadCache.has(leadId);
  processedLeadCache.add(leadId);

  const result: QuoteSubmissionResult = {
    ok: true,
    leadId,
    deduplicated: isDuplicateRetry,
    analyticsSafeEvent: {
      event: 'uk_qualified_quote_created',
      lead_id: leadId,
      sku,
      family,
      uk_outward_code: outwardCode,
    },
  };

  return new Response(JSON.stringify(result), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}
