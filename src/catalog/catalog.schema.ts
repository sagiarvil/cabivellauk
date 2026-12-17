import { z } from 'zod';

export const MediaItemSchema = z.object({
  srcAvif: z.string().startsWith('/assets/'),
  srcWebp: z.string().startsWith('/assets/'),
  srcFallbackJpg: z.string().startsWith('/assets/'),
  width: z.number().int().min(800),
  height: z.number().int().min(600),
  alt: z.string().min(25).max(140),
  provenance: z.enum([
    'VERIFIED_UK_INSTALLATION',
    'IZMIR_WORKSHOP_DRY_FIT',
    'DIMENSIONED_CAD_DRAWING',
    'ARCHITECTURAL_SPEC_RENDER'
  ]),
});

export const CatalogProductSchema = z.object({
  id: z.string().min(3),
  sku: z.string().regex(/^[A-Z]{2,4}-\d{2,3}$/),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  canonicalPath: z.string().regex(/^\/[a-z0-9-/]+\/$/),
  family: z.enum([
    'coffee-corners',
    'kitchens',
    'bathrooms',
    'fitted-storage',
    'pantry-larder',
    'kitchen-doors'
  ]),
  familyLabel: z.string(),
  groupId: z.string(),
  groupName: z.string(),
  name: z.string().min(15).max(75),
  seoTitle: z.string().min(35).max(62),
  metaDescription: z.string().min(120).max(158),
  h1: z.string().min(15).max(80),

  // Primary engineering unit: Millimetres (UK Joinery standard)
  exteriorMm: z.object({
    width: z.number().int().positive(),
    depth: z.number().int().positive(),
    height: z.number().int().positive(),
  }),

  // Mandatory net internal appliance clearance for coffee corners & appliance bays
  netApplianceClearanceMm: z.object({
    width: z.number().int().positive(),
    depth: z.number().int().positive(),
    height: z.number().int().positive(),
    deckHeightFromFloor: z.number().int().positive(),
  }).optional(),

  engineering: z.object({
    carcassSubstrate: z.string().min(10),
    fasciaFinish: z.string().min(10),
    hardwareSpec: z.string().min(10),
    glazingSpec: z.string().optional(),
    ukElectricalProvision: z.string().min(10),
    wallAndFloorRequirement: z.string().min(15),
    doorSwingClearanceMm: z.number().int().nonnegative(),
    skirtingScribeMm: z.object({
      height: z.number().int().nonnegative(),
      depth: z.number().int().nonnegative(),
    }),
  }),

  commercial: z.object({
    deliveryRegions: z.array(z.string()).min(1),
    stockOrigin: z.enum([
      'Express Crated Stock · Izmir Facility',
      'Made-to-Measure · Izmir 5-Axis CNC Joinery Facility'
    ]),
    leadTimeWeeks: z.object({
      min: z.number().int().min(1),
      max: z.number().int().max(16),
    }),
    installationScope: z.enum([
      'Supply-Only · Pre-Assembled Rigid Modules (DDP UK Kerbside)',
      'Supply-Only · Precision Flat-Pack Crate (DDP UK Kerbside)'
    ]),
    pricing: z.discriminatedUnion('mode', [
      z.object({
        mode: z.literal('PUBLISHED_GBP_BAND'),
        currency: z.literal('GBP'),
        lowGbp: z.number().positive(),
        highGbp: z.number().positive(),
        vatIncluded: z.boolean(),
        validUntilIso: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      }),
      z.object({
        mode: z.literal('DRAWING_DEPENDENT_QUOTE'),
        currency: z.literal('GBP'),
      }),
    ]),
    includedInPackage: z.array(z.string().min(5)).min(3),
    excludedFromPackage: z.array(z.string().min(5)).min(2),
  }),

  uniqueEditorialCopy: z.string().min(350),
  faqs: z.array(z.object({
    question: z.string().min(20),
    answer: z.string().min(60),
  })).min(2),

  media: z.array(MediaItemSchema).min(1),
  relatedCaseStudySlugs: z.array(z.string()).default([]),
  lastVerifiedDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
}).superRefine((val, ctx) => {
  if (val.family === 'coffee-corners' && !val.netApplianceClearanceMm) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: `${val.sku}: netApplianceClearanceMm is required for coffee-corners models.`,
      path: ['netApplianceClearanceMm'],
    });
  }
  if (
    val.commercial.pricing.mode === 'PUBLISHED_GBP_BAND' &&
    val.commercial.pricing.highGbp < val.commercial.pricing.lowGbp
  ) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: `${val.sku}: highGbp cannot be less than lowGbp.`,
      path: ['commercial', 'pricing'],
    });
  }
});

export type CatalogProduct = z.infer<typeof CatalogProductSchema>;
