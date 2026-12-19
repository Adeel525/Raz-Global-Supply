export type SiteImageAsset = {
  src: string
  width: number
  height: number
  alt: string
  objectPosition: string
}

const root = "/images/raz-global-supply"

function photo(file: string, width: number, height: number, alt: string, objectPosition = "center"): SiteImageAsset {
  return { src: `${root}/${file}`, width, height, alt, objectPosition }
}

export const siteImages = {
  hero: {
    main: photo(
      "nighttime-container-port.jpg",
      6016,
      2359,
      "Illustrative night photograph of a container terminal, with cranes and lit container rows",
      "28% center",
    ),
    existingAlternative: {
      src: "/images/hero-port.png",
      width: 1536,
      height: 1024,
      alt: "Illustrative photograph of a container ship alongside a crane at a commercial berth",
      objectPosition: "center 48%",
    } satisfies SiteImageAsset,
  },
  about: {
    reception: photo(
      "premium-office-reception.jpg",
      4000,
      2250,
      "Illustrative photograph of a reception interior. It does not show a Raz Global Supply office",
      "center 58%",
    ),
    team: photo(
      "business-team-planning.jpg",
      3840,
      2160,
      "Illustrative photograph of people reviewing plans together. They are not Raz Global Supply staff",
      "center 40%",
    ),
    northAmerica: photo(
      "north-america-globe.jpg",
      4032,
      3024,
      "Decorative photograph of a globe, used to suggest a North American base and an international outlook",
      "center",
    ),
    meeting: photo(
      "corporate-meeting.jpg",
      5551,
      3701,
      "Illustrative photograph of a business meeting. The people shown are not company employees",
      "center 35%",
    ),
  },
  capabilities: {
    distribution: photo(
      "forklift-cargo-loading.jpg",
      7054,
      4705,
      "Illustrative photograph of a forklift moving palletised cargo in a distribution setting",
      "center 55%",
    ),
    palletStorage: photo(
      "warehouse-pallet-storage.jpg",
      6048,
      4024,
      "Illustrative photograph of pallet racking in a warehouse",
      "center",
    ),
    forkliftPortrait: photo(
      "warehouse-forklift-operations.jpg",
      4160,
      6240,
      "Illustrative portrait of forklift work inside a warehouse aisle",
      "center 62%",
    ),
    warehouseBand: photo(
      "panoramic-warehouse.jpg",
      6000,
      2089,
      "Wide illustrative photograph of a warehouse interior",
      "center",
    ),
    sourcing: photo(
      "industrial-packaging-machinery.jpg",
      3000,
      2000,
      "Illustrative photograph of packaging machinery in an industrial workspace",
      "center",
    ),
    inspection: photo(
      "precision-product-measurmeent.jpg",
      3504,
      2336,
      "Illustrative photograph of precision measurement. It does not show a company laboratory",
      "center",
    ),
    workspace: photo(
      "sourcing-workspace.jpg",
      6000,
      4000,
      "Illustrative photograph of a sourcing workspace",
      "center 45%",
    ),
    maritime: photo(
      "container-ship-tugboat.jpg",
      5962,
      3815,
      "Illustrative photograph of a container ship accompanied by a tugboat",
      "center 60%",
    ),
    cargoShip: photo(
      "aerial-cargo-ship-tugboats.jpg",
      5378,
      3589,
      "Illustrative aerial photograph of a cargo ship and tugboats",
      "center",
    ),
    crane: photo(
      "container-crane-loading.jpg",
      4338,
      6493,
      "Illustrative portrait of a crane loading containers",
      "center 35%",
    ),
    airCargo: photo(
      "air-cargo-loading.jpg",
      2448,
      2448,
      "Illustrative photograph of air cargo being handled. Air freight is one transport context, not the only one",
      "center 58%",
    ),
    ecommerce: photo(
      "shipping-parcel-boxes.jpg",
      3840,
      2160,
      "Illustrative photograph of packed parcels prepared for distribution",
      "center",
    ),
  },
  logistics: {
    terminal: photo(
      "aerial-container-terminal.jpg",
      3763,
      2509,
      "Illustrative aerial photograph of an international container terminal",
      "center 55%",
    ),
    containerYard: photo(
      "aerial-container-yard.jpg",
      4964,
      6782,
      "Illustrative portrait of an aerial container yard",
      "center 40%",
    ),
    containerYardWide: photo(
      "container-yard-wide.jpg",
      6607,
      4405,
      "Illustrative wide photograph of a container yard",
      "center",
    ),
    nighttimePort: photo(
      "nighttime-container-port.jpg",
      6016,
      2359,
      "Illustrative night photograph of a container terminal",
      "28% center",
    ),
    map: photo(
      "vintage-global-map.jpg",
      6000,
      3660,
      "Decorative vintage map. The markings are not Raz Global Supply locations or trade routes",
      "center",
    ),
  },
  partnerships: {
    main: photo(
      "partnership-handshake.jpg",
      3800,
      2138,
      "Illustrative photograph of a business handshake. The people shown are not company partners",
      "center 42%",
    ),
    deal: photo(
      "handshake-deal.jpg",
      3342,
      4177,
      "Illustrative portrait of a business handshake across a desk. The people shown are not company partners",
      "center 42%",
    ),
    supplier: photo(
      "supplier-partnership-handshake.jpg",
      3342,
      4177,
      "Illustrative portrait of a supplier meeting handshake. The people shown are not Raz Global Supply partners",
      "center 42%",
    ),
    closeup: photo(
      "business-handshake-closeup.jpg",
      6720,
      4480,
      "Illustrative close photograph of a handshake",
      "center",
    ),
  },
  ecommerce: {
    packages: photo(
      "shipping-parcel-boxes.jpg",
      3840,
      2160,
      "Illustrative photograph of packed parcels",
      "center",
    ),
    packaging: photo(
      "cardboard-packaging.jpg",
      6720,
      4480,
      "Illustrative photograph of cardboard packaging",
      "center",
    ),
    delivery: photo(
      "parcel-delivery-van.jpg",
      2725,
      3021,
      "Illustrative photograph of a parcel van. It is not a company-owned vehicle",
      "center 55%",
    ),
    operations: photo(
      "packaging-operations.jpg",
      2456,
      3680,
      "Illustrative portrait of a packaging line. It is not a Raz Global Supply facility",
      "center 45%",
    ),
  },
} as const
