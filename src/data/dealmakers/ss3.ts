// src/data/dealmakers/ss3.ts
// Content model for DealMakers' Club — F-Matching Season 3 (/dealmakers/ss3/).
// Everything the page renders is data-driven so logos/profiles/copy can be
// swapped without touching component code. `confirmed: false` entries render
// as neutral placeholders ("Your logo", "Confirming...") — never fake proof.

export const seasonMeta = {
  slug: 'ss3',
  seasonNumber: 3,
  name: 'F-Matching Season 3',
  status: 'active' as const,
  title: 'Join Verified Web3 & Fintech Deal Flow | DealMakers’ Club',
  description:
    'Curated, moderated intros between verified Web3/fintech Founders, Investors & Exchanges. Real deal flow, no cold outreach. Apply to join Season 3 now.',
  canonical: 'https://fintech24h.com/dealmakers/ss3/',
  keywords: 'Fintech24h DealMakers Club, F-Matching, Web3 deal flow network, fintech investor introductions, Web3 investor network Vietnam, Southeast Asia deal flow, DealMakers Club Season 3',
  ogImage: 'https://fintech24h.com/dealmakers/og-ss3.png',
};

// ─── Hero partners ────────────────────────────────────────────────────────
// Capital Partner logo is intentionally unset (to be added later).
// tier hierarchy: capital (largest, center) > exchange/infrastructure/growth.

export interface HeroPartner {
  category: 'capital' | 'exchange' | 'infrastructure' | 'growth';
  label: string;
  name: string | null; // null = "not yet confirmed" placeholder
  logoUrl: string | null;
  websiteUrl?: string;
  confirmed: boolean;
}

export const heroPartners: HeroPartner[] = [
  { category: 'capital', label: 'Capital Partner', name: null, logoUrl: null, confirmed: false },
  { category: 'exchange', label: 'Solution Partner', name: 'Web3Job', logoUrl: '/dealmakers/partners/web3job.svg', websiteUrl: 'https://web3job.work/', confirmed: true },
  { category: 'infrastructure', label: 'Infrastructure Partner', name: null, logoUrl: null, confirmed: false },
  { category: 'growth', label: 'Growth Partner', name: null, logoUrl: null, confirmed: false },
];

// ─── Featured DealMakers ──────────────────────────────────────────────────
// Illustrative / placeholder company profiles — clearly labeled "Sample
// profile" in the UI until real Season 3 DealMakers are onboarded.

export interface DealMakerProfile {
  slug: string;
  name: string;
  role: string;
  company: string;
  companyInitials: string;
  market: string;
  offerTags: string[];
  needTags: string[];
  about: string;
  weOffer: string;
  weAreLookingFor: string;
  videoUrl?: string;
  posterGradient: string; // tailwind gradient classes for the placeholder poster
  featured: boolean;
  illustrative: boolean; // true = fictional placeholder profile, not a real applicant
}

export const featuredDealMakers: DealMakerProfile[] = [
  {
    slug: 'nexa-protocol',
    name: 'Daniel Whitfield',
    role: 'Founder',
    company: 'NEXA Protocol',
    companyInitials: 'NX',
    market: 'RWA · Seed · Vietnam / Singapore',
    offerTags: ['RWA infrastructure', 'MVP tokenization'],
    needTags: ['Seed capital $500K–$1M'],
    about:
      'RWA tokenization infrastructure focused on enterprise onboarding across Vietnam and Singapore.',
    weOffer: 'MVP tokenization, RWA partner network, and pilot programs for enterprises.',
    weAreLookingFor: 'Seed capital $500K–$1M; investors with fintech / compliance experience.',
    posterGradient: 'from-[#241e17] to-[#12241c]',
    featured: true,
    illustrative: true,
  },
  {
    slug: 'horizon-ventures',
    name: 'Sofia Marín',
    role: 'Partner',
    company: 'Horizon Ventures',
    companyInitials: 'HV',
    market: 'Investment · Pre-seed · Vietnam / Singapore',
    offerTags: ['Ticket $100K–$300K'],
    needTags: ['AI & RWA deal flow'],
    about:
      'Early-stage fund prioritizing strong technical teams with regionally scalable problems.',
    weOffer: 'Ticket size $100K–$300K, fundraising strategy support, and follow-on network access.',
    weAreLookingFor: 'Pre-seed deals in AI, stablecoins, compliance, or consumer Web3.',
    posterGradient: 'from-[#2b2013] to-[#11291f]',
    featured: true,
    illustrative: true,
  },
  {
    slug: 'arcwave-exchange',
    name: 'Marcus Reyes',
    role: 'Growth Lead',
    company: 'ArcWave Exchange',
    companyInitials: 'AW',
    market: 'Exchange · Listing · Global',
    offerTags: ['Listing support'],
    needTags: ['Quality projects'],
    about:
      'Quality-first exchange supporting projects preparing for listing and liquidity expansion.',
    weOffer: 'Listing advisory, user acquisition support, and launch campaigns.',
    weAreLookingFor: 'Projects with a live product, active community, and clear token economics.',
    posterGradient: 'from-[#231a12] to-[#152317]',
    featured: true,
    illustrative: true,
  },
  {
    slug: 'vertex-labs',
    name: 'Elena Novak',
    role: 'BD Director',
    company: 'Vertex Labs',
    companyInitials: 'VX',
    market: 'Infrastructure · Developer tools · Vietnam',
    offerTags: ['Infra credits', 'Technical support'],
    needTags: ['Distribution partner'],
    about:
      'Blockchain infrastructure provider offering node, RPC, and developer tooling solutions.',
    weOffer: 'Infra credits, technical support, and co-marketing for builder teams.',
    weAreLookingFor: 'Distribution partners and ecosystem community reach in Vietnam.',
    posterGradient: 'from-[#1f2416] to-[#0f2018]',
    featured: true,
    illustrative: true,
  },
];

// ─── Last Season partners (up to 8 logo slots) ────────────────────────────
// Only the entries confirmed by the project owner carry a real name; the
// rest are neutral "Your logo" placeholders until confirmed.

export interface PartnerLogo {
  name: string | null;
  logoUrl: string | null;
  websiteUrl?: string;
  confirmed: boolean;
}

export const lastSeasonPartners: PartnerLogo[] = [
  { name: 'Giakaa Capital', logoUrl: 'https://fintech24h.com/wp-content/uploads/2026/10/Giakaa-Capital-Dealmakers-Club-partner.png', websiteUrl: 'https://www.giakaacapital.com/', confirmed: true },
  { name: 'Jet Capital', logoUrl: 'https://fintech24h.com/wp-content/uploads/2026/10/Jet-capital-partner-dealmakers-club.png', websiteUrl: 'https://jets.capital/', confirmed: true },
  { name: 'Victus Global', logoUrl: 'https://fintech24h.com/wp-content/uploads/2026/10/VICTUS-GLOBAL-partner-dealmakers-club.png', websiteUrl: 'https://victusglobal.com/', confirmed: true },
  { name: 'X Founders', logoUrl: 'https://fintech24h.com/wp-content/uploads/2026/10/x-founders-Capital-partner-dealmakers-club.png', websiteUrl: 'https://x-founders.com/', confirmed: true },
  { name: 'DTE Ventures', logoUrl: 'https://fintech24h.com/wp-content/uploads/2026/10/DTE-ventures-partner-dealmakers-1.png', websiteUrl: 'https://dte.ventures/', confirmed: true },
  { name: null, logoUrl: null, confirmed: false },
  { name: null, logoUrl: null, confirmed: false },
  { name: null, logoUrl: null, confirmed: false },
];

// ─── Media Partners (free, editorial support in exchange for logo placement) ─

export const mediaPartners: PartnerLogo[] = [
  { name: 'CMO Intern', logoUrl: 'https://fintech24h.com/wp-content/uploads/2026/09/CMO-Intern-F-matching-club-ss3-1.png', websiteUrl: 'https://cmointern.com', confirmed: true },
  { name: 'Coinstori', logoUrl: 'https://fintech24h.com/wp-content/uploads/2026/09/Coinstori-F-matching-club-ss3-1.png', websiteUrl: 'https://coinstori.com', confirmed: true },
  { name: 'BD Ventures', logoUrl: 'https://fintech24h.com/wp-content/uploads/2026/09/BD-Venture.png', websiteUrl: 'https://www.bdventures.vn/', confirmed: true },
  { name: 'Unity Hub', logoUrl: 'https://fintech24h.com/wp-content/uploads/2026/09/Unity-Hub.png', websiteUrl: 'https://unityhub-inc.ai/', confirmed: true },
  { name: 'BD GemX', logoUrl: 'https://fintech24h.com/wp-content/uploads/2026/09/BD-GemX-dealmakers-fintech24h.png', websiteUrl: 'https://x.com/bd_gemx', confirmed: true },
  { name: 'Captain Capital', logoUrl: 'https://fintech24h.com/wp-content/uploads/2026/09/Captain-Capital-logo-is-horizontal-and-cut-out-ver-2.png', websiteUrl: 'https://x.com/CapCapital68', confirmed: true },
  { name: 'Atok', logoUrl: 'https://fintech24h.com/wp-content/uploads/2026/09/Atok-dealmakers-club-ss3.png', websiteUrl: 'https://atok.ai/', confirmed: true },
  { name: 'Cointelegraph', logoUrl: '/dealmakers/partners/cointelegraph.png', websiteUrl: 'https://cointelegraph.com', confirmed: true },
  { name: 'BeInCrypto', logoUrl: '/dealmakers/partners/beincrypto.png', websiteUrl: 'https://beincrypto.com', confirmed: true },
  { name: 'CoinGape', logoUrl: '/dealmakers/partners/coingape.png', websiteUrl: 'https://coingape.com', confirmed: true },
  { name: 'Mpost', logoUrl: '/dealmakers/partners/mpost.png', websiteUrl: 'https://mpost.io', confirmed: true },
  { name: 'The Crypto Hype', logoUrl: 'https://fintech24h.com/wp-content/uploads/2026/10/Coloured-without-background.png', websiteUrl: 'https://thecryptohype.com/', confirmed: true },
  { name: 'Vooc Zone', logoUrl: 'https://fintech24h.com/wp-content/uploads/2026/10/Vooc-Zone.png', websiteUrl: 'https://www.vooczone.com/', confirmed: true },
  { name: 'The Cryptonomist', logoUrl: 'https://fintech24h.com/wp-content/uploads/2026/10/CRYPTONOMIST-LORO-WHITE.png', websiteUrl: 'https://cryptonomist.ch/', confirmed: true },
  { name: 'DGroup Capital', logoUrl: 'https://fintech24h.com/wp-content/uploads/2026/10/image_2026-10-26_08-41-23.png', websiteUrl: 'https://dgroup.capital/', confirmed: true },
  { name: 'NewsPatrolling', logoUrl: 'https://fintech24h.com/wp-content/uploads/2026/10/newspatrolling.jpg', websiteUrl: 'https://newspatrolling.com/', confirmed: true },
  { name: 'TheHolyCoins', logoUrl: 'https://fintech24h.com/wp-content/uploads/2026/10/theholycoins-white-font-transparent-bg.png', websiteUrl: 'https://theholycoins.com/', confirmed: true },
  { name: 'CryptosNewss', logoUrl: '/dealmakers/partners/cryptosnewss-2026.png', websiteUrl: 'https://cryptosnewss.com/', confirmed: true },
  { name: 'BlockmanPR', logoUrl: '/dealmakers/partners/blockmanpr.png', websiteUrl: 'https://blockman.pro/', confirmed: true },
  { name: 'Coinstelegram', logoUrl: '/dealmakers/partners/coinstelegram.png', websiteUrl: 'https://coinstelegram.com/', confirmed: true },
  { name: 'CoinGabbar', logoUrl: '/dealmakers/partners/coingabbar.png', websiteUrl: 'https://www.coingabbar.com/', confirmed: true },
  { name: 'ICT2GO', logoUrl: '/dealmakers/partners/ict2go.png', websiteUrl: 'https://ict2go.ru/', confirmed: true },
  { name: 'Cryptoken Media', logoUrl: '/dealmakers/partners/cryptoken-media.png', websiteUrl: 'https://cryptoken.media/', confirmed: true },
  { name: 'Glov', logoUrl: '/dealmakers/partners/glov.png', websiteUrl: 'https://theglove.ru/', confirmed: true },
  { name: 'Edarabia', logoUrl: '/dealmakers/partners/edarabia.jpg', websiteUrl: 'https://www.edarabia.com/', confirmed: true },
  { name: 'entARABI', logoUrl: '/dealmakers/partners/entarabi.png', websiteUrl: 'https://entarabi.com/', confirmed: true },
  { name: 'Expand', logoUrl: '/dealmakers/partners/expand.png', websiteUrl: 'https://toexpand.com/', confirmed: true },
  { name: 'CoinPedia', logoUrl: '/dealmakers/partners/coinpedia.png', websiteUrl: 'https://coinpedia.org/', confirmed: true },
  { name: 'CoinCarp', logoUrl: '/dealmakers/partners/coincarp.png', websiteUrl: 'https://www.coincarp.com/', confirmed: true },
  { name: 'Crow Investing', logoUrl: '/dealmakers/partners/crowinvesting.png', websiteUrl: 'https://crowinvesting.com/', confirmed: true },
  { name: 'CryptoInsite', logoUrl: '/dealmakers/partners/cryptoinsite.png', websiteUrl: 'https://crypto-insite.com/en/', confirmed: true },
];

// ─── KOL Partners (free, editorial exchange like Media Partners) ─────────────
// Individual creators, all shown as equals (no lead tier). List confirmed
// KOLs only: the component pads the grid with "Your spot" cards itself.
// Avatars live in public/dealmakers/kol/ (square, 400×400). Follower counts
// are intentionally not modelled: only add them later if verified and dated.

export type KolPlatform = 'x' | 'telegram' | 'youtube' | 'tiktok' | 'linkedin' | 'facebook' | 'instagram';

export interface KolPartner {
  name: string;
  handle: string; // shown as @handle
  avatarUrl: string | null;
  platforms: { type: KolPlatform; url: string }[];
  topics: string[]; // 1–3 short tags, e.g. 'DeFi', 'VC / Fundraising'
  markets: string[]; // e.g. 'Vietnam', 'SEA', 'MENA'
}

export const kolPartners: KolPartner[] = [
  {
    name: 'Thien Thien',
    handle: 'Thienthien1305',
    avatarUrl: '/dealmakers/kol/thienthien1305.jpg',
    platforms: [{ type: 'x', url: 'https://x.com/Thienthien1305' }],
    topics: ['BTC & ETH', 'Airdrops'],
    markets: ['Vietnam'],
  },
  {
    name: 'Danjo Capital Master',
    handle: 'DanjoCapitalMaster',
    avatarUrl: '/dealmakers/kol/danjocapitalmaster.jpg',
    platforms: [
      { type: 'youtube', url: 'https://www.youtube.com/c/DanjoCapitalMaster' },
      { type: 'telegram', url: 'https://t.me/danjocapitalmaster' },
      { type: 'x', url: 'https://twitter.com/Capitaldanjo' },
      { type: 'tiktok', url: 'https://www.tiktok.com/@danjocapital' },
    ],
    topics: ['NFT & GameFi', 'Crypto projects'],
    markets: ['Global'],
  },
  {
    name: 'Rosie Do',
    handle: 'RosieAIGrowth',
    avatarUrl: '/dealmakers/kol/rosieaigrowth.jpg',
    platforms: [{ type: 'x', url: 'https://x.com/RosieAIGrowth' }],
    topics: ['AI & Blockchain', 'BD & Growth'],
    markets: ['Vietnam'],
  },
  {
    name: 'Tsunami House',
    handle: 'TsunamiHouse',
    avatarUrl: '/dealmakers/kol/tsunamihouse.jpg',
    platforms: [{ type: 'x', url: 'https://x.com/TsunamiHouse' }],
    topics: ['Crypto community', 'Social promotion'],
    markets: ['Global'],
  },
  {
    name: 'Erik Hodler',
    handle: 'ErikHodler',
    avatarUrl: '/dealmakers/kol/erikhodler.jpg',
    platforms: [
      { type: 'x', url: 'https://x.com/ErikHodler' },
      { type: 'telegram', url: 'https://t.me/ErikHodler' },
    ],
    topics: ['Crypto news', 'KOL network'],
    markets: ['Global'],
  },
  {
    name: 'BlockLens Daily',
    handle: 'BlockLensDaily',
    avatarUrl: '/dealmakers/kol/blocklensdaily.jpg',
    platforms: [{ type: 'x', url: 'https://x.com/BlockLensDaily' }],
    topics: ['Crypto & Web3 news', 'Project explainers'],
    markets: ['Global'],
  },
];

// Condensed list for the landing KOL section; full detail lives in
// kolPartnerTrack below (partner-benefits page, #kol).
export const kolPartnerBenefits: string[] = [
  'Profile on the website',
  'Shared across social media announcements',
  'Access to founders & business leaders',
  'Introductions to Season 3 projects',
];

export interface KolPartnerTrack {
  id: 'kol';
  icon: string;
  title: string;
  description: string;
  fullBenefits: string[];
  commitmentsLabel: string;
  commitments: string[]; // what the KOL gives back (unpaid exchange)
  interest: string;
}

export const kolPartnerTrack: KolPartnerTrack = {
  id: 'kol',
  icon: 'KOL',
  title: 'KOL Partner',
  description: 'For independent Web3 and fintech KOLs, creators, and community voices. A free editorial exchange: you share Season 3 with your audience, we put you in front of the people who make deals.',
  fullBenefits: [
    'Featured KOL profile on the DealMakers’ Club website',
    'Official KOL Partner positioning for Season 3',
    'Access to founders, investors, and business leaders in the network',
    'Introductions to Season 3 projects seeking KOL collaboration',
    'Partner announcement across DealMakers’ Club channels',
    'Shared across social media announcements',
    'Cross-promotion across the Fintech24h ecosystem',
    'Membership in the Fi24h DealMakers’ Club community',
    'Priority invitations to networking activities and community sessions',
    'Early access to Season 3 news and announcements',
    'Co-host / AMA opportunities',
  ],
  commitmentsLabel: 'What KOL Partners share',
  commitments: [
    'Posts about DealMakers’ Club and Season 3 on your social channels',
    'A partnership announcement as an official KOL Partner',
  ],
  interest: 'KOL Partner',
};

// ─── Qualified Listing Directory ──────────────────────────────────────────

export type DirectoryCategory = 'capital' | 'listing' | 'partner' | 'service';

export interface DirectoryProfile {
  slug: string;
  companyName: string;
  companyInitials: string;
  /** Square logo mark; falls back to companyInitials when absent. */
  logoUrl?: string;
  websiteUrl?: string;
  /** One-line company tagline shown on the card; falls back to `about`. */
  headline?: string;
  contactName: string;
  role: string;
  dealGoal: string;
  category: DirectoryCategory;
  tags: string[];
  sponsored: boolean;
  about: string;
  weOffer: string;
  weAreLookingFor: string;
  focusMarket: string;
  illustrative: boolean;
}

export const directoryProfiles: DirectoryProfile[] = [
  {
    slug: 'web3job',
    companyName: 'Web3Job.work',
    companyInitials: 'WJ',
    logoUrl: '/dealmakers/directory/web3job.png',
    websiteUrl: 'https://web3job.work/',
    headline: 'Web3 Jobs: Blockchain, Crypto & DeFi Careers',
    contactName: 'Phat Vo',
    role: 'Founder',
    dealGoal: 'Hiring partners & employer reach',
    category: 'partner',
    tags: ['Web3 hiring', 'Global'],
    sponsored: true,
    about: 'Global job board for blockchain, crypto and DeFi careers. Every listing is reviewed before it goes live, with company profiles, a talent directory and pay data published only when it is disclosed.',
    weOffer: 'Free first job post (live up to 60 days), featured listings, access to an opt-in talent directory, job alerts by email and Telegram, and extra reach for marketing roles through partner CMO Intern.',
    weAreLookingFor: 'Web3 teams hiring across engineering, security, marketing, community, legal and finance, plus ecosystems and communities that want to co-promote open roles.',
    focusMarket: 'Hiring · Talent · Global (English & Vietnamese)',
    illustrative: false,
  },
  {
    slug: 'coinstori',
    companyName: 'Coinstori',
    companyInitials: 'CS',
    logoUrl: '/dealmakers/directory/coinstori.png',
    websiteUrl: 'https://coinstori.com/',
    headline: 'Connect & Share Blockchain Era',
    contactName: 'Phat Vo',
    role: 'Founder & CEO',
    dealGoal: 'Media coverage & company listings',
    category: 'service',
    tags: ['Media', 'Global'],
    sponsored: false,
    about: 'Blockchain and Web3 news publication founded in 2021, covering news, knowledge, in-depth analysis, global events and a directory of vetted Web3 companies.',
    weOffer: 'Company Discover listings with Trust / Verified tags, Magazine interviews, advertising placements, sponsored rankings and event listings in Events Discover.',
    weAreLookingFor: 'Web3 projects, exchanges and funds that want editorial visibility, plus event organizers and partners for co-branded coverage.',
    focusMarket: 'Media · News · Company directory · Global',
    illustrative: false,
  },
  {
    slug: 'cmointern',
    companyName: 'CMO Intern',
    companyInitials: 'CI',
    logoUrl: '/dealmakers/directory/cmo-intern.png',
    websiteUrl: 'https://www.cmointern.com/',
    headline: 'Marketing Insights & Career Tips for Marketers',
    contactName: 'Editorial Team',
    role: 'Fintech24h ecosystem',
    dealGoal: 'Marketing content & talent partner',
    category: 'service',
    tags: ['Marketing', 'Web3'],
    sponsored: false,
    about: 'Media platform for marketing insights and career resources focused on Web3 and crypto, covering Web3 marketing, SEO, community, DAOs, funding, events and AI.',
    weOffer: 'Advertising and sponsored content, content-writing services, an affiliate program, distribution across the website, LinkedIn, Facebook, X, Telegram and Substack, and Web3 marketing talent through the Web3Job.work partnership.',
    weAreLookingFor: 'Web3 projects and agencies that want to reach marketers and growth teams, plus brands for project collabs, AMAs and hiring-trend reports.',
    focusMarket: 'Marketing · Media · Careers · Global',
    illustrative: false,
  },
  {
    slug: 'nexa',
    companyName: 'NEXA Protocol',
    companyInitials: 'NX',
    contactName: 'Daniel Whitfield',
    role: 'Founder',
    dealGoal: 'Seeking $500K–$1M',
    category: 'capital',
    tags: ['RWA', 'SEA'],
    sponsored: true,
    about: 'Real-world-asset tokenization infrastructure.',
    weOffer: 'MVP tokenization, RWA partner network.',
    weAreLookingFor: 'Seed capital $500K–$1M.',
    focusMarket: 'RWA · Seed · SEA',
    illustrative: true,
  },
  {
    slug: 'orbital',
    companyName: 'Orbital Games',
    companyInitials: 'OG',
    contactName: 'Lucas Bennett',
    role: 'Co-founder',
    dealGoal: 'Seeking listing & liquidity',
    category: 'listing',
    tags: ['GameFi', 'Global / SEA'],
    sponsored: true,
    about: 'Web3 game studio with an existing player community.',
    weOffer: 'Game IP, community, and a live-operations roadmap.',
    weAreLookingFor: 'Exchange listing, market maker, and liquidity partner.',
    focusMarket: 'GameFi · Listing · Global / SEA',
    illustrative: true,
  },
  {
    slug: 'unify',
    companyName: 'Unify Growth',
    companyInitials: 'UG',
    contactName: 'Priya Anand',
    role: 'Managing Partner',
    dealGoal: 'Community growth network',
    category: 'service',
    tags: ['Growth', 'SEA'],
    sponsored: true,
    about: 'Growth network helping Web3 companies scale community.',
    weOffer: 'KOL network, community operations, and campaign analytics.',
    weAreLookingFor: 'Protocol / exchange seeking a long-term growth partner.',
    focusMarket: 'Growth · Community · SEA',
    illustrative: true,
  },
  {
    slug: 'horizon',
    companyName: 'Horizon Ventures',
    companyInitials: 'HV',
    contactName: 'Sofia Marín',
    role: 'Partner',
    dealGoal: '$100K–$300K',
    category: 'capital',
    tags: ['Pre-seed', 'AI / Stablecoin'],
    sponsored: false,
    about: 'Early-stage venture fund.',
    weOffer: 'Ticket $100K–$300K, fundraising strategy.',
    weAreLookingFor: 'Pre-seed deals in AI, stablecoins, consumer Web3.',
    focusMarket: 'Investment · Pre-seed · Vietnam / SG',
    illustrative: true,
  },
  {
    slug: 'arcwave',
    companyName: 'ArcWave Exchange',
    companyInitials: 'AW',
    contactName: 'Marcus Reyes',
    role: 'Growth Lead',
    dealGoal: 'Quality projects for listing',
    category: 'listing',
    tags: ['Listing', 'Global'],
    sponsored: false,
    about: 'Quality-first exchange.',
    weOffer: 'Listing advisory, user acquisition.',
    weAreLookingFor: 'Projects with a live product and clear token economics.',
    focusMarket: 'Exchange · Listing · Global',
    illustrative: true,
  },
  {
    slug: 'vertex',
    companyName: 'Vertex Labs',
    companyInitials: 'VX',
    contactName: 'Elena Novak',
    role: 'BD Director',
    dealGoal: 'Distribution partner',
    category: 'partner',
    tags: ['Infrastructure', 'Vietnam'],
    sponsored: false,
    about: 'Blockchain infrastructure provider.',
    weOffer: 'Infra credits, technical support.',
    weAreLookingFor: 'Distribution and ecosystem community reach in Vietnam.',
    focusMarket: 'Infrastructure · Developer tools · Vietnam',
    illustrative: true,
  },
  {
    slug: 'meridian',
    companyName: 'Meridian Fintech',
    companyInitials: 'MF',
    contactName: 'Omar Haddad',
    role: 'CEO',
    dealGoal: 'Strategic capital',
    category: 'capital',
    tags: ['Fintech', 'SEA'],
    sponsored: false,
    about: 'Cross-border payments fintech.',
    weOffer: 'Payment rails, merchant pilot programs.',
    weAreLookingFor: 'Strategic capital and go-to-market partner.',
    focusMarket: 'Fintech · Payments · SEA',
    illustrative: true,
  },
  {
    slug: 'safeguard',
    companyName: 'SafeGuard Digital',
    companyInitials: 'SG',
    contactName: 'Nina Kowalski',
    role: 'CEO',
    dealGoal: 'Enterprise security partner',
    category: 'partner',
    tags: ['Security', 'APAC'],
    sponsored: false,
    about: 'Security, audit, and compliance solutions.',
    weOffer: 'Security review, compliance roadmap.',
    weAreLookingFor: 'Enterprise, exchange, and protocol clients needing security.',
    focusMarket: 'Security · Compliance · APAC',
    illustrative: true,
  },
  {
    slug: 'blueorbit',
    companyName: 'BlueOrbit Studio',
    companyInitials: 'BO',
    contactName: 'Ethan Cole',
    role: 'Founder',
    dealGoal: 'Product & brand partner',
    category: 'service',
    tags: ['Product', 'Web3'],
    sponsored: false,
    about: 'Product studio for Web3 teams.',
    weOffer: 'Product design, brand systems.',
    weAreLookingFor: 'Founders / protocols needing a product & brand partner.',
    focusMarket: 'Product · Brand · Web3',
    illustrative: true,
  },
  {
    slug: 'nodehouse',
    companyName: 'NodeHouse',
    companyInitials: 'NH',
    contactName: 'Grace Liu',
    role: 'Community Lead',
    dealGoal: 'Builder community partner',
    category: 'service',
    tags: ['Community', 'Vietnam'],
    sponsored: false,
    about: 'Builder-focused community.',
    weOffer: 'Developer activation, events, and builder community reach.',
    weAreLookingFor: 'Ecosystem, infrastructure, and partners reaching builders.',
    focusMarket: 'Community · Events · Vietnam',
    illustrative: true,
  },
];

// ─── Pricing packages ──────────────────────────────────────────────────────

export interface PricingPackage {
  id: 'category-partner' | 'solution-partner' | 'featured-dealmaker' | 'qualified-listing';
  kicker: string;
  title: string;
  description: string;
  price: string;
  priceQualifier: string;
  /** Seats still open, shown as a red scarcity badge under the price. */
  availability?: { left: number; total: number; label: string };
  highlight: boolean;
  ribbon?: string;
  benefits: string[];
  addOn?: { label: string; description: string };
  detailLink?: { href: string; label: string };
  ctaLabel: string;
  ctaInterest: string;
}

export const pricingPackages: PricingPackage[] = [
  {
    id: 'category-partner',
    kicker: 'For strategic brands',
    title: 'Category Partner',
    description: 'Exclusive presence in your category as part of Season 3 deal flow.',
    price: 'From $5,000',
    priceQualifier: '/ season',
    highlight: false,
    benefits: [
      'One exclusive slot per category',
      'Logo & profile across the landing page',
      'Co-host Deal Room / strategic content',
      'Lead and introduction reporting',
    ],
    detailLink: { href: '/dealmakers/ss3/partner-benefits/', label: 'See Capital / Solution / Media benefits' },
    ctaLabel: 'Get Partner Deck',
    ctaInterest: 'Category Partner / Sponsorship',
  },
  {
    id: 'solution-partner',
    kicker: 'For solution providers',
    title: 'Solution Partner',
    description: 'A dedicated track for teams offering listing, liquidity, legal, tech, or growth solutions to Season 3 projects.',
    price: '$3,000',
    priceQualifier: '/ season · 3 slots',
    availability: { left: 2, total: 3, label: '2/3 slots left' },
    highlight: false,
    benefits: [
      'Only 3 Solution Partner slots this season',
      'Logo on the Season 3 Media Kit',
      'Direct introduction to qualified projects',
      'Co-host / webinar opportunities',
      'Lead-generation & BD introductions',
    ],
    detailLink: { href: '/dealmakers/ss3/partner-benefits/#solution', label: 'See full benefits' },
    ctaLabel: 'Apply as Partner',
    ctaInterest: 'Solution Partner ($3,000/season · 3 slots)',
  },
  {
    id: 'featured-dealmaker',
    kicker: 'For founders & companies',
    title: 'Featured DealMaker',
    description: 'A standout profile so the right people quickly understand what you do and need.',
    price: '$1,000',
    priceQualifier: '/ season',
    highlight: true,
    ribbon: 'Open now',
    benefits: [
      'Up to 2-minute intro video',
      'Featured company / founder profile',
      'We Offer & We Are Looking For',
      'Moderated Request Introduction button',
      'One social / community feature',
    ],
    detailLink: { href: '/dealmakers/ss3/partner-benefits/#featured-dealmaker', label: 'See full Featured DealMaker benefits' },
    ctaLabel: 'Apply as Featured',
    ctaInterest: 'Featured DealMaker ($1,000/season)',
  },
  {
    id: 'qualified-listing',
    kicker: 'For verified companies',
    title: 'Qualified Listing',
    description: 'A vetted profile in the Deal Board that receives moderated introduction requests.',
    price: '$200',
    priceQualifier: '/ season',
    highlight: false,
    benefits: [
      'One company / representative profile',
      'Clear We Offer & We Are Looking For',
      'Listed in the Qualified Directory',
    ],
    addOn: {
      label: '+$150 Sponsored',
      description: 'Priority placement with a Sponsored label.',
    },
    detailLink: { href: '/dealmakers/ss3/partner-benefits/#qualified-listing', label: 'See full Qualified Listing benefits' },
    ctaLabel: 'Submit Listing',
    ctaInterest: 'Qualified Listing ($200/season)',
  },
];

// ─── Partner Tracks ─────────────────────────────────────────────────────────
// The $5,000/season "Category Partner" package (see pricingPackages above)
// is one price with three distinct tracks depending on what the partner
// actually does. `benefits` is the condensed list shown on the landing
// page's PartnerTracks section; `fullBenefits` is the complete list shown on
// the dedicated /dealmakers/ss3/partner-benefits/ page.

export interface PartnerTrack {
  id: 'capital' | 'solution' | 'media';
  icon: string; // short 3-letter code rendered in a monogram badge, not an emoji
  title: string;
  description: string;
  benefits: string[];
  fullBenefits: string[];
  commitmentsLabel?: string; // what the partner gives back (unpaid exchanges)
  commitments?: string[];
  interest: string;
}

export const partnerTracks: PartnerTrack[] = [
  {
    id: 'capital',
    icon: 'CAP',
    title: 'Capital Partner',
    description: 'For VCs, funds, family offices, angels, and investment platforms that want to see qualified deals early and stand behind the projects they back.',
    benefits: [
      'Logo on the Season 3 Media Kit',
      'Direct connection to qualified projects',
      'Priority matching with relevant projects',
      'Co-branded PR & social announcements',
      'Early access to qualified deal flow',
      'Ongoing amplification for your portfolio',
    ],
    fullBenefits: [
      'Logo across the full Season 3 Media Kit',
      'Capital Partner branding on the website',
      'Dedicated partner profile & company information',
      'Featured in Season 3 PR coverage',
      'Direct connection to qualified projects',
      'Business matching with founders & CEOs',
      'Introduced at networking activities',
      'Co-branded social media announcements',
      'Cross-posting across the Fintech24h ecosystem',
      'Ability to surface Investment / Funding opportunities',
      'Priority matching with relevant projects',
      'Lead sponsor positioning across Season 3',
      'Early access to qualified projects before public listing',
      'Deal flow sourced to your investment thesis',
      'Host curated pitch sessions with vetted founders',
      'Co-branded market insight on Season 3 deal flow',
      'Ongoing communications support for portfolio companies at every growth stage',
      'Pinned announcements in the DealMakers’ Club community',
      'Preferred access to Fintech24h growth services for portfolio companies',
    ],
    interest: 'Capital Partner (from $5,000/season)',
  },
  {
    id: 'solution',
    icon: 'SOL',
    title: 'Solution Partner',
    description: 'For exchanges, listing platforms, market makers, legal, tech, and service providers that want to meet projects at the moment they need them. Limited to 3 slots per season.',
    benefits: [
      'Logo on the Season 3 Media Kit',
      'Direct introduction to qualified projects',
      'Co-host / webinar opportunities',
      'Lead-generation & BD introductions',
      'Exclusive position in your category',
      'Ongoing amplification of your client wins',
    ],
    fullBenefits: [
      'Only 3 Solution Partner slots this season',
      'Official Solution Partner positioning',
      'Logo on the Season 3 Media Kit',
      'Company profile on DealMakers’ Club',
      'Partner announcement article',
      'Dedicated PR opportunity',
      'Direct introduction to qualified projects',
      'Project matching',
      'Co-host / webinar opportunities',
      'Social media exposure',
      'Cross-promotion across the ecosystem',
      'Lead-generation & business development introductions',
      'Exclusive position in your solution category',
      'Recommended partner placement across the member journey',
      'Priority introductions to projects that need your solution',
      'Member-only offer promoted to the community',
      'Regular introduction reporting',
      'Ongoing communications support across your clients’ growth stages',
      'Pinned announcements in the DealMakers’ Club community',
    ],
    interest: 'Solution Partner ($3,000/season · 3 slots)',
  },
  {
    id: 'media',
    icon: 'MED',
    title: 'Media Partner',
    description: 'Editorial exchange for crypto, fintech, business media, newsletters, podcasts, and community media — no listing fee, so benefits are intentionally limited to the essentials.',
    benefits: [
      'Logo on the website',
      'Shared across social media announcements',
      'PR article announcing the partnership',
      'Backlink from your logo to your website',
    ],
    fullBenefits: [
      'Logo on the website',
      'Shared across social media announcements',
      'Partnership announcement across all Fintech24h social channels',
      'PR article announcing the partnership',
      'Links to your website and social channels',
      'Logo in the Media Partners section of the DealMakers landing page',
      'Backlink from your logo to your website',
    ],
    commitmentsLabel: 'What Media Partners share',
    commitments: [
      'Announce the partnership and your support for DealMakers across all your channels',
      'Publish a PR article on your website',
      'Communications support throughout Season 3',
    ],
    interest: 'Media Partner',
  },
];

// Project Onboard isn't a paid sponsorship tier (see Featured DealMaker /
// Qualified Listing above) — this is the same benefit shape used only on
// the detail page, for the Partner Benefits Matrix + its own benefit card.
// Kept identical to the Featured DealMaker package's homepage benefits (see
// pricingPackages above) for the first five items — the intro video and core
// perks must read the same on both pages — then extended with the fuller
// matching/networking benefits shown only on the partner-benefits detail page.
export const featuredDealMakerFullBenefits: string[] = [
  'Up to 2-minute intro video',
  'Featured company / founder profile',
  'We Offer & We Are Looking For',
  'Moderated Request Introduction button',
  'One social / community feature',
  'DealMakers’ Club listing',
  'Capital matching',
  'Solution Partner matching',
  'Media exposure',
  'PR opportunities',
  'Business & founder networking',
  'Access to selected global leaders',
];

// Mirrors the Qualified Listing package's homepage benefits (see
// pricingPackages above), extended with the Sponsored add-on as its own line.
export const qualifiedListingFullBenefits: string[] = [
  'One company / representative profile',
  'Clear We Offer & We Are Looking For',
  'Listed in the Qualified Listing Directory',
  'Eligible for moderated Request Introductions',
  'Optional +$150 Sponsored Listing for priority placement',
];

// ─── Partner Benefits Matrix (detail page only) ────────────────────────────

export type MatrixValue = 'yes' | 'star' | 'optional' | 'no';

// Media is an unpaid editorial exchange (no listing fee): its column covers
// what Fintech24h gives back (logo, social, announcement, PR article), not
// the matching and networking benefits of the paid Capital / Solution tracks.
export const partnerBenefitsMatrix: { label: string; capital: MatrixValue; solution: MatrixValue; media: MatrixValue; project: MatrixValue }[] = [
  { label: 'Official Partner Status', capital: 'yes', solution: 'yes', media: 'no', project: 'yes' },
  { label: 'Logo on Media Kit', capital: 'yes', solution: 'yes', media: 'yes', project: 'yes' },
  { label: 'DealMakers Listing', capital: 'yes', solution: 'yes', media: 'no', project: 'yes' },
  { label: 'Partner Announcement', capital: 'yes', solution: 'yes', media: 'yes', project: 'no' },
  { label: 'Dedicated PR', capital: 'yes', solution: 'yes', media: 'yes', project: 'optional' },
  { label: 'Social Media Exposure', capital: 'yes', solution: 'yes', media: 'yes', project: 'yes' },
  { label: 'Cross-posting', capital: 'yes', solution: 'yes', media: 'no', project: 'optional' },
  { label: 'Business Matching', capital: 'star', solution: 'star', media: 'no', project: 'star' },
  { label: 'Capital Matching', capital: 'star', solution: 'no', media: 'no', project: 'star' },
  { label: 'Solution Matching', capital: 'no', solution: 'star', media: 'no', project: 'star' },
  { label: 'Media Exposure', capital: 'star', solution: 'star', media: 'no', project: 'star' },
  { label: 'Founder / Executive Networking', capital: 'star', solution: 'star', media: 'no', project: 'star' },
  { label: 'Co-host Opportunity', capital: 'star', solution: 'star', media: 'no', project: 'no' },
  { label: 'Early Deal Access', capital: 'yes', solution: 'no', media: 'no', project: 'no' },
  { label: 'Thesis-based Sourcing', capital: 'yes', solution: 'no', media: 'no', project: 'no' },
  { label: 'Pitch Session Host', capital: 'yes', solution: 'no', media: 'no', project: 'no' },
  { label: 'Category Exclusivity', capital: 'no', solution: 'yes', media: 'no', project: 'no' },
  { label: 'Recommended Partner Placement', capital: 'no', solution: 'yes', media: 'no', project: 'no' },
  { label: 'Member-only Offer', capital: 'no', solution: 'yes', media: 'no', project: 'no' },
  { label: 'Growth-stage Communications Support', capital: 'yes', solution: 'yes', media: 'no', project: 'no' },
  { label: 'Pinned Community Announcements', capital: 'yes', solution: 'yes', media: 'no', project: 'no' },
];

// ─── FAQ ───────────────────────────────────────────────────────────────────

export const faq: { question: string; answer: string }[] = [
  {
    question: 'What is DealMakers’ Club: F-Matching?',
    answer:
      'It’s Fintech24h’s curated matching program for Founders, Investors, Exchanges, and strategic partners in Web3/fintech. Deal signals are stated clearly and introductions are moderated, not left to an open contact directory.',
  },
  {
    question: 'Who is this program for, and who is it not for?',
    answer:
      'It fits Founders/C-level, Investors/funds, Exchanges, infrastructure providers, and growth/service partners with a clear deal signal. It’s not a fit if you only want to collect contacts for mass outreach.',
  },
  {
    question: 'What counts as a Qualified Listing?',
    answer:
      'A profile that has been reviewed and approved by the Fintech24h team for display on the Deal Board, with clear We Offer / We Are Looking For details.',
  },
  {
    question: 'What does $200 / season include?',
    answer:
      'One company or representative profile, listed in the Qualified Listing Directory for the full Season 3, plus eligibility to receive moderated Request Introductions via Fintech24h.',
  },
  {
    question: 'How is Sponsored Listing (+$150) different from a standard listing?',
    answer:
      'Sponsored Listing carries a "✦ Sponsored" label and is prioritized at the top of the Qualified Listing Directory for greater visibility.',
  },
  {
    question: 'What does Featured DealMaker ($1,000 / season) include?',
    answer:
      'An intro video up to 2 minutes, a featured profile on the page, visible We Offer / We Are Looking For, a dedicated Request Introduction button, and one feature on Fintech24h’s social/community channels.',
  },
  {
    question: 'What format should the Featured DealMaker video follow?',
    answer:
      'Up to 2 minutes, clearly stating who you are, what you’re building, and what you’re looking for. Fintech24h will send detailed technical guidelines (aspect ratio, resolution) once you apply.',
  },
  {
    question: 'How does Request Introduction work, and is contact info shared directly?',
    answer:
      'You submit a request stating your goal; Fintech24h reviews fit and asks the receiving party for consent before opening a connection. Direct contact info is never shared, and not every request is approved.',
  },
  {
    question: 'What criteria does Fintech24h use to review profiles and introductions?',
    answer:
      'Fit between both parties’ goals, stage/geography, and whether the applicant is a direct decision-maker or an authorized representative.',
  },
  {
    question: 'How do I become a Category Partner or Media Partner?',
    answer:
      'Submit the Apply to Join form and select "Category Partner," or reach out directly via Telegram or email. The Fintech24h team will send a partner deck and confirm category exclusivity.',
  },
];

// ─── Apply form: We Offer / We Are Looking For suggestion chips ───────────

export const weOfferOptions: string[] = [
  'Capital / Investment',
  'Product / Technology',
  'Exchange / Listing support',
  'Liquidity / Market making',
  'Community / Distribution',
  'Media / PR',
  'KOL / Growth',
  'Infrastructure / API',
  'Compliance / Security',
  'Market entry / Partnerships',
];

export const weAreLookingForOptions: string[] = [
  'Investment / fundraising',
  'Co-investors',
  'Exchange listing',
  'Liquidity partner',
  'Strategic partner',
  'Distribution / community',
  'Enterprise clients',
  'Product / technical partner',
  'Media / KOL support',
  'Market entry',
];

export const interestOptions: string[] = [
  'Join DealMakers’ Club',
  'Featured DealMaker ($1,000/season)',
  'Qualified Listing ($200/season)',
  'Sponsored Listing (add $150)',
  'Category Partner / Sponsorship',
  'Capital Partner (from $5,000/season)',
  'Solution Partner ($3,000/season · 3 slots)',
  'Media Partner',
  'KOL Partner',
];

// ─── Telegram community join form ──────────────────────────────────────────
// A standalone, shareable page (/dealmakers/ss3/join/) so the team can send
// this link directly to a prospect for vetting, without them having to find
// a button on the full landing page first.

export const telegramGroupUrl = 'https://t.me/Fi24h_DealMakers_Club';
export const telegramGroupName = 'Fi24h DealMakers’ Club';

export const fundingStatusOptions: string[] = [
  'Looking for capital',
  'Have capital to deploy',
  'Not raising or investing right now',
];
