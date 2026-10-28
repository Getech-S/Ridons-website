import type { LegalDoc } from "./types";

// Source: "03 – Ridons Terms of Use – Riders (Drivers) – DRAFT v2" (15 October 2026).
export const termsRiders: LegalDoc = {
  slug: "terms-riders",
  shortTitle: "Rider Terms",
  title: "Ridons Terms of Use – Riders",
  subtitle: "Rider agreement for moto-taxi riders (motari)",
  description:
    "The Ridons rider agreement for moto-taxi riders (motari): joining and verification, commission and payouts, freedom to work elsewhere, the Rider Code of Conduct and appeals.",
  effectiveDate: "[date]",
  lastUpdated: "[date]",
  summaryTitle: "The main points",
  summary: [
    "You are your own boss. You choose when to go online and which offers to accept.",
    "Ridons takes 8% of the agreed fare on completed trips. No sign-up fee, no weekly fee, no other charges.",
    "You are free to work on other apps and take street passengers. Ridons will never penalise you for that.",
    "Keep your documents valid, carry two helmets, carry one passenger, and agree the fare in the app.",
    "No one is removed permanently without written reasons, a chance to respond, review by a person, and a right to appeal.",
    "Every trip builds a verified work record you can choose to use for savings, insurance and finance.",
  ],
  sections: [
    {
      id: "the-parties-and-our-relationship",
      title: "The parties and our relationship",
      blocks: [
        {
          type: "p",
          text: '**1.1** This agreement is between [Company legal name], KG 24 St, Kigali, Rwanda ("Ridons", "we") and you, the rider named in the rider app ("you").',
        },
        {
          type: "p",
          text: "**1.2** Ridons provides a technology platform that connects you with passengers. You provide the transport service yourself, as an independent moto-taxi operator holding your own RURA authorisation. You are not an employee of Ridons. [Lawyer to confirm wording against Law No 66/2018 regulating labour in Rwanda.]",
        },
        {
          type: "p",
          text: "**1.3** You may belong to a moto-taxi cooperative. This agreement does not change your obligations to your cooperative.",
        },
        {
          type: "p",
          text: "**1.4** You accept this agreement in the rider app [and, during the pilot, by signing a paper copy]. It applies together with the {{Ridons Privacy Policy|/legal/privacy}} and the {{Rider Code of Conduct|#rider-code-of-conduct}} in section 9.",
        },
      ],
    },
    {
      id: "who-can-ride-with-ridons",
      title: "Who can ride with Ridons",
      blocks: [
        { type: "p", text: "To join, and to stay active, you must have:" },
        {
          type: "ul",
          items: [
            "a valid Rwandan national ID (or valid residence documents) and be at least [21] years old;",
            "a valid driving licence for motorcycles (category A);",
            "a valid RURA motorcycle transport authorisation, and cooperative membership where the law requires it;",
            "valid motor insurance that covers passengers;",
            "a roadworthy motorcycle with a valid plate and inspection, registered to you or used with the owner's written permission;",
            "two approved helmets in good condition – one for you and one for the passenger;",
            "a smartphone that can run the rider app and a mobile money number in your name;",
            "a satisfactory background check, where the law allows it.",
          ],
        },
      ],
    },
    {
      id: "joining-verification-and-training",
      title: "Joining: verification and training",
      blocks: [
        {
          type: "ol",
          items: [
            "Sign up in the rider app with your phone number.",
            "Upload your documents and take a live selfie. We compare it with your ID photo [and verify through NIDA where available].",
            "Our onboarding officer checks your documents and motorcycle.",
            "Attend a free training session (about 2 hours): using the app, agreeing fares, safety and SOS, passenger care, and your earnings.",
            "Accept this agreement. Your account is approved and you can go online.",
          ],
        },
        { type: "note", text: "Ridons does not charge any fee to join or to be trained." },
      ],
    },
    {
      id: "keeping-your-documents-valid",
      title: "Keeping your documents valid",
      blocks: [
        {
          type: "p",
          text: "The app reminds you 30 days and 7 days before a document expires. Upload the new document before it expires. If a document expires, your account pauses automatically and restarts as soon as the new document is approved. We may ask you to take a new selfie from time to time to confirm it is really you riding.",
        },
      ],
    },
    {
      id: "using-the-app-and-getting-trips",
      title: "Using the app and getting trips",
      blocks: [
        {
          type: "ul",
          items: [
            "You decide when to go online and offline. There are no minimum hours.",
            "When you are online, the app shares your location so passengers' offers can reach you. Going offline stops this.",
            "You may accept an offer, ignore it, or make one counter-offer. Once the passenger chooses you, the fare is locked.",
            "Do not ask for more than the agreed fare. Route changes or extra stops need a new fare agreed in the app.",
            "How offers are shown to riders is explained in the app [e.g. based on distance to pickup]. Ridons does not give hidden priority to particular riders.",
          ],
        },
      ],
    },
    {
      id: "commission-and-how-you-are-paid",
      title: "Commission and how you are paid",
      blocks: [
        {
          type: "table",
          head: ["Item", "Rule"],
          rows: [
            ["Commission", "8% of the agreed fare on each completed trip. Example: fare RWF 1,000 → commission RWF 80 → you keep RWF 920."],
            ["Other fees", "None. No sign-up, subscription, equipment or booking fee."],
            ["Cash trips", "You collect the full fare. The 8% commission is recorded in your account and paid to Ridons [weekly by mobile money]."],
            ["Mobile money trips [once live]", "The passenger pays through the app. You receive the fare minus commission within [24 hours]."],
            ["Cancellation fees", "[None during the pilot / paid in full to you]"],
            ["Earnings statement", "Per trip, per day and per month in the app, downloadable at any time."],
            [
              "Unpaid commission",
              "If commission on cash trips is more than [RWF x] or [14 days] overdue, we will remind you and may pause new trips until it is settled. We never charge interest or penalties without notice.",
            ],
          ],
        },
        {
          type: "p",
          text: "We will give you at least [30] days' notice in the app and by SMS before any change to the commission or fees, and we will notify RURA where required. We will not reduce your earnings through hidden changes to how the app works.",
        },
      ],
    },
    {
      id: "freedom-to-work-elsewhere",
      title: "Freedom to work elsewhere",
      blocks: [
        {
          type: "p",
          text: "You are free to use other ride-hailing apps, to take street passengers and to work any hours you choose. Ridons will not suspend, downgrade or penalise you for doing so. [If Ridons issues branded vests: Ridons vests remain Ridons property. Please do not wear the Ridons vest when carrying a passenger booked on another platform, so that passengers are not misled about who is responsible for their trip. Lawyer to confirm this is consistent with Art 13(3)(e).]",
        },
      ],
    },
    {
      id: "taxes-and-your-own-costs",
      title: "Taxes and your own costs",
      blocks: [
        {
          type: "p",
          text: "You are responsible for your own fuel, maintenance, insurance, licences, phone and data, and for declaring and paying any tax on your income. Your Ridons earnings statements can help you do this. Ridons will provide records to the Rwanda Revenue Authority only where the law requires.",
        },
      ],
    },
    {
      id: "rider-code-of-conduct",
      title: "Rider Code of Conduct",
      blocks: [
        { type: "h3", text: "Safety" },
        {
          type: "ul",
          items: [
            "Follow the traffic code and speed limits. Never carry more than one passenger.",
            "Give the passenger a clean, approved helmet and make sure it is fastened before you move.",
            "Never ride under the influence of alcohol or drugs, or when you are too tired to ride safely.",
            "Do not use your phone by hand while riding. Mount it in a holder.",
            "Keep your motorcycle roadworthy: brakes, lights, tyres and mirrors.",
            "Wear your [Ridons vest / rider ID] so passengers can recognise you.",
          ],
        },
        { type: "h3", text: "Respect for passengers" },
        {
          type: "ul",
          items: [
            "Be polite and honest. Confirm the passenger's name before starting the trip.",
            "No harassment, threats, inappropriate comments or touching – ever.",
            "Do not refuse or treat a passenger differently because of their sex, ethnicity, religion, disability, age or any other protected characteristic.",
            "Help older passengers and passengers with disabilities where they ask.",
            "Do not contact a passenger after the trip except through the app about a lost item.",
          ],
        },
        { type: "h3", text: "Honesty" },
        {
          type: "ul",
          items: [
            "Use only your own account. Never let another person ride on your account.",
            "Do not arrange trips off the app to avoid commission after receiving a passenger through Ridons.",
            "Do not create fake trips, fake accounts or false complaints.",
          ],
        },
      ],
    },
    {
      id: "safety-tools-and-incidents",
      title: "Safety tools and incidents",
      blocks: [
        {
          type: "ul",
          items: [
            "Use the SOS button if you or your passenger is in danger. Our safety team calls you back within 2 minutes and can alert police (112), traffic police (113) or an ambulance (912).",
            "Report any accident, assault, threat or dangerous passenger in the app as soon as it is safe to do so.",
            "You may end a trip and ask a passenger to get off at a safe place if they threaten your safety. Report it straight away.",
            "Ridons will not retaliate against you for reporting a safety concern.",
          ],
        },
      ],
    },
    {
      id: "cancellations-by-riders",
      title: "Cancellations by riders",
      blocks: [
        {
          type: "p",
          text: "Cancel only for a good reason (for example, the passenger cannot be found after [5] minutes, a breakdown, or a safety concern), and give the reason in the app. Frequent cancellations without good reason lead to coaching and, if they continue, a temporary pause.",
        },
      ],
    },
    {
      id: "ratings-and-quality",
      title: "Ratings and quality",
      blocks: [
        {
          type: "p",
          text: "Passengers rate each trip from 1 to 5 stars. You can see your average and comments (without the passenger's name). You can also rate passengers. A low rating first leads to support and coaching, not removal. Ratings caused by things outside your control (for example, traffic or an app failure) can be removed on request.",
        },
      ],
    },
    {
      id: "warnings-suspension-deactivation-and-appeals",
      title: "Warnings, suspension, deactivation and appeals",
      blocks: [
        {
          type: "table",
          head: ["Situation", "What happens"],
          rows: [
            ["Document expired", "Automatic pause until a valid document is approved"],
            ["Low ratings or minor complaints", "Warning and coaching"],
            [
              "Serious safety complaint or suspected fraud",
              "Temporary suspension while we investigate – immediate if needed for safety. We tell you why and aim to finish within [7] days.",
            ],
            [
              "Confirmed serious misconduct, violence, fraud or account sharing",
              "Permanent deactivation, only after written reasons, your chance to respond, and a decision by a person",
            ],
          ],
        },
        {
          type: "p",
          text: "**Appeal:** within [14] days through the app, by phone on [number], or in person at our office. A different staff member reviews it and gives you a written answer within [7] days. You may bring your cooperative representative.",
        },
      ],
    },
    {
      id: "insurance-and-accidents",
      title: "Insurance and accidents",
      blocks: [
        {
          type: "p",
          text: "You must keep motor insurance covering passengers valid at all times. After an accident, get help first, then report it in the app. Ridons will support you and the passenger with the insurance claim and work with the police. [Add any Ridons-arranged accident cover for riders – see A18.] Ridons does not replace your insurer.",
        },
      ],
    },
    {
      id: "your-data-and-verified-work-record",
      title: "Your data and your verified work record",
      blocks: [
        {
          type: "p",
          text: "We handle your data as set out in the {{Ridons Privacy Policy|/legal/privacy}}. Your trips create a verified record of your work. With your separate consent for each partner, you can share a summary of it with savings, insurance and finance partners such as Ejo Heza. You can stop sharing at any time, and choosing not to share never affects your trips.",
        },
      ],
    },
    {
      id: "your-account",
      title: "Your account",
      blocks: [
        {
          type: "p",
          text: "Keep your phone and login secure. Tell us at once if your phone is lost or someone else may be using your account. You are responsible for trips made on your account unless you told us it was compromised.",
        },
      ],
    },
    {
      id: "ending-this-agreement",
      title: "Ending this agreement",
      blocks: [
        {
          type: "ul",
          items: [
            "You can stop using Ridons and close your account at any time. We pay you anything we owe within [7] days, and you pay any commission owed.",
            "Ridons may end this agreement only under {{section 13|#warnings-suspension-deactivation-and-appeals}}, or with [30] days' notice if we stop operating in your area.",
            "Return any Ridons equipment you were given [if any].",
          ],
        },
      ],
    },
    {
      id: "responsibility",
      title: "Responsibility",
      blocks: [
        {
          type: "p",
          text: "**18.1** You are responsible for the transport service you provide and for following the law and this agreement.",
        },
        {
          type: "p",
          text: "**18.2** Ridons is responsible for operating the platform with reasonable care, paying you correctly and on time, handling your data lawfully, and treating you fairly under this agreement.",
        },
        {
          type: "p",
          text: "**18.3** Neither of us is responsible for losses caused by events outside our reasonable control. Nothing in this agreement limits liability that Rwandan law does not allow to be limited.",
        },
      ],
    },
    {
      id: "changes-to-this-agreement",
      title: "Changes to this agreement",
      blocks: [
        {
          type: "p",
          text: "We will tell you about material changes in the app and by SMS at least [30] days before they take effect, and explain them in Kinyarwanda. If you do not agree, you may close your account before the change applies.",
        },
      ],
    },
    {
      id: "law-disputes-and-language",
      title: "Law, disputes and language",
      blocks: [
        {
          type: "p",
          text: "This agreement is governed by the laws of Rwanda. We will first try to settle any disagreement through our support and appeals process, and with your cooperative if you wish. You may contact RURA. Unresolved disputes go to the competent courts of Rwanda. The Kinyarwanda, English and French versions have equal value; if they differ, the [Kinyarwanda / English] version applies.",
        },
      ],
    },
    {
      id: "contact",
      title: "Contact",
      blocks: [{ type: "p", text: "**Rider support:** [number / WhatsApp] · [riders@ridons.com] · KG 24 St, Kigali · ridons.com" }],
    },
    {
      id: "acceptance",
      title: "Acceptance",
      blocks: [
        {
          type: "note",
          text: "I have read and understood these terms (in [Kinyarwanda / English / French]) and I agree to them.",
        },
        {
          type: "p",
          text: "Riders accept this agreement in the rider app [and, during the pilot, by signing a paper copy with their name, national ID, plate number and signature, countersigned by a Ridons onboarding officer].",
        },
      ],
    },
  ],
};
