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
      "aerial-cargo-ship-tugboats.jpg",
      5378,
      3589,
      "Daylight aerial photograph of a cargo ship guided by tugboats in a commercial harbour",
      "82% 56%",
    ),
    existingAlternative: {
      src: "/images/hero-port.png",
      width: 1536,
      height: 1024,
      alt: "Container ship alongside a crane at a commercial berth",
      objectPosition: "center 48%",
    } satisfies SiteImageAsset,
  },
  about: {
    reception: photo(
      "premium-office-reception.jpg",
      4000,
      2250,
      "Reception interior",
      "center 58%",
    ),
    team: photo(
      "business-team-planning.jpg",
      3840,
      2160,
      "People reviewing plans together",
      "center 40%",
    ),
    northAmerica: photo(
      "north-america-globe.jpg",
      4032,
      3024,
      "Globe photograph suggesting a North American base and an international outlook",
      "center",
    ),
    meeting: photo(
      "corporate-meeting.jpg",
      5551,
      3701,
      "Business meeting",
      "center 35%",
    ),
  },
  capabilities: {
    distribution: photo(
      "forklift-cargo-loading.jpg",
      7054,
      4705,
      "Forklift moving palletised cargo in a distribution setting",
      "center 55%",
    ),
    palletStorage: photo(
      "warehouse-pallet-storage.jpg",
      6048,
      4024,
      "Pallet racking in a warehouse",
      "center",
    ),
    forkliftPortrait: photo(
      "warehouse-forklift-operations.jpg",
      4160,
      6240,
      "Forklift work inside a warehouse aisle",
      "center 62%",
    ),
    warehouseBand: photo(
      "panoramic-warehouse.jpg",
      6000,
      2089,
      "Wide photograph of a warehouse interior",
      "center",
    ),
    sourcing: photo(
      "global-map-data-points.jpg",
      6000,
      4000,
      "World map with highlighted sourcing locations",
      "center",
    ),
    inspection: photo(
      "precision-product-measurmeent.jpg",
      3504,
      2336,
      "Precision product measurement",
      "center",
    ),
    workspace: photo(
      "sourcing-workspace.jpg",
      6000,
      4000,
      "Sourcing workspace with laptops and planning materials",
      "center 45%",
    ),
    maritime: photo(
      "container-ship-tugboat.jpg",
      5962,
      3815,
      "Container ship accompanied by a tugboat",
      "center 60%",
    ),
    cargoShip: photo(
      "aerial-cargo-ship-tugboats.jpg",
      5378,
      3589,
      "Aerial photograph of a cargo ship and tugboats",
      "center",
    ),
    crane: photo(
      "container-crane-loading.jpg",
      4338,
      6493,
      "Crane loading containers",
      "center 35%",
    ),
    airCargo: photo(
      "air-cargo-loading.jpg",
      2448,
      2448,
      "Air cargo being handled",
      "center 58%",
    ),
    ecommerce: photo(
      "shipping-parcel-boxes.jpg",
      3840,
      2160,
      "Packed parcels prepared for distribution",
      "center",
    ),
  },
  logistics: {
    terminal: photo(
      "aerial-container-terminal.jpg",
      3763,
      2509,
      "Aerial photograph of an international container terminal",
      "center 55%",
    ),
    containerYard: photo(
      "aerial-container-yard.jpg",
      4964,
      6782,
      "Aerial photograph of a container yard",
      "center 40%",
    ),
    containerYardWide: photo(
      "container-yard-wide.jpg",
      6607,
      4405,
      "Wide photograph of a container yard",
      "center",
    ),
    nighttimePort: photo(
      "nighttime-container-port.jpg",
      6016,
      2359,
      "Night photograph of a container terminal",
      "28% center",
    ),
    map: photo(
      "vintage-global-map.jpg",
      6000,
      3660,
      "Vintage world map",
      "center",
    ),
  },
  partnerships: {
    main: photo(
      "partnership-handshake.jpg",
      3800,
      2138,
      "Business handshake",
      "center 42%",
    ),
    deal: photo(
      "handshake-deal.jpg",
      3342,
      4177,
      "Business handshake across a desk",
      "center 42%",
    ),
    supplier: photo(
      "supplier-partnership-handshake.jpg",
      3342,
      4177,
      "Supplier meeting handshake",
      "center 42%",
    ),
    closeup: photo(
      "business-handshake-closeup.jpg",
      6720,
      4480,
      "Close photograph of a handshake",
      "center",
    ),
  },
  ecommerce: {
    packages: photo(
      "shipping-parcel-boxes.jpg",
      3840,
      2160,
      "Packed parcels",
      "center",
    ),
    packaging: photo(
      "cardboard-packaging.jpg",
      6720,
      4480,
      "Cardboard packaging",
      "center",
    ),
    delivery: photo(
      "parcel-delivery-van.jpg",
      2725,
      3021,
      "Parcel delivery van",
      "center 55%",
    ),
    operations: photo(
      "packaging-operations.jpg",
      2456,
      3680,
      "Packaging line",
      "center 45%",
    ),
  },
} as const
