/**
 * Unified 3-Tier Monetization Configuration for DropCodex.
 *
 * All partner URLs and manual ad slot IDs default to empty strings so zero fake links or empty ad
 * containers ever render before traffic tiers are reached. Fill a slot ID to activate cleanly.
 */
export type AffiliateOffer = {
  partnerName: string;
  label: string;
  badge: string;
  url: string;
};

export const monetizationConfig = {
  /** Tier 1: Display Ad Networks */
  ads: {
    adsense: {
      enabled: false,
      publisherClient: 'ca-pub-2671209221089689',
    },
    /** Single restrained peripheral ad slot below tool FAQ; empty string = zero DOM rendered */
    toolBottomSlotId: '',
    journeyGrowSiteId: '',
    nitropaySiteId: '',
  },

  /** Tier 2: Gaming CPS Affiliates */
  cpsDefaults: {
    eldoradoBaseUrl: '',
    lootbarBaseUrl: '',
    fanaticalBaseUrl: '',
    humbleBaseUrl: '',
  },

  /** Tier 3: Pro Unlock via Creem */
  proPass: {
    enabled: false,
    priceLabel: '$4.99 One-Time',
    creemCheckoutUrl: '',
    perks: [
      'Unlimited interactive map completion pins across all games',
      '1-Click local Steam save (.json / .sav) missing-collectible scanner',
      'CSV / Optimal crafting route export & ad-free workspace',
    ],
  },

  disclosure:
    'DropCodex tools are free to use. Purchases made through marked partner links on supported live-service top-up calculators may earn a referral commission at no extra cost to you.',
};
