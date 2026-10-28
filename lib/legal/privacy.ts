import type { LegalDoc } from "./types";

// Source: "01 – Ridons Privacy Policy (Passengers & Riders) – DRAFT v2" (15 October 2026).
export const privacy: LegalDoc = {
  slug: "privacy",
  shortTitle: "Privacy Policy",
  title: "Ridons Privacy Policy",
  subtitle: "For passengers and riders",
  description:
    "How Ridons collects, uses, shares and protects personal data of passengers and moto-taxi riders in Rwanda, and how to use your rights.",
  effectiveDate: "[date]",
  lastUpdated: "[date]",
  summaryTitle: "In short",
  summary: [
    "We collect only what we need to connect passengers with verified moto-taxi riders, keep trips safe, process payments and meet our duties to RURA.",
    "We collect your location while you book or ride (passengers) and while you are online (riders). Go offline and rider location tracking stops.",
    "We never sell your personal data.",
    "Riders can choose to share their verified trip and earnings record with savings, insurance or finance partners. This is always optional and you can stop at any time.",
    "You can see, correct, download or delete your data. Write to [privacy@ridons.com].",
  ],
  sections: [
    {
      id: "who-we-are",
      title: "Who we are",
      blocks: [
        {
          type: "p",
          text: 'Ridons is a ride-hailing app built in Kigali that connects passengers with independent moto-taxi riders (motari). Ridons is operated by [Company legal name], a company registered in Rwanda under company code [code], with its office at KG 24 St, Kigali, Rwanda ("Ridons", "we", "us"). Ridons is [authorised / licensed] by the Rwanda Utilities Regulatory Authority (RURA) under [authorisation number].',
        },
        {
          type: "p",
          text: "We are the data controller for personal data processed through the Ridons passenger app, rider app, website (ridons.com) and admin portal. We are registered as a data controller with the National Cyber Security Authority (NCSA) under [registration number].",
        },
        { type: "p", text: "**Data Protection Officer:** [name] · [privacy@ridons.com] · [phone]" },
      ],
    },
    {
      id: "who-this-policy-covers",
      title: "Who this policy covers",
      blocks: [
        {
          type: "ul",
          items: [
            "**Passengers** – people who book or take rides through the Ridons app, including anyone a passenger books for.",
            "**Riders** – moto-taxi riders who apply to join, are active on, or have left Ridons.",
            "**Trusted contacts** – people a user chooses to share trips with or to be contacted in an emergency.",
            "**Website visitors** and waitlist sign-ups on ridons.com.",
          ],
        },
        {
          type: "p",
          text: "This policy should be read together with the {{Passenger Terms of Use|/legal/terms-passengers}} and the {{Rider Terms of Use|/legal/terms-riders}}.",
        },
      ],
    },
    {
      id: "data-we-collect",
      title: "Data we collect",
      blocks: [
        { type: "h3", text: "3.1 Passengers" },
        {
          type: "table",
          head: ["Category", "Examples", "Required?"],
          rows: [
            ["Account data", "Name, phone number (verified by one-time code), language, profile photo", "Name and phone: yes. Photo: optional"],
            [
              "Trip data",
              "Pickup and destination, route, times, reference fare, your offers, the rider's counter-offer, agreed fare, cancellations, receipts",
              "Yes, to provide the service",
            ],
            [
              "Location",
              "Precise location while the app is open to book, and during your trip",
              "Yes while booking and riding; you can enter a pickup point manually",
            ],
            [
              "Payment data",
              "Payment method chosen (cash, MTN MoMo, Airtel Money), mobile money transaction reference and status. We do not store your mobile money PIN.",
              "Yes, for paid trips",
            ],
            [
              "Safety data",
              "Trusted contacts, SOS alerts, trip-sharing links, incident reports, assistance needs you tell us about (for example, you need help getting on the moto)",
              "Optional, except incident records",
            ],
            [
              "Communications",
              "Messages and masked calls between you and the rider, messages to our support team, complaint records",
              "Yes when you use these features",
            ],
            ["Ratings and feedback", "Ratings and comments you give and receive", "Optional to give"],
          ],
        },
        { type: "h3", text: "3.2 Riders" },
        {
          type: "table",
          head: ["Category", "Examples", "Required?"],
          rows: [
            [
              "Identity and contact",
              "Full name, phone number, national ID number and copy, date of birth, photo, live selfie, cooperative membership, emergency contact",
              "Yes",
            ],
            [
              "Licences and vehicle",
              "Driving licence (category A), RURA motorcycle authorisation, insurance certificate, plate number, motorcycle photo, inspection record",
              "Yes (required by RURA, Art 14)",
            ],
            ["Background check", "Criminal record certificate result, where permitted by law", "Yes, where the law allows it"],
            [
              "Location",
              "Precise location while you are online in the rider app, including when the app runs in the background, and during trips",
              "Yes while online. Going offline stops collection.",
            ],
            [
              "Trip and performance",
              "Offers accepted or declined, counter-offers, trips, cancellations, ratings, complaints, safety incidents, training attendance",
              "Yes",
            ],
            ["Earnings and payouts", "Fares, 8% commission, cash-commission balance, payout mobile money number, TIN where applicable", "Yes"],
            [
              "Financial-inclusion data",
              "Your choice to connect partners (e.g. Ejo Heza, insurers, savings groups) and what you agree to share",
              "Optional – only with your consent",
            ],
          ],
        },
        { type: "h3", text: "3.3 Collected automatically from all users" },
        {
          type: "p",
          text: "Device model, operating system, app version, language, IP address, crash and error logs, and how you use app features. We use this to keep the service secure, prevent fraud and fix problems. The ridons.com website uses only the cookies listed in {{section 14|#website-waitlist-and-cookies}}.",
        },
        { type: "h3", text: "3.4 From other sources" },
        {
          type: "ul",
          items: [
            "**Other users** – ratings, comments and complaints about you.",
            "**Government and regulators** – identity verification through [NIDA / Irembo] where available, and confirmation of licences or authorisations from RURA or Rwanda National Police.",
            "**Insurers and mobile money providers** – policy validity, payment confirmations and refunds.",
            "**Police or emergency services** – information about an incident on a Ridons trip.",
          ],
        },
      ],
    },
    {
      id: "why-we-use-your-data",
      title: "Why we use your data and our legal basis",
      blocks: [
        {
          type: "table",
          head: ["Purpose", "Data used", "Legal basis (Law No 058/2021)"],
          rows: [
            ["Create and manage your account", "Account, identity", "Performance of our contract with you"],
            ["Show reference fares, send offers to nearby riders, match and navigate trips", "Location, trip data", "Contract"],
            [
              "Verify riders before their first trip and keep checking documents",
              "Rider identity, licences, background check",
              "Legal obligation (RURA Art 14) and contract",
            ],
            [
              "Safety: SOS, live tracking, trip sharing, incident handling",
              "Location, trip, safety data",
              "Legitimate interest in safety; vital interests in an emergency",
            ],
            [
              "Payments, receipts, rider earnings statements and commission",
              "Payment, earnings",
              "Contract; legal obligation (tax and accounting)",
            ],
            ["Complaints, refunds and compensation", "Trip, communications, payment", "Contract; legal obligation (RURA Art 18)"],
            ["Detect and prevent fraud, account sharing and misuse", "Device, trip, selfie re-checks", "Legitimate interest; legal obligation"],
            ["Reports and data access for RURA and other authorities", "Trip, rider, incident, complaint data", "Legal obligation (RURA Arts 15(1)(p), 23)"],
            [
              "Improve the app and plan services (using aggregated or de-identified data where possible)",
              "Usage, trip",
              "Legitimate interest",
            ],
            [
              "Share a rider's verified record with savings, insurance or finance partners",
              "Trip count, earnings, tenure, ratings",
              "Consent – can be withdrawn at any time",
            ],
            ["Marketing messages and promotions", "Contact, language", "Consent – opt out in the app or by replying STOP"],
          ],
        },
      ],
    },
    {
      id: "your-location",
      title: "Your location",
      blocks: [
        {
          type: "ul",
          items: [
            "**Passengers:** the app uses precise location while you have it open to book a ride and during your trip. It does not track you in the background when you are not on a trip.",
            "**Riders:** the app uses precise location whenever you are online, including when the app is in the background, so that nearby passengers' offers can reach you. When you go offline, location collection stops.",
            "Live location during a trip is visible to the other person on the trip and to anyone you share the trip with.",
            "You can turn location permission off in your phone settings, but booking and accepting rides will not work without it.",
          ],
        },
      ],
    },
    {
      id: "what-other-users-see",
      title: "What other users see",
      blocks: [
        {
          type: "table",
          head: ["Before and during a trip, the passenger sees", "The rider sees"],
          rows: [
            [
              "Rider's first name, photo, plate number, motorcycle description, average rating, live location, and the agreed fare",
              "Passenger's first name, average rating, pickup point and destination, live location (after accepting) and the offer",
            ],
          ],
        },
        {
          type: "p",
          text: "Phone calls between passengers and riders go through [masked numbers / in-app calling], so neither party sees the other's real number. [If masking is not live at launch, say so here.]",
        },
        { type: "p", text: "Individual ratings and comments are never shown with the name of the person who gave them." },
      ],
    },
    {
      id: "automated-decisions-and-ratings",
      title: "Automated decisions and ratings",
      blocks: [
        {
          type: "p",
          text: "We use automated rules to calculate reference fares, decide which nearby riders see an offer, check offers stay within the allowed range, pause rider accounts when a document expires and flag possible fraud. These rules are documented and reviewed by our team.",
        },
        {
          type: "ul",
          items: [
            "No passenger or rider is permanently removed from Ridons by a computer alone. A person reviews the case and you get reasons and a chance to respond. A temporary suspension may happen straight away where needed for safety or to stop fraud (RURA Art 17(6)).",
            "You may ask us to explain an automated decision about you and to have a person review it.",
            "Low ratings lead first to support and coaching, not automatic removal.",
          ],
        },
      ],
    },
    {
      id: "who-we-share-data-with",
      title: "Who we share data with",
      blocks: [
        {
          type: "table",
          head: ["Recipient", "What and why"],
          rows: [
            ["The other person on your trip", "See {{section 6|#what-other-users-see}}"],
            ["Your trusted contacts", "Trip-sharing link and SOS alerts, only when you choose"],
            [
              "Service providers working for us",
              "Cloud hosting, maps, SMS and one-time codes, mobile money providers, customer support tools, identity checks. They may use the data only to provide their service to us, under written contracts that protect it. List: [link to B9 outsourced providers register summary]",
            ],
            [
              "RURA",
              "Regulatory reports and access to trip, rider, complaint and safety data as the regulation requires, including through a regulatory data connection",
            ],
            [
              "Police, emergency services and courts",
              "When you press SOS, when there is a safety incident, or when we receive a lawful request. We check that requests are lawful and share only what is needed.",
            ],
            ["Insurers", "To support claims after an accident on a Ridons trip"],
            ["Financial-inclusion partners (riders only)", "Only with the rider's consent – see {{section 9|#riders-verified-record}}"],
            ["Rwanda Revenue Authority and auditors", "Where required for tax and accounting"],
            ["A buyer or investor", "If Ridons is merged or sold, your data may transfer under this policy; we will tell you first"],
          ],
        },
        { type: "p", text: "**We do not sell personal data, and we do not share it with advertisers.**" },
      ],
    },
    {
      id: "riders-verified-record",
      title: "Riders: your verified record and financial inclusion",
      blocks: [
        {
          type: "p",
          text: "Every completed trip builds a verified record of your work. With your permission, Ridons can share a summary (for example, number of trips, months active, average earnings and rating) with partners such as Ejo Heza, RSSB schemes, insurers, savings groups or lenders, so you can save, get cover or apply for finance.",
        },
        {
          type: "ul",
          items: [
            "We ask you separately for each partner and show exactly what will be shared.",
            "Saying no never affects the trips you get or how we treat you.",
            "You can withdraw consent in the app at any time. Partners then receive no new data from us.",
            "Each partner handles the data under its own privacy policy once it receives it.",
          ],
        },
      ],
    },
    {
      id: "where-your-data-is-stored",
      title: "Where your data is stored",
      blocks: [
        {
          type: "p",
          text: "Your data is stored on [provider, e.g. Google Cloud / Firebase] servers located in [country / region]. [If any personal data is stored outside Rwanda: we do so only with the authorisation required under Law No 058/2021 and with safeguards such as encryption and contracts. We have notified RURA as the draft Regulation requires (Art 17(3)). Lawyer to confirm the exact wording and status of the NCSA authorisation.]",
        },
      ],
    },
    {
      id: "how-long-we-keep-data",
      title: "How long we keep data",
      blocks: [
        {
          type: "table",
          head: ["Data", "How long"],
          rows: [
            ["Trip, fare and payment records, receipts", "[5 years, or longer if RURA or tax law requires]"],
            ["Detailed GPS points from trips", "[90 days], then only the trip summary and route are kept"],
            ["Rider location while online but not on a trip", "[30 days]"],
            ["Rider verification documents", "While the account is active plus [2] years"],
            ["Complaints, safety incidents and SOS records", "[5] years, or until any legal case ends"],
            ["Masked call and chat records", "[90 days], unless needed for a complaint or incident"],
            ["Closed accounts", "Deleted or anonymised within [90] days, except records the law requires us to keep"],
          ],
        },
      ],
    },
    {
      id: "how-we-protect-your-data",
      title: "How we protect your data",
      blocks: [
        {
          type: "p",
          text: "We encrypt data in transit and at rest, limit staff access to what each role needs, require multi-factor login for the admin portal, keep audit logs of who views and changes data, back up regularly and test our security, including by an independent penetration test. Staff with access sign confidentiality agreements.",
        },
      ],
    },
    {
      id: "if-something-goes-wrong",
      title: "If something goes wrong",
      blocks: [
        {
          type: "p",
          text: "If a personal data breach happens, we will contain it, notify NCSA within [48 hours – confirm] as Law No 058/2021 requires, inform RURA within 24 hours of a serious incident (draft Regulation Art 17(4)(e)), and tell affected users without delay when the breach is likely to put them at risk, explaining what happened and what to do.",
        },
      ],
    },
    {
      id: "website-waitlist-and-cookies",
      title: "Website, waitlist and cookies",
      blocks: [
        {
          type: "p",
          text: "If you join our waitlist on ridons.com we keep your name, phone number or email and area, only to tell you when Ridons launches near you. The website uses [essential cookies only / analytics cookies with consent – confirm with developer].",
        },
      ],
    },
    {
      id: "your-rights",
      title: "Your rights",
      blocks: [
        { type: "p", text: "Under Law No 058/2021 you have the right to:" },
        {
          type: "ul",
          items: [
            "be informed about how your data is used (this policy);",
            "get a copy of your data;",
            "correct data that is wrong or incomplete;",
            "ask us to delete data we no longer need or have no legal basis to keep;",
            "object to, or ask us to restrict, certain processing;",
            "receive your data in a format you can take elsewhere (for example, a rider's trip and earnings history);",
            "not be subject to a decision based only on automated processing that significantly affects you;",
            "withdraw consent at any time, without affecting what was done before;",
            "be represented by someone you choose when exercising these rights.",
          ],
        },
        {
          type: "p",
          text: "**How:** use Settings → Privacy in the app, email [privacy@ridons.com], or visit our office. We may ask you to confirm your identity. We reply within [30] days, free of charge. If we cannot do what you ask (for example, because the law requires us to keep trip records), we will explain why.",
        },
        {
          type: "p",
          text: "**Complaints:** please contact us first. You may also complain to the National Cyber Security Authority (NCSA), [website / contact].",
        },
      ],
    },
    {
      id: "children",
      title: "Children",
      blocks: [
        {
          type: "p",
          text: "You must be 18 or older to open a Ridons account. A child may travel only on a ride booked by a parent or guardian who accepts responsibility for the trip. We do not knowingly collect data from children; if we learn a child has an account, we will close it.",
        },
      ],
    },
    {
      id: "changes-to-this-policy",
      title: "Changes to this policy",
      blocks: [
        {
          type: "p",
          text: "We will tell you in the app and by SMS at least [14] days before a material change takes effect. The date at the top shows when the policy was last updated. Earlier versions are available on request.",
        },
      ],
    },
    {
      id: "contact-us",
      title: "Contact us",
      blocks: [
        { type: "p", text: "[Company legal name], KG 24 St, Kigali, Rwanda" },
        { type: "p", text: "**Data Protection Officer:** [privacy@ridons.com] · **Support:** [support number / WhatsApp] · ridons.com" },
      ],
    },
  ],
};
