export type LegalDocument = {
  title: string
  description: string
  path: string
  notice: string
  sections: { heading: string; paragraphs: string[] }[]
}

const notice =
  "This page is a draft framework for owner review. It is not an approved legal policy. Raz Global Supply has not yet provided its registered jurisdiction, address, or operating terms, and this text does not claim legal compliance."

export const legalDocuments: Record<string, LegalDocument> = {
  privacy: {
    title: "Privacy Policy",
    description: "Draft privacy notice for Raz Global Supply. Pending owner review before it is treated as a published policy.",
    path: "/privacy-policy",
    notice,
    sections: [
      {
        heading: "What this draft covers",
        paragraphs: [
          "The website collects only the details a visitor submits through an enquiry, supplier, quote, or checkout form, together with the technical data required to operate the site securely.",
          "Typical enquiry fields are name, business name, email address, country, and the message itself. Checkout, when it is enabled, also collects billing and shipping details needed to record an order.",
        ],
      },
      {
        heading: "How information is used",
        paragraphs: [
          "Submitted details are stored so the company can respond to the enquiry or fulfil a confirmed order. They are not sold.",
          "Email notification is sent only when an email provider has been configured. If that configuration is missing, the submission can still be stored and the website says so.",
        ],
      },
      {
        heading: "What still needs an owner decision",
        paragraphs: [
          "The registered company, jurisdiction, retention period, lawful basis, and any third-party processors must be confirmed before this draft is treated as the company's privacy policy.",
          "No analytics or advertising scripts are installed. A production domain, contact email, and data-processing arrangements should be added by the owner before launch.",
        ],
      },
    ],
  },
  terms: {
    title: "Terms and Conditions",
    description: "Draft terms for Raz Global Supply. Pending owner review and jurisdiction-specific legal approval.",
    path: "/terms",
    notice,
    sections: [
      {
        heading: "Status of these terms",
        paragraphs: [
          "These terms describe how the website is intended to operate. They are not a substitute for reviewed commercial terms, and they do not create a confirmed supply contract by themselves.",
          "A wholesale, sourcing, or trading relationship is formed only when Raz Global Supply confirms it in writing.",
        ],
      },
      {
        heading: "Catalogue and quotations",
        paragraphs: [
          "Published products with a public price may be added to a cart when commerce is configured. Products without a public price are offered through a request for quotation.",
          "Prices, availability, and minimum quantities shown on the website are checked again on the server before an order is created. The company does not publish products, prices, or stock that have not been entered by an authorised administrator.",
        ],
      },
      {
        heading: "Payments",
        paragraphs: [
          "Paid checkout remains unavailable until a payment account, currency, shipping rule, and tax rule are configured. An order is not marked paid unless the payment provider confirms the payment.",
          "Governing law, limitation of liability, and the company's registered contracting entity must be inserted by the owner before these terms are published as binding.",
        ],
      },
    ],
  },
  shipping: {
    title: "Shipping and Returns",
    description: "Draft shipping and returns framework. No shipping promise is active until the owner confirms the operating policy.",
    path: "/shipping-returns",
    notice,
    sections: [
      {
        heading: "Shipping",
        paragraphs: [
          "Raz Global Supply has not published a general shipping schedule, carrier list, or delivery promise. Destinations and timing are discussed for each confirmed commercial arrangement.",
          "A flat shipping amount and a tax rate can be configured for direct online checkout. Until those values are set, paid checkout stays closed.",
        ],
      },
      {
        heading: "Returns and refunds",
        paragraphs: [
          "A returns and refund process has not been confirmed. Do not treat this page as a promise that goods can be returned, exchanged, or refunded on particular terms.",
          "The owner should add the applicable process, time limits, and any exceptions for wholesale or made-to-order supply before transactions are enabled.",
        ],
      },
    ],
  },
}
