export type LegalDocument = {
  title: string
  description: string
  path: string
  sections: { heading: string; paragraphs: string[] }[]
}

export const legalDocuments: Record<string, LegalDocument> = {
  privacy: {
    title: "Privacy Policy",
    description: "How Raz Global Supply handles information submitted through this website.",
    path: "/privacy-policy",
    sections: [
      {
        heading: "Information we collect",
        paragraphs: [
          "The website collects the details a visitor submits through an enquiry or checkout form, together with the technical data required to operate the site securely.",
          "Typical enquiry fields are name, business name, email address, country, and the message itself. Checkout, when it is enabled, also collects billing and shipping details needed to record an order.",
        ],
      },
      {
        heading: "How information is used",
        paragraphs: [
          "Submitted details are stored so the company can respond to the enquiry or fulfil a confirmed order. They are not sold.",
          "Email notification is sent when an email provider has been configured. If that configuration is missing, the submission can still be stored.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [
          "For privacy questions, contact Raz Global Supply at info@razglobalsupply.com.",
        ],
      },
    ],
  },
  terms: {
    title: "Terms and Conditions",
    description: "Terms for using the Raz Global Supply website.",
    path: "/terms",
    sections: [
      {
        heading: "Use of this website",
        paragraphs: [
          "These terms describe how the website is intended to operate. A wholesale, sourcing, or commercial relationship is formed only when Raz Global Supply confirms it in writing.",
        ],
      },
      {
        heading: "Catalogue and product information",
        paragraphs: [
          "Published products with a public price may be added to a cart when commerce is configured. Product information without a public price is available by contacting the company.",
          "Prices, availability, and minimum quantities shown on the website are checked again before an order is created.",
        ],
      },
      {
        heading: "Payments",
        paragraphs: [
          "Paid checkout remains unavailable until a payment account, currency, shipping rule, and tax rule are configured. An order is not marked paid unless the payment provider confirms the payment.",
        ],
      },
    ],
  },
  shipping: {
    title: "Shipping and Returns",
    description: "Shipping and returns information for Raz Global Supply.",
    path: "/shipping-returns",
    sections: [
      {
        heading: "Shipping",
        paragraphs: [
          "Destinations and timing are discussed for each confirmed commercial arrangement.",
          "A flat shipping amount and a tax rate can be configured for direct online checkout. Until those values are set, paid checkout stays closed.",
        ],
      },
      {
        heading: "Returns and refunds",
        paragraphs: [
          "Returns and refunds are handled according to the terms confirmed for each commercial arrangement. Contact the company for the applicable process.",
        ],
      },
    ],
  },
}
