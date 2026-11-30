import type { GameGuide } from './types';

export const guidesPart2: GameGuide[] = [
  {
    gameSlug: 'marvel-rivals',
    title: 'Marvel Rivals Lattice & BattlePass Guide: 2,180 Pack Breakpoint, Luxury Rebate Math & Zero-Waste Top-Ups',
    metaDescription: 'Complete Marvel Rivals currency optimization guide: official USD Lattice bonus rates, how 20 free Heroic Units unlock 2,200 Legendary skins for $19.99, and Luxury BattlePass 1,200-currency rebates.',
    eyebrow: 'Official US Store Tiers Verified · Currency & Bundle Math',
    updatedDate: '2026-11-30',
    verifiedAgainst: 'Marvel Rivals Official In-Game Store Tiers ($0.99–$99.99) & Luxury Pass Track',
    readingMinutes: 10,
    executiveSummary: [
      'Never buy a $19.99 + $0.99 pack stack ($20.98) for a 2,200-Unit Legendary Hero Bundle if you own even 20 free Units from Heroic Achievements—1× $19.99 Pack (2,180 Lattice) + 20 free Units hits 2,200 with $0 wasted!',
      'The 990-Lattice Luxury BattlePass ($9.99 pack) returns 600 Lattice + 600 Units upon completion—dropping every subsequent season pass renewal down to just 390 net new Lattice ($4.99 pack).',
      'Gold Lattice converts 1:1 into Blue Units at any time, whereas Blue Units CANNOT convert back into Gold Lattice—never convert Lattice manually until the exact second you click purchase on a skin!',
      'Completed Luxury BattlePasses in Marvel Rivals never expire across seasons once purchased, removing FOMO timer traps so you can claim all 1,200 rebate currency at your own pace.'
    ],
    sections: [
      {
        id: 'dual-currency-conversion-rule',
        heading: '1. Gold Lattice vs. Blue Units vs. Chrono Tokens: The One-Way Conversion Rule',
        paragraphs: [
          'Marvel Rivals divides its store and seasonal progression across three distinct currencies, and misunderstanding their one-way conversion hierarchy is the #1 reason players accidentally lock themselves out of next season’s BattlePass. Gold Lattice is the premium paid currency purchased in packs from $0.99 (100 Lattice) up to $99.99 (11,680 Lattice). Blue Units buy Hero Skin Bundles (typically 1,600 for Epic bundles and 2,200 for Legendary bundles) and are earned free through Heroic Journey achievements, seasonal events, and BattlePass pages. Purple Chrono Tokens unlock items inside BattlePass pages and reset under seasonal rules.',
          'Memorize the golden rule: Gold Lattice can Unlock Luxury BattlePasses AND top off Blue Unit skin purchases 1:1 on checkout, whereas Blue Units can NEVER buy a Luxury BattlePass! Players frequently open the currency exchange tab right after topping up 1,000 or 2,180 Lattice and convert their entire stack into Blue Units "just to tidy up their wallet"—only to realize two weeks later that their Blue Units cannot purchase the 990-Lattice Luxury Pass.',
          'Always leave 100% of your purchased currency sitting as Gold Lattice. Whenever you buy a 1,600 or 2,200 Unit skin in the cosmetics shop, the checkout prompt automatically drains your free Blue Units first and pulls only the exact missing shortfall from your Gold Lattice at a 1:1 ratio.'
        ]
      },
      {
        id: 'legendary-2180-breakpoint',
        heading: '2. The $19.99 (2,180 Lattice) vs. 2,200 Legendary Skin Breakpoint Explained',
        paragraphs: [
          'Look closely at the official US store pricing table: Legendary Hero Skin Bundles (comprising skin + MVP animation + emote + nameplate + spray) are priced at 2,200 Units, while the mid-tier $19.99 top-up pack awards 1,980 Base + 200 Bonus = 2,180 Lattice—leaving a tiny, deliberate 20-Unit gap! Uninformed buyers immediately spend an extra $0.99 on the 100-Lattice starter pack ($20.98 total) just to bridge those missing 20 Units.',
          'Before spending an extra cent, open Career Profile → Achievements → Heroic Journey or Seasonal Event Challenges. Almost every active Marvel Rivals account sitting past Level 5 already holds 100 to 400+ free Blue Units—or sits one 5-minute Quick Match achievement away from claiming a 100-Unit milestone. Entering Target = 2,200 and Current Owned ≥ 20 in our Marvel Rivals Lattice Calculator confirms that 1× $19.99 Pack (2,180 Lattice) + 20 free Units unlocks the full 2,200 Legendary Bundle for $19.99 flat with zero leftover dust!'
        ],
        table: {
          caption: 'Official Marvel Rivals US Store Packs, Bonus Yields & Optimal Unlock Pairings',
          headers: ['Store Pack Price', 'Base + Bonus = Total', 'Lattice per $1 USD', 'Optimal Unlock Strategy'],
          rows: [
            ['$0.99 USD', '100 + 0 = 100 Lattice', '101.02 / $', 'Emergency 10–90 gap filler only (farm free Units first!)'],
            ['$4.99 USD', '500 + 0 = 500 Lattice', '100.20 / $', 'Season 2+ Luxury Pass renewal (bridges 390 gap after 600 rebate)'],
            ['$9.99 USD', '1,000 + 0 = 1,000 Lattice', '100.10 / $', 'First 990 Luxury BattlePass (+10 spare; returns 600L + 600U)'],
            ['$19.99 USD', '1,980 + 200 = 2,180 Lattice', '109.05 / $ (+9.0%)', 'Pair w/ 20 Free Units → Exact 2,200 Legendary Bundle'],
            ['$49.99 USD', '4,980 + 700 = 5,680 Lattice', '113.62 / $ (+13.5%)', '2× Legendary Bundles (4,400) + 990 Luxury Pass (5,390 total)'],
            ['$99.99 USD', '9,980 + 1,700 = 11,680 Lattice', '116.81 / $ (+16.7%)', '5× Legendary Bundles (11,000) + 680 Lattice reserve']
          ]
        }
      },
      {
        id: 'luxury-battlepass-compounding',
        heading: '3. Luxury BattlePass Rebate Loop: Turning $9.99 Into Perpetual Seasons + Skins',
        paragraphs: [
          'Unlocking the standard 990-Lattice Luxury BattlePass (skip the overpriced +20% token boost tier unless you start in the final weekend and refuse to do daily missions) costs one $9.99 pack (1,000 Lattice, leaving 10 Lattice in wallet). Completing all BattlePass pages returns 600 Gold Lattice AND 600 Blue Units alongside multiple Epic/Legendary seasonal skins.',
          'Trace how that compounds across two seasons: after Season N finishes, you hold 610 Gold Lattice + 600 Blue Units. When Season N+1 launches (990 Lattice), your net Lattice shortfall is only 990 - 610 = 380 Lattice—covered effortlessly by a single $4.99 pack (500 Lattice, leaving 120 spare Lattice), while another +600 Blue Units stack toward a completely free 1,600-Unit Epic shop skin by Season N+2! Better yet, purchased Luxury Passes in Marvel Rivals carry permanent non-expiring access, so busy weeks never forfeit paid skins.'
        ]
      },
      {
        id: 'bundle-discount-proration',
        heading: '4. Individual Skin Only (1,400 / 2,000) vs. Full Bundle (1,600 / 2,200) Math',
        paragraphs: [
          'Inside every shop showcase page, scrolling slightly below the big Bundle button reveals an option to buy the costume skin standalone (typically 1,400 Units for Epic or 2,000 Units for Legendary, saving 200 Units by skipping the MVP screen, emote, spray, and nameplate). However, if you later decide you want the matching MVP animation, buying the remaining bundle pieces separately costs noticeably more than the initial +200 Unit bundle add-on. Only buy standalone skins on secondary flex heroes where you are 100% certain you will never equip the MVP animation.'
        ]
      },
      {
        id: 'uid-topup-safety-checklist',
        heading: '5. Password-Free UID Recharge Verification & Account Safety',
        paragraphs: [
          'If you compare discounted UID recharge bundles against direct in-game store rates, follow strict account-security hygiene: legitimate direct UID top-up channels require ONLY your public numeric Marvel Rivals UID (copied from the top-right profile screen) and never ask for your Steam, Epic, PSN, or NetEase login password or 2FA code. Always compare the final checkout total after any platform handling fee against our calculator’s Official Retail USD baseline before confirming.'
        ]
      }
    ],
    pitfalls: [
      {
        title: 'Pre-converting Gold Lattice into Blue Units in your wallet',
        fix: 'Keep all paid currency as Gold Lattice—checkout auto-converts 1:1 for skins while preserving Lattice eligibility for 990 BattlePasses.'
      },
      {
        title: 'Buying the upgraded +Chrono Token Luxury Pass tier on Week 1',
        fix: 'Weekly and seasonal challenges easily overcap standard 990 Luxury Pass pages, and purchased Luxury Passes never expire.'
      },
      {
        title: 'Adding a $0.99 pack onto $19.99 without checking Heroic Journey',
        fix: 'Grab 20 free Blue Units from one quick achievement so $19.99 (2,180) reaches 2,200 cleanly.'
      }
    ]
  },
  {
    gameSlug: 'hero-clash',
    title: 'Hero Clash Red Diamonds & Progression Guide: 2× 9,999 Split-Pack Math, Event Budgets & S+ Awakening',
    metaDescription: 'Save up to 11.8% on Hero Clash Red Diamonds: exact math behind why 2× 9,999 Packs ($176.40) beat the $199.99 tier by $9.60, S+ faction scroll hoarding, and active gift code redemption.',
    eyebrow: '9-Tier Pricing Audited · Red Diamonds & S+ Event Math',
    updatedDate: '2026-11-30',
    verifiedAgainst: 'Hero Clash Official In-App Store ($2.99–$199.99) & UID Direct Rate Tables',
    readingMinutes: 10,
    executiveSummary: [
      'Buying 2× 9,999+400 Packs via UID recharge costs $176.40 USD for 20,798 Red Diamonds—saving $23.58 vs. in-app retail AND $9.60 compared to buying the single 19,999+800 Pack ($186.00)!',
      'Red Diamonds act as universal 1:1 voucher currency across every in-game pack, privilege card, and event pass without resetting VIP point progression.',
      'Never trickle-pull Faction Scrolls or Wish Summons outside 7-day milestone cycles—hoard until you can guarantee the S+ Hero Selection Chest pity threshold in one full rotation.',
      'Redeem monthly gift codes (Avatar → Exchange Code) first to bank 500–1,500 free Diamonds + Common Summon Scrolls before budgeting any Red Diamond pack.'
    ],
    sections: [
      {
        id: 'red-diamond-mechanics',
        heading: '1. How Red Diamonds Work vs. Regular Blue/Purple Gems',
        paragraphs: [
          'New Hero Clash commanders often confuse standard summon Gems (earned daily from arena, tower, and idle adventure chests) with Red Diamonds. Inside the Hero Clash cash shop, Red Diamonds are a 1:1 real-money voucher currency: anything priced at $4.99, $9.99, $19.99, or $99.99 USD on screen—including Monthly Privilege Cards, Growth Funds, Hero Awakening Passes, and limited 7-day Wish Event bundles—deducts Red Diamonds first before prompting Apple App Store or Google Play billing.',
          'Even better, spending Red Diamonds inside the game triggers the exact same VIP EXP, Cumulative Top-Up Event milestones, and First-Purchase bonuses as swiping a card directly in-app, while avoiding mobile app-store regional markup fees when loaded via official-compatible UID channels.'
        ]
      },
      {
        id: 'split-pack-9999-anomaly',
        heading: '2. The 2× 9,999 Split-Pack Anomaly: Saving $9.60 Over the $199.99 Tier',
        paragraphs: [
          'In nearly every mobile RPG, the largest $199.99 whale bundle offers the highest currency-per-dollar yield. Auditing all nine Hero Clash Red Diamond tiers side by side exposes a striking pricing inversion at the very top of the chart!',
          'Look at the exact numbers verified in our Hero Clash Split-Pack Optimizer: the 9,999 + 400 Bonus Pack delivers 10,399 Red Diamonds for $88.20 via UID direct recharge (an 11.8% discount off $99.99 in-app retail, yielding 117.90 RD per $1 USD). Meanwhile, the flagship 19,999 + 800 Bonus Pack delivers 20,799 Red Diamonds for $186.00 (only a 7.0% discount off $199.99, dropping efficiency down to 111.82 RD per $1 USD)!',
          'Compare buying 2× 9,999 Packs ($88.20 × 2 = $176.40 for 20,798 Red Diamonds) against 1× 19,999 Pack ($186.00 for 20,799 Red Diamonds): you pay $9.60 EXTRA for literally 1 single Red Diamond if you tap the 19,999 button! Across every tier from $4.99 (519 RD / $4.41 = 117.7 RD/$) through $99.99 (10,399 RD / $88.20 = 117.9 RD/$), efficiency peaks at the 9,999 tier—so whale event budgets of 20k, 30k, or 40k Red Diamonds should ALWAYS be split into multiples of 9,999 packs.'
        ],
        table: {
          caption: 'Hero Clash Red Diamonds Efficiency Audit: Why 2× 9,999 Beats 1× 19,999',
          headers: ['Pack Strategy', 'Total Red Diamonds', 'In-App Store Cost', 'UID Direct Cost', 'Net Yield & Verdict'],
          rows: [
            ['1× 999 + 40 Pack', '1,039 RD', '$9.99 USD', '$8.82 USD', '117.80 RD/$ — Ideal Monthly Card + small pass'],
            ['1× 1,999 + 80 Pack', '2,079 RD', '$19.99 USD', '$17.64 USD', '117.86 RD/$ — Exact $19.99 Season Pass match'],
            ['1× 4,999 + 200 Pack', '5,199 RD', '$49.99 USD', '$44.10 USD', '117.89 RD/$ — Mid-tier event milestone'],
            ['1× 9,999 + 400 Pack', '10,399 RD', '$99.99 USD', '$88.20 USD', '117.90 RD/$ — Highest single-pack efficiency!'],
            ['2× 9,999 + 400 Split', '20,798 RD', '$199.98 USD', '$176.40 USD', 'Saves $23.58 vs App & $9.60 vs 19,999 Pack!'],
            ['1× 19,999 + 800 Pack', '20,799 RD', '$199.99 USD', '$186.00 USD', '111.82 RD/$ — AVOID ($9.60 wasted for 1 RD)']
          ]
        }
      },
      {
        id: 's-plus-awakening-priority',
        heading: '3. S+ Carry Awakening Order: Funneling Resources Into One Hyper-Carry',
        paragraphs: [
          'On the gameplay side, Hero Clash punishes horizontal roster spreading severely. Six Mythic+ S-tier heroes at Level 240 will get swept in three turns by one Eternal-awakened S+ hyper-carry (such as Alvarez early-to-mid, followed by Sparta, Porcelina, or Sophia) backed by five low-investment tank/support buffers sitting inside Spirit Tower level-sync slots.',
          'Funnel 100% of your S+ Faction Selection Chests, Exclusive Gear stones (+30/+40 breakpoints), and Stigmata sets into your single main DPS carry until they hit Eternal awakening + Lv.30 Exclusive Gear before starting your second S+ damage dealer. Use Spirit Tower link slots for niche PvE/Tower utility supports so you never waste scarce Awakening Essence resetting side projects.'
        ]
      },
      {
        id: 'event-hoarding-cycles',
        heading: '4. Seven-Day Event Hoarding: Scrolls, Relics & Wish Summons',
        paragraphs: [
          'Recurring weekly events reward milestone tiers with S+ Hero Shards and Artifact Selection Chests, but progress resets to zero when the event banner rotates out. Pulling 120 Summon Scrolls on a banner whose S+ chest sits at 300 pulls forfeits the capstone reward completely. Hold Common Scrolls, Faction Crystals, and Relic Wishes in inventory until your stash clears a full reward loop in one sitting.'
        ]
      },
      {
        id: 'exchange-codes-and-uid-safety',
        heading: '5. Monthly Exchange Codes & Player ID + Server Verification',
        paragraphs: [
          'Before topping up, check our Hero Clash Hub Overview table for current Exchange Codes: tap your top-left Avatar → Exchange Code and enter active case-sensitive strings to collect free Diamonds and Scrolls in 30 seconds. When using UID recharge, double-check BOTH your numeric Player ID AND your exact Server Number from the profile popup—never share your bound Google/Facebook/Apple login credentials.'
        ]
      }
    ],
    pitfalls: [
      {
        title: 'Buying the single 19,999 Red Diamonds pack ($186.00)',
        fix: 'Always split into 2× 9,999 packs ($176.40 total) to pocket $9.60 USD savings while giving up only 1 single Red Diamond.'
      },
      {
        title: 'Spreading S+ Awakening chests across three unfinished DPS heroes',
        fix: 'Max one S+ hyper-carry to Eternal + Exclusive Gear 30 first—solo carries push 4–6 full campaign chapters deeper for higher idle AFK gold/EXP.'
      },
      {
        title: 'Spending Faction Crystals one by one outside milestone weeks',
        fix: 'Bank Faction Crystals and Scrolls until you hit a full capstone threshold during an active reward rotation.'
      }
    ]
  },
  {
    gameSlug: 'gta-6',
    title: 'GTA 6 Leonida Planning Guide: Confirmed Vice City Facts vs. Rumors, Fence Math & Console Tax Gift Cards',
    metaDescription: 'Clear-eyed GTA 6 preparation & economy modeling guide: confirmed Rockstar Leonida/Lucia/Jason facts vs. fake leaks, crew/fence payout math, and exact PS5/Xbox US sales-tax gift card stacks.',
    eyebrow: 'Official Rockstar Facts + Console Checkout Math',
    updatedDate: '2026-11-30',
    verifiedAgainst: 'Official Rockstar Games Leonida Announcements & PSN/Xbox US Tax Denominations',
    readingMinutes: 10,
    executiveSummary: [
      'Strict fact boundary: Rockstar has officially confirmed the State of Leonida (Vice City, Leonida Keys, Grassrivers, Port Gellhorn, Ambrosia, Mount Kalaga), protagonists Lucia Caminos & Jason Duval, and PS5 / Xbox Series X|S launch—zero official cheat codes exist pre-launch.',
      'A $69.99 Standard Edition on PSN or Xbox Store actually bills $74.19–$76.99 in most US states with digital sales tax—buying a single $70 wallet stack leaves you $4–$7 short on launch night!',
      'Using our Console Wallet Denomination Optimizer prevents leftover dead credit by computing exact $10 / $20 / $25 / $50 / $100 PSN & Xbox card combinations after your state tax rate.',
      'Our Leonida Heist Payout Calculator models classic Rockstar gross-to-net deductions—separating fence laundering cuts from crew driver/hacker shares so squad planners understand net cash scaling.'
    ],
    sections: [
      {
        id: 'confirmed-facts-vs-rumors',
        heading: '1. Confirmed Rockstar Games Facts vs. Unverified Internet Rumors',
        paragraphs: [
          'Few upcoming releases generate more fabricated "leak tables" and fake button-combo cheat pages than Grand Theft Auto VI. On DropCodex, we maintain a hard editorial firewall between officially confirmed Rockstar Games / Take-Two announcements and baseline economic modeling.',
          'What is 100% officially confirmed by Rockstar Games: GTA VI takes place across the modern State of Leonida, anchored by neon-soaked Vice City alongside five distinct surrounding regions—the tropical Leonida Keys archipelago, the untamed Grassrivers wetlands, industrial Port Gellhorn, manufacturing hub Ambrosia, and northern wilderness Mount Kalaga National Park. The story follows dual protagonists Lucia Caminos and Jason Duval, launching first on PlayStation 5 and Xbox Series X|S.',
          'What does NOT exist yet: official PS5/Xbox button cheat codes, finalized GTA Online 2 Shark Card names, or unpacked retail build item IDs. Any website claiming "working GTA 6 money cheats" before console launch is publishing clickbait—we only index real cheat strings once verified inside retail console builds.'
        ]
      },
      {
        id: 'console-sales-tax-wallet-math',
        heading: '2. Why $70 in PSN/Xbox Gift Cards Fails Checkout: US State Sales Tax Math',
        paragraphs: [
          'Millions of PlayStation 5 and Xbox Series X|S players preload console wallet credit ahead of major launches using discounted digital gift cards rather than linking credit cards directly to console accounts. The single most common launch-night headache happens at checkout: a player redeems $70.00 of wallet cards for a $69.99 Standard Edition (or $100.00 for a $99.99 Deluxe Edition), clicks Pre-Order, and hits an "Insufficient Wallet Funds" error screen because digital state/local sales tax pushes total checkout well past face price!',
          'Let us walk through three concrete US state tax scenarios verified in our GTA 6 Console Wallet Denomination Calculator using standard US store denominations ($10, $20, $25, $50, $100):',
          'Scenario A — Zero Digital Tax State (e.g. Oregon, Delaware, Montana, New Hampshire — verify your local ZIP code): $69.99 × 1.00 = $69.99 total → Redeem 1× $50 + 1× $20 = $70.00 wallet loaded ($0.01 leftover). Scenario B — 6.25%–7.50% State Tax (e.g. Texas, Florida county surtax, Illinois, California local districts where digital goods are taxed): $69.99 × 1.075 = $75.24 total → A $50 + $25 stack ($75.00) falls $0.24 short! You need 1× $50 + 1× $20 + 1× $10 = $80.00 (or $50 + $25 + $10 = $85.00 if $20 codes are out of stock), leaving usable PSN/Xbox credit for DLC. Scenario C — $99.99 Deluxe Edition at 8.25% Tax: $99.99 × 1.0825 = $108.24 total → 1× $100 + 1× $10 = $110.00 wallet loaded ($1.76 leftover)!'
        ],
        table: {
          caption: 'PS5 & Xbox Series X|S Wallet Card Stacks After US Digital Sales Tax',
          headers: ['Edition & Tax Rate', 'Exact Checkout Total', 'Minimum Gift Card Combo', 'Wallet Loaded & Spare Credit'],
          rows: [
            ['$69.99 @ 0.0% Tax', '$69.99 USD', '1× $50 + 1× $20', '$70.00 Loaded (+$0.01 Spare)'],
            ['$69.99 @ 6.0% Tax', '$74.19 USD', '1× $50 + 1× $25', '$75.00 Loaded (+$0.81 Spare)'],
            ['$69.99 @ 7.5% Tax', '$75.24 USD', '1× $50 + 1× $20 + 1× $10', '$80.00 Loaded (+$4.76 Spare)'],
            ['$99.99 @ 0.0% Tax', '$99.99 USD', '1× $100 Card', '$100.00 Loaded (+$0.01 Spare)'],
            ['$99.99 @ 7.5% Tax', '$107.49 USD', '1× $100 + 1× $10', '$110.00 Loaded (+$2.51 Spare)'],
            ['$99.99 @ 9.5% Tax', '$109.49 USD', '1× $100 + 1× $10', '$110.00 Loaded (+$0.51 Spare)']
          ]
        }
      },
      {
        id: 'heist-fence-and-crew-modeling',
        heading: '3. Gross-to-Net Heist & Fence Laundering Math Explained',
        paragraphs: [
          'Across Rockstar’s modern crime sandboxes, mission briefings always advertise the flashy Gross Take on the whiteboard while deducting two separate percentage cuts before spendable cash hits your character’s pocket: (1) Fence / Laundering Channel Fees on marked bills, stolen luxury vehicles, or contraband cargo, and (2) Support Crew Cuts paid to hired drivers, gunmen, and security hackers.',
          'Our Leonida Payout & Fence Solver models sequential vs. additive cut structures clearly so players see why cheaper crew hires are a trap whenever losing an elite hacker costs 20 seconds inside a vault. For example, on a $165,000 raw vault score with a 12% fence cleaning fee (-$19,800 → $145,200 cleaned) and a 25% full crew share (-$36,300), net spendable cash lands at $108,900—whereas hiring a budget crew (15% share) that fumbles 25% of vault trays ($123,750 gross) drops net payout down to $92,565 despite the lower crew cut!'
        ]
      },
      {
        id: 'ps5-xbox-storage-and-display-prep',
        heading: '4. Hardware Readiness: NVMe SSD Free Space & HDMI 2.1 VRR Settings',
        paragraphs: [
          'Current-generation open worlds streaming dense Vice City traffic, volumetric weather across the Grassrivers, and instant character switching demand high-speed PCIe Gen4 NVMe storage. Reserve at least 150–180 GB of internal console SSD or M.2 expansion slot space (external USB HDDs cannot launch native PS5 or Xbox Series X|S titles) and verify HDMI 2.1 Variable Refresh Rate (VRR) + 120Hz container output is enabled on compatible TVs/monitors to smooth frame pacing.'
        ]
      },
      {
        id: 'region-lock-gift-card-warning',
        heading: '5. Console Gift Card Region Matching Rules (Avoid Unredeemable Codes)',
        paragraphs: [
          'PlayStation Network and Xbox gift cards are strictly currency-and-region locked! A US Dollar ($ USD) PSN code will ONLY redeem on a PlayStation Network account registered to the United States—it will fail on UK (£ GBP), EU (€ EUR), or Canadian ($ CAD) PSN accounts even though Canada uses dollars. Always verify your console account’s registered storefront country before purchasing any digital wallet code.'
        ]
      }
    ],
    pitfalls: [
      {
        title: 'Buying $75 of cards ($50 + $25) for a $69.99 game in a 7.5%+ tax state',
        fix: '$69.99 × 1.075 = $75.24—leaving your checkout $0.24 short! Run your exact local tax % in our calculator first.'
      },
      {
        title: 'Purchasing a US PSN code for a Canadian or European PSN account',
        fix: 'PSN and Xbox wallet codes are strictly region-locked to the country chosen when your console account was created.'
      },
      {
        title: 'Trusting pre-release "GTA 6 Cheat Code" or "PC Beta Download" links',
        fix: 'GTA VI launches on PS5 & Xbox Series X|S with zero PC beta—any "GTA6_Beta.exe" download online is malware.'
      }
    ]
  },
];
