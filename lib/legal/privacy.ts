import type { LegalDoc } from "./types";

// Source: privacy.html (Last updated: 23 November 2026).
export const privacy: LegalDoc = {
  slug: "privacy",
  shortTitle: "Privacy Policy",
  title: "Ridons Privacy Policy",
  subtitle: "For passengers and riders",
  description:
    "Privacy Policy for Ridons, the moto-taxi app by Aivize Labs Ltd, Kigali.",
  effectiveDate: "23 November 2026",
  lastUpdated: "23 November 2026",
  summaryTitle: "The short version",
  summary: [
    "We collect only what we need to give you a safe ride.",
    "We never sell your data. We do not show ads.",
    "Riders: your trip record is yours. We share it only if you say yes.",
    "The app asks your permission before it uses your location in the background, your camera for a selfie check, or shares your record.",
    "You can see, correct or delete your data at any time, in the app or on this website.",
  ],
  sections: [
    {
      id: "who",
      title: "Who we are",
      blocks: [
        {
          type: "note",
          text: "**Registered data controller.** Aivize Labs Ltd is registered with the National Cyber Security Authority (NCSA), Data Protection and Privacy Office, as a **Data Controller** under Law N° 058/2021 of 13/10/2021 on the protection of personal data and privacy. Registration number: **001/0018/1126** · Issued: 4 November 2026 · Valid until: 3 November 2028",
        },
        {
          type: "p",
          text: 'Ridons is run by **Aivize Labs Ltd** (TIN 150381415), KG 24 Ave, Gasabo, Kigali, Rwanda. This policy covers the Ridons passenger app, the Ridons rider app, our admin portal and ridons.com. We decide how your data is used, so the law calls us the "data controller".',
        },
        {
          type: "ul",
          items: [
            "**NCSA registration:** registered as a Data Controller with the National Cyber Security Authority, registration number 001/0018/1126, valid until 3 November 2028.",
            '**Data Protection Officer:** Joyeux Shalom Uwoyatoranije. Write to {{contact@ridons.com|mailto:contact@ridons.com?subject=Privacy}} with "Privacy" in the subject line.',
            "**Where to find this policy:** in both apps under Settings, then Privacy, and at {{ridons.com/privacy|/legal/privacy}}.",
          ],
        },
        {
          type: "p",
          text: "Ridons is in its pilot phase. We are working with the Rwanda Utilities Regulatory Authority (RURA) toward our operating licence.",
        },
        {
          type: "p",
          text: "**Who this policy covers:** passengers, riders, people applying to become riders, trusted contacts that users add in the app, and visitors to ridons.com. It does not cover other organisations you meet through Ridons, such as a mobile-money company, a cooperative, a bank or an insurer. Their own privacy notices apply to them.",
        },
      ],
    },
    {
      id: "collect",
      title: "What we collect, why, and our legal reason",
      blocks: [
        {
          type: "p",
          text: "The law says we must have a legal reason for every use of your data:",
        },
        {
          type: "ul",
          items: [
            "**Contract:** we need it to give you the service.",
            "**Legal duty:** the law or RURA requires it.",
            "**Consent:** you said yes. You can take it back at any time.",
            "**Fair interest:** we have a fair reason, and it does not override your rights.",
            "**Protecting life:** someone's life or health is at risk.",
          ],
        },
        { type: "h3", text: "From everyone" },
        {
          type: "table",
          head: ["What we collect", "Why", "Legal reason"],
          rows: [
            ["Name, phone number, language. Photo and email if you add them.", "To open and secure your account", "Contract"],
            [
              "Trips: pickup, destination, route, times, offers, agreed price, start code, receipts",
              "To match you, record the price and give you receipts",
              "Contract",
            ],
            ["Your precise location (see {{section 4|#location}})", "To match you, guide the trip and keep it safe", "Contract; protecting life"],
            [
              "Payments: mobile-money number, transaction references, refunds, commission, payouts. We do not store card numbers.",
              "To take and send money and keep accounts",
              "Contract; legal duty (tax and accounting)",
            ],
            [
              "Safety: SOS alerts, trip-sharing links, names and numbers of trusted contacts",
              "To get help quickly",
              "Protecting life; contract",
            ],
            ["Messages and calls made through the app, if you use them", "So rider and passenger can find each other", "Contract"],
            [
              "Support: your messages, emails and complaints. Recordings of support calls. We tell you at the start of every recorded call, and you can ask us not to record it.",
              "To help you, solve complaints and check the quality of our help",
              "Contract; legal duty (complaints); fair interest (recordings)",
            ],
            ["Ratings and comments", "To keep standards high", "Fair interest"],
            ["Signs of fraud, such as fake accounts, fake GPS or false trips", "To stop fraud and misuse", "Fair interest; legal duty"],
            [
              "Phone model, operating system, app version, IP address, crash reports, app performance data, which screens you use, and a notification token so we can send you ride updates",
              "To fix faults, protect the app and improve it",
              "Fair interest",
            ],
            ["Anything RURA or another authority is entitled to ask for", "To follow the law", "Legal duty"],
            ["Your contact details and notification choices", "To send you news and offers. Optional.", "Consent"],
            ["Answers to pilot surveys. Optional.", "To learn whether Ridons helps riders", "Consent"],
          ],
        },
        { type: "h3", text: "From riders, also" },
        {
          type: "table",
          head: ["What we collect", "Why", "Legal reason"],
          rows: [
            [
              "National ID, driving licence, RURA permit, insurance, cooperative membership, motorcycle details, mobile-money number",
              "To check you may legally carry passengers, and to pay you",
              "Legal duty; contract",
            ],
            [
              "A live selfie matched to your ID photo. A background check, where the law allows.",
              "To confirm you are who you say you are and to protect passengers",
              "Consent; legal duty (sensitive data, see {{section 3|#sensitive}})",
            ],
            ["Earnings, commission and payouts", "To pay you and build your record", "Contract"],
            [
              "Your record, shared with a bank, insurer or saving scheme (see {{section 5|#record}})",
              "To help you get finance, savings or cover",
              "Consent, each time",
            ],
          ],
        },
        { type: "h3", text: "Permissions the apps ask for" },
        {
          type: "p",
          text: 'Your phone asks you before the app can use any of these. Before the bigger ones (background location and the selfie check), the app first shows its own screen explaining what it collects and why, and you choose "Allow" or "Not now".',
        },
        {
          type: "ul",
          items: [
            "**Location:** to find and guide rides. Rider app: also in the background while you are online ({{section 4|#location}}).",
            "**Camera:** for your profile photo and, for riders, photos of documents and the live selfie.",
            "**Photos and files:** only the picture or document you choose to upload.",
            "**Microphone:** only for calls made through the app, if you use them.",
            "**Notifications:** for ride updates, receipts and safety alerts.",
          ],
        },
        { type: "h3", text: "What we do not collect" },
        {
          type: "p",
          text: "We do not read your SMS messages, call log, contact list or the list of other apps on your phone. To add a trusted contact you pick one person from your phone's contact picker; we do not upload your address book. We do not collect your phone's IMEI, SIM serial number or advertising ID, and we do not use your data for advertising.",
        },
        { type: "h3", text: "Where we get your data" },
        {
          type: "p",
          text: "Mostly from you. Also from your phone (location, device), from the other person on your trip (ratings, reports), from the person who booked a ride for you (your name and phone number), and for riders from your cooperative and from an identity-verification provider, where we use one.",
        },
        { type: "h3", text: "What if you do not give it?" },
        {
          type: "p",
          text: "Some data is a must. Without your name, phone number and location we cannot give you a ride. Without valid documents and the identity check a rider cannot join. Your photo, email, marketing choices and survey answers are optional.",
        },
      ],
    },
    {
      id: "sensitive",
      title: "Sensitive data",
      blocks: [
        {
          type: "p",
          text: 'Your selfie match is biometric data. A background check can show criminal records. The law treats both as sensitive. Before we collect them, the rider app shows a separate screen explaining what we check and why, and asks you to tap "I agree". We use them only to check riders. We keep them separate from other data, encrypted, and very few staff can see them. We do not share them, except with an identity-verification provider acting for us, or where the law requires.',
        },
      ],
    },
    {
      id: "location",
      title: "Your location",
      blocks: [
        {
          type: "ul",
          items: [
            "**Passengers:** we use your location while the Ridons app is open on your screen, to find your pickup point and show your trip. We do not collect it when the app is closed or in the background.",
            '**Riders:** before asking for location permission, the rider app shows this notice: "Ridons Rider collects location data to show you nearby ride requests, guide your trips and share your position with your passenger and our safety team, even when the app is closed or not in use, while you are online." When you go offline, collection stops.',
            "You can turn location off in your phone settings at any time. Booking and riding will then not work.",
          ],
        },
      ],
    },
    {
      id: "record",
      title: "A rider's record",
      blocks: [
        {
          type: "p",
          text: "Every trip you finish adds to your record: the trip, the price, how it was paid and our commission.",
        },
        {
          type: "ul",
          items: [
            "You can see it and download it at any time while you have an account.",
            "Nobody outside Ridons sees it unless you agree, the law says so, or someone's life is in danger.",
            "If a bank, insurer or saving scheme works with us, the app asks you first, on its own screen. We tell you who, what will be shared, why and for how long. You can say no.",
            "You can take your consent back in the app. We then stop sharing. What was already shared stays with that organisation, under its own privacy notice.",
            "Your record is not a credit score. The organisation decides for itself. Ridons never promises a loan, insurance or income.",
            "We never sell your record. We may publish figures that cannot identify anyone, like average trips per day across all riders.",
          ],
        },
      ],
    },
    {
      id: "share",
      title: "Who we share your data with",
      blocks: [
        {
          type: "ul",
          items: [
            "**The other person on your trip.** Passengers see the rider's first name, photo, plate number, rating and live position. Riders see the passenger's first name, rating, pickup and destination. If you call each other, the other person may see your phone number.",
            "**Companies that help us run Ridons (service providers), including tools built into our apps.** They work only on our instructions, under written agreements, and may not use your data for themselves. They include: our software developer and technical support provider, Getech Solutions (Kigali); cloud hosting and data storage; push notifications; maps and route calculation; SMS and sign-in codes; crash reporting and app performance; identity verification for riders, where we use it (if a provider uses automated face matching, a person on our team reviews any failed match); and mobile-money operators (MTN MoMo and Airtel Money), to process payments. You can ask us for the current list of these companies by writing to {{contact@ridons.com|mailto:contact@ridons.com?subject=Privacy}}.",
            "**RURA and other authorities,** when the law or our licence requires it.",
            "**Police, ambulance and other emergency services,** when you press SOS, when someone may be in danger, or when the law requires it.",
            "**Insurers,** to handle a claim after an accident.",
            "**Your trusted contacts,** when you share a trip or press SOS.",
            "**Banks, insurers or saving schemes,** only for riders, only after you agree each time ({{section 5|#record}}).",
            "**An independent evaluator,** for the pilot. They get data without names or phone numbers.",
            "**A new owner,** if Ridons is ever sold or merged. They must follow this policy, and we will tell you first.",
          ],
        },
        {
          type: "p",
          text: "We do not sell your data. We do not share it with advertisers.",
        },
      ],
    },
    {
      id: "storage",
      title: "Where your data is stored",
      blocks: [
        {
          type: "p",
          text: "We store your data on secure servers. Rwandan law lets us store or send personal data outside Rwanda only with authorisation from NCSA. Where a service provider stores or processes data outside Rwanda, we do so only as NCSA allows, and we protect the data with written contracts and security measures. We will update this section if where we store your data changes.",
        },
      ],
    },
    {
      id: "retention",
      title: "How long we keep your data",
      blocks: [
        {
          type: "table",
          head: ["Data", "While you have an account", "After you delete your account"],
          rows: [
            ["Name, phone, photo, email, settings", "Kept", "Deleted within 30 days"],
            ["Exact location points", "90 days, then only a route summary", "Deleted within 30 days"],
            ["In-app messages", "3 months after the trip", "Deleted within 30 days"],
            ["Support call recordings", "90 days", "Deleted within 30 days"],
            ["Marketing choices and survey answers", "Until you take consent back; surveys until the study ends", "Deleted or made anonymous within 30 days"],
            ["Trip, payment and commission records", "Kept", "Kept for 10 years, as the tax procedures law (Law N° 020/2023) requires, then deleted"],
            ["Rider documents, selfie and background check", "Kept while you ride with us", "Kept for 2 years to answer safety complaints and regulator checks, then deleted"],
            ["SOS alerts and accident reports", "Until the matter is closed", "Kept 5 years after the matter is closed, for safety and legal claims"],
            ["Complaints and support records", "3 years", "Kept 3 years, to show how complaints were handled"],
            ["Fraud and safety flags", "Kept", "Kept 2 years, to stop the same fraud or abuse happening again"],
            ["Records of your consent", "While it is active", "Kept 5 years as proof"],
            ["Commission a rider still owes", "Kept", "Kept only until it is settled"],
          ],
        },
        {
          type: "p",
          text: "Anything we keep after deletion is used only for the reason shown and is not used to run your account. If a complaint, dispute or the law needs us to keep something longer, we keep it only as long as needed.",
        },
      ],
    },
    {
      id: "security",
      title: "How we protect your data",
      blocks: [
        {
          type: "p",
          text: "We encrypt data when it travels (HTTPS/TLS) and when it is stored. Staff see only what their job needs. Our admin portal needs a second step to log in. We keep logs of who looked at what, back up our systems and test our security regularly.",
        },
        {
          type: "p",
          text: "If a breach puts your data at risk, we tell NCSA within 48 hours. Once we are licensed, we also tell RURA within 24 hours of a serious incident. If the risk to you is high, we tell you without delay.",
        },
      ],
    },
    {
      id: "automated",
      title: "Decisions made by the app",
      blocks: [
        {
          type: "p",
          text: "The app works out the reference price, decides which riders see an offer, flags possible fraud and pauses a rider whose document has expired. It does not use your sex, religion, ethnicity or disability. A person checks every fraud flag and every low-rating case before any lasting step. The app never closes an account for good on its own, except where we must act at once to protect someone's safety or stop fraud. You can ask how a decision about you was made and ask a person to look at it again.",
        },
      ],
    },
    {
      id: "rights",
      title: "Your rights",
      blocks: [
        { type: "p", text: "Under Law N° 058/2021 you can:" },
        {
          type: "ul",
          items: [
            "know how your data is used (this policy);",
            "see the data we hold about you and get a copy;",
            "correct data that is wrong;",
            "ask us to delete your data when we have no good reason to keep it;",
            "ask us to limit how we use your data;",
            "object to uses based on our fair interest, and to marketing;",
            "take back any consent you gave, in Settings, then Privacy;",
            "ask for a person to review an automated decision;",
            "riders: download your trip and earnings record in a common format, to take to another platform or bank;",
            "complain to NCSA.",
          ],
        },
        {
          type: "p",
          text: "**How:** go to Settings, then Privacy in the app, or write to {{contact@ridons.com|mailto:contact@ridons.com?subject=Privacy}}. We may ask you to prove who you are. We reply within 30 days. It is free.",
        },
        { type: "h3", text: "Deleting your account and data" },
        { type: "p", text: "This works for passengers and riders:" },
        {
          type: "ul",
          items: [
            "**In the app:** Settings, then Account, then Delete account.",
            "**On the web, without the app:** follow the steps at {{ridons.com/delete-account|/legal/delete-account}}.",
          ],
        },
        {
          type: "p",
          text: "We delete your account and personal data within 30 days, except what {{section 8|#retention}} says we must keep, for the reasons shown there. Riders: download your record first if you want it, because it is deleted with your account. Money you owe us, or we owe you, does not stop the deletion; we keep only the record needed to settle it. Pausing, logging out or deactivating an account is not deletion.",
        },
      ],
    },
    {
      id: "children",
      title: "Children",
      blocks: [
        {
          type: "p",
          text: "You must be 18 or older to have a Ridons account. The apps are not made for children. A parent or guardian can book a ride for a child. We collect nothing about a child beyond what that booking needs.",
        },
      ],
    },
    {
      id: "cookies",
      title: "Our website and cookies",
      blocks: [
        {
          type: "p",
          text: "ridons.com uses cookies that the site needs to work. If you accept them, we also use analytics cookies to see how the site is used. You can refuse non-essential cookies in the cookie banner or in your browser. We do not use advertising cookies or trackers on the website or in the apps.",
        },
      ],
    },
    {
      id: "changes",
      title: "Changes to this policy",
      blocks: [
        {
          type: "p",
          text: "If we make an important change, we tell you in the app and by SMS 30 days before it starts. If a change means we want to use your data in a new way, we ask for your permission again in the app. The date at the top shows the latest update.",
        },
      ],
    },
    {
      id: "contact",
      title: "Contact and complaints",
      blocks: [
        {
          type: "p",
          text: "Data Protection Officer, Aivize Labs Ltd (Ridons), KG 24 Ave, Gasabo, Kigali, Rwanda · Email: {{contact@ridons.com|mailto:contact@ridons.com?subject=Privacy}} · Phone / WhatsApp: {{+250 789 914 381|tel:+250789914381}}",
        },
        {
          type: "p",
          text: "If we do not solve your problem, you can complain to the National Cyber Security Authority (NCSA), Data Protection and Privacy Office.",
        },
        {
          type: "p",
          text: "If you would like this policy explained in Kinyarwanda, contact us and we will help.",
        },
      ],
    },
  ],
};