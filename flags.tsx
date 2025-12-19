import { flag } from 'flags/next';

export const showPromoBanner = flag<boolean>({
    key: 'promo-banner',
    decide: () => true,
});

export const showFeaturedSection = flag<boolean>({
    key: 'featured-section',
    decide: () => false,
});

// a group of feature flags to be precomputed
export const marketingFlags = [showPromoBanner, showFeaturedSection] as const;

