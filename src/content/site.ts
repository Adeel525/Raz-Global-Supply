export const company = {
  name: "Raz Global Supply",
  legalName: "Raz Global Supply",
  tagline: "Connecting Markets. Delivering Possibilities.",
  statement: "Wholesale distribution, strategic sourcing and international trade solutions.",
  positioning: "North America based, with a worldwide commercial outlook.",
  announcement: ["Global sourcing", "Wholesale distribution", "International trade"],
} as const

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/capabilities", label: "Our Capabilities" },
  { href: "/products", label: "Products" },
  { href: "/global-trade", label: "Global Trade" },
  { href: "/contact", label: "Contact" },
] as const

export const capabilities = [
  {
    number: "01",
    title: "Wholesale Distribution",
    href: "/capabilities#wholesale-distribution",
    summary: "Supporting commercial buyers through product sourcing, bulk supply and distribution opportunities.",
    detail:
      "Raz Global Supply works with businesses that buy in volume. The focus is practical supply: understanding a requirement, identifying suitable product opportunities, and coordinating a commercial relationship that can grow with the buyer.",
  },
  {
    number: "02",
    title: "Import & Export",
    href: "/capabilities#import-and-export",
    summary: "Connecting suppliers and businesses through international trade opportunities and cross-border commerce.",
    detail:
      "Import and export sit at the centre of the company's international outlook. Engagements are shaped around the products, destinations, and commercial terms a partner actually needs, rather than a fixed trade lane.",
  },
  {
    number: "03",
    title: "Global Sourcing & Procurement",
    href: "/capabilities#global-sourcing",
    summary: "Identifying product opportunities and developing sourcing relationships that support commercial requirements.",
    detail:
      "Sourcing begins with the requirement. Raz Global Supply looks for manufacturers, distributors, and supply partners whose products can support a buyer's specification, quantity, and market plans.",
  },
  {
    number: "04",
    title: "E-commerce",
    href: "/capabilities#ecommerce",
    summary: "Expanding product accessibility through digital commerce and a flexible online product catalogue.",
    detail:
      "The digital catalogue is built to carry published products as the range develops. Items can be offered at a public price or held for quotation when the commercial terms need to be agreed directly.",
  },
] as const

export const principles = [
  {
    number: "01",
    title: "Business-first relationships",
    text: "Every conversation starts with the commercial requirement: what is needed, in what quantity, and for which market.",
  },
  {
    number: "02",
    title: "Adaptable product sourcing",
    text: "The supply base is not tied to a single category. New products and industries can be added as genuine opportunities are confirmed.",
  },
  {
    number: "03",
    title: "Long-term international outlook",
    text: "The company is based in North America and is organised to pursue commercial relationships across markets.",
  },
] as const

export const processSteps = [
  {
    number: "01",
    title: "Understand the requirement",
    text: "Clarify the product, quantity, destination, and commercial context before a supply path is proposed.",
  },
  {
    number: "02",
    title: "Identify sourcing opportunities",
    text: "Look for suitable products and supply relationships that can meet the stated requirement.",
  },
  {
    number: "03",
    title: "Coordinate supply and trade",
    text: "Align the commercial terms and the movement of goods for the opportunity being discussed.",
  },
  {
    number: "04",
    title: "Support the commercial relationship",
    text: "Continue the conversation as repeat supply, new categories, or further markets become relevant.",
  },
] as const

export const pathways = [
  {
    title: "Wholesale buyers",
    text: "Discuss bulk supply, product availability, and a purchasing relationship.",
    href: "/request-a-quote?type=wholesale",
    cta: "Request a quote",
  },
  {
    title: "Suppliers",
    text: "Introduce a manufacturing, distribution, or product supply capability.",
    href: "/supplier-partnership",
    cta: "Propose a supply line",
  },
  {
    title: "Business partners",
    text: "Explore import, export, procurement, or another commercial collaboration.",
    href: "/contact?topic=partnership",
    cta: "Start a conversation",
  },
] as const

export const enquiryTypes = [
  { value: "wholesale", label: "Wholesale distribution" },
  { value: "import-export", label: "Import and export" },
  { value: "sourcing", label: "Sourcing and procurement" },
  { value: "ecommerce", label: "E-commerce" },
  { value: "partnership", label: "Commercial partnership" },
  { value: "general", label: "General enquiry" },
  { value: "other", label: "Other" },
] as const

export const about = {
  title: "Global Sourcing, Reliable Supply, Lasting Partnerships.",
  lede: "Connecting businesses, products, and markets through quality, integrity, and dependable commercial relationships.",
  who: [
    "Raz Global Supply is a U.S.-based company focused on domestic and international sourcing, wholesale, and distribution. Based in Illinois, our primary market focus is the United States and Canada.",
    "We believe successful commerce begins with quality products, dependable supply, and strong business relationships. Our diversified business approach allows us to pursue commercial opportunities across a broad range of products and markets without being limited to a single industry.",
    "We recognize the importance of both domestic and international supply relationships in meeting the evolving needs of businesses and consumers.",
    "At Raz Global Supply, we value straightforward communication, sound business practices, and relationships built on mutual trust. These principles form the foundation of how we conduct business.",
  ],
  work: [
    {
      title: "Domestic & International Sourcing",
      text: "Our sourcing focus extends across domestic and international markets. We place importance on product quality, consistency, functionality, and commercial value while recognizing the need for dependable supply relationships.",
    },
    {
      title: "Wholesale & Distribution",
      text: "Our wholesale and distribution activities focus on connecting products with commercial and consumer markets across North America. We recognize that different markets and businesses have different requirements, and we approach commercial opportunities with flexibility and a commitment to delivering value.",
    },
    {
      title: "Commercial Partnerships",
      text: "We welcome opportunities to collaborate with manufacturers, suppliers, brand owners, distributors, retailers, and other commercial organizations. Our approach to partnerships is built on professional communication, mutual respect, and shared commercial objectives. We believe lasting business relationships create greater value than individual transactions.",
    },
  ],
  mission:
    "To connect quality products with market opportunities through responsible sourcing, dependable supply, and strong commercial partnerships.",
  missionNote:
    "We are committed to creating meaningful value for our customers and business partners while maintaining high standards of integrity, professionalism, and accountability.",
  vision:
    "To be a trusted name in sourcing, wholesale, and distribution, recognized for quality, reliability, responsible business practices, and lasting commercial relationships across diverse markets.",
  values: [
    {
      title: "Integrity",
      text: "We conduct business with honesty, transparency, and accountability. We believe trust is earned through actions and consistency.",
    },
    {
      title: "Quality",
      text: "We recognize that product quality and consistency are fundamental to customer satisfaction and long-term business success.",
    },
    {
      title: "Reliability",
      text: "We value clear communication, responsible planning, and honoring our business commitments.",
    },
    {
      title: "Partnership",
      text: "We believe successful business relationships are built on mutual respect, cooperation, and shared value.",
    },
    {
      title: "Adaptability",
      text: "We embrace changing market conditions and new commercial opportunities while maintaining a disciplined approach to business.",
    },
  ],
  marketTitle: "Global Perspective. North American Focus.",
  market: [
    "Based in the United States, Raz Global Supply maintains a primary commercial focus on the United States and Canada.",
    "We recognize the importance of both domestic and international commerce in today's interconnected marketplace. Regional suppliers and global manufacturers each bring unique capabilities and opportunities to the supply chain.",
    "Our approach combines a global sourcing perspective with a clear understanding of North American market needs, creating opportunities for meaningful commercial relationships across geographical boundaries.",
  ],
  commitmentIntro: [
    "We believe doing business well means more than offering competitive products and pricing. It means communicating clearly, respecting commitments, and maintaining professional standards throughout every business relationship.",
    "At Raz Global Supply, we are committed to:",
  ],
  commitments: [
    "Responsible sourcing and business practices.",
    "Product quality and consistency.",
    "Professional and transparent communication.",
    "Respect for applicable regulatory and commercial requirements.",
    "Long-term, mutually beneficial business relationships.",
  ],
  commitmentClose: "These commitments guide our approach to commerce and the relationships we establish with our business partners.",
  connectTitle: "Let's Connect",
  connect: [
    "Strong business relationships begin with a conversation.",
    "Whether you are a manufacturer, supplier, brand owner, distributor, retailer, or business seeking new commercial opportunities, we welcome the opportunity to connect.",
  ],
} as const
