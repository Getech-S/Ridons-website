import type { LegalDoc } from "./types";

// Source: "02 – Ridons Terms of Use – Passengers – DRAFT v2" (15 October 2026).
export const termsPassengers: LegalDoc = {
  slug: "terms-passengers",
  shortTitle: "Passenger Terms",
  title: "Ridons Terms of Use – Passengers",
  subtitle: "The rules for booking and taking moto-taxi rides with Ridons",
  description:
    "Terms of Use for Ridons passengers: booking and fares, payment, cancellations, safety, your rights, complaints, refunds and compensation.",
  effectiveDate: "[date]",
  lastUpdated: "[date]",
  summaryTitle: "The main points",
  summary: [
    "Ridons connects you with verified, independent moto-taxi riders. You see a reference fare first, then you and the rider agree the price in the app. Once agreed, the fare cannot change.",
    "Ridons charges passengers no booking fee and no service fee.",
    "Always check the rider's photo, name and plate before you get on, and wear the helmet.",
    "Press SOS in an emergency. Report any problem in the app – we reply within 24 hours.",
    "If you were overcharged, charged wrongly, or harmed because of a failure on our side, we refund or compensate you.",
  ],
  sections: [
    {
      id: "about-ridons-and-these-terms",
      title: "About Ridons and these terms",
      blocks: [
        {
          type: "p",
          text: '**1.1** The Ridons app is operated by [Company legal name], KG 24 St, Kigali, Rwanda ("Ridons", "we", "us"), and is [authorised / licensed] by RURA as a ride-hailing platform under [number].',
        },
        {
          type: "p",
          text: "**1.2** Ridons is a technology platform. The ride itself is provided by an independent rider who holds a valid RURA motorcycle authorisation. Ridons is responsible for its own duties as a licensed platform: verifying riders, keeping the app safe and working, showing fares honestly, handling complaints and paying refunds and compensation as set out in {{section 14|#complaints-refunds-and-compensation}}.",
        },
        {
          type: "p",
          text: "**1.3** By creating an account or booking a ride you accept these terms and the {{Privacy Policy|/legal/privacy}}. If you do not agree, please do not use the app.",
        },
      ],
    },
    {
      id: "words-we-use",
      title: "Words we use",
      blocks: [
        {
          type: "table",
          head: ["Word", "Meaning"],
          rows: [
            ["Rider", "The moto-taxi rider who carries you."],
            ["Reference fare", "The price the app calculates from distance and estimated time before you book."],
            ["Offer", "The amount you propose to pay, within the allowed range."],
            ["Agreed fare", "The price you and the rider agree in the app before the trip starts."],
            ["Trip", "The ride from your pickup point to your destination."],
          ],
        },
      ],
    },
    {
      id: "your-account",
      title: "Your account",
      blocks: [
        {
          type: "ul",
          items: [
            "You must be 18 or older. A parent or guardian may book a ride for a child and is responsible for that trip.",
            "Give your real name and a phone number you control. Keep your phone and account secure; tell us at once if you think someone else is using it.",
            "One account per person. Do not sell, lend or transfer your account.",
          ],
        },
      ],
    },
    {
      id: "how-booking-works",
      title: "How booking works",
      blocks: [
        {
          type: "ol",
          items: [
            "Enter your pickup point and destination. The app shows the reference fare and explains how it was calculated.",
            "Accept the reference fare or make your own offer between [70]% and [150]% of it. During a declared emergency or disaster, offers cannot exceed the reference fare.",
            "Nearby riders can accept your offer or make one counter-offer.",
            "You choose a rider. The app shows the rider's photo, name, plate number and rating, and the agreed fare is locked.",
            "To add a stop or change destination, agree a new fare in the app. The rider may not change the price in any other way.",
          ],
        },
        { type: "note", text: "Ridons does not use surge pricing." },
      ],
    },
    {
      id: "fares-fees-and-receipts",
      title: "Fares, fees and receipts",
      blocks: [
        {
          type: "ul",
          items: [
            "You pay the agreed fare only. Ridons charges passengers no booking fee, service fee or subscription.",
            "Ridons earns an 8% commission from the rider's fare; this does not increase your price.",
            "You get a digital receipt for every trip in the app (and by SMS on request), showing the reference fare, agreed fare, route, time, rider and plate.",
            "We will announce any new passenger fee at least [30] days in advance.",
          ],
        },
      ],
    },
    {
      id: "payment",
      title: "Payment",
      blocks: [
        {
          type: "ul",
          items: [
            "You may pay in cash [or by MTN MoMo / Airtel Money in the app – once available].",
            "Pay the rider at the end of the trip. If paying cash, please carry change where you can.",
            "Never pay more than the agreed fare. If a rider asks for more, refuse and report it – we will refund any overcharge.",
          ],
        },
      ],
    },
    {
      id: "cancellations-and-waiting",
      title: "Cancellations and waiting",
      blocks: [
        {
          type: "table",
          head: ["Situation", "Fee"],
          rows: [
            ["You cancel before the rider arrives at pickup", "Free"],
            [
              "You cancel after the rider has arrived and waited [3] minutes, or you do not show up",
              "[No fee during the pilot / RWF [x], paid to the rider]",
            ],
            [
              "The rider is more than [5] minutes later than the arrival time shown, you feel unsafe, or the app failed",
              "Always free",
            ],
          ],
        },
        {
          type: "p",
          text: "The rider may wait up to [5] minutes at pickup. Repeated no-shows may lead to a warning and then a temporary suspension.",
        },
      ],
    },
    {
      id: "your-safety",
      title: "Your safety",
      blocks: [
        {
          type: "ul",
          items: [
            "Before getting on, check that the rider's face, name and plate match the app. If not, do not get on – report it.",
            "Wear the helmet the rider gives you, fastened, for the whole trip. You may bring your own approved helmet.",
            "Only one passenger per motorcycle.",
            "Use the SOS button in an emergency. Our safety team calls you back within 2 minutes and can alert police (112) or an ambulance (912) with your live location.",
            "You can share your live trip with a trusted contact.",
            "Tell us when booking if you need help (for example, getting on or off). Riders are trained to assist.",
          ],
        },
      ],
    },
    {
      id: "your-conduct",
      title: "Your conduct",
      blocks: [
        { type: "p", text: "Please treat riders with respect. You must not:" },
        {
          type: "ul",
          items: [
            "threaten, harass, assault or discriminate against a rider;",
            "ask the rider to speed, carry an extra passenger, or break traffic rules;",
            "carry illegal, dangerous or very heavy or bulky items;",
            "ride under the influence in a way that puts safety at risk;",
            "damage the motorcycle or equipment;",
            "arrange to pay the rider outside the app to avoid the agreed fare record, or give false reports;",
            "misuse the SOS button.",
          ],
        },
      ],
    },
    {
      id: "luggage-and-lost-items",
      title: "Luggage and lost items",
      blocks: [
        {
          type: "p",
          text: "You may carry a small bag you can hold safely. The rider can refuse items that make the ride unsafe. If you leave something behind, report it in the app; we will put you in touch with the rider through masked contact. Ridons is not responsible for items left behind but will help you get them back.",
        },
      ],
    },
    {
      id: "damage",
      title: "Damage",
      blocks: [
        {
          type: "p",
          text: "If you deliberately or carelessly damage a motorcycle or helmet, the rider may claim the reasonable cost of repair. We will ask for evidence, give you a chance to respond, and decide fairly. We never deduct money from you without telling you first.",
        },
      ],
    },
    {
      id: "ratings",
      title: "Ratings",
      blocks: [
        {
          type: "p",
          text: "After each trip you and the rider may rate each other from 1 to 5 stars and leave a comment. Ratings must be honest. Riders see your average rating, not who gave which rating.",
        },
      ],
    },
    {
      id: "your-rights",
      title: "Your rights",
      blocks: [
        {
          type: "p",
          text: "As a passenger you have the right to: safe transport; transparent pricing; privacy and protection of your data; fair treatment without discrimination; access to your trip records; complaint and dispute resolution; and refunds and compensation where appropriate.",
        },
      ],
    },
    {
      id: "complaints-refunds-and-compensation",
      title: "Complaints, refunds and compensation",
      blocks: [
        {
          type: "p",
          text: "**How to complain:** in the app (linked to your trip), by phone or WhatsApp on [number], or by email at [support@ridons.com].",
        },
        {
          type: "table",
          head: ["Step", "Our promise"],
          rows: [
            ["Safety complaint", "First response within 15 minutes during operating hours"],
            ["Any other complaint", "Acknowledged within 24 hours; decision within [5] working days"],
            ["Refund after a decision", "Paid within 3 working days"],
          ],
        },
        {
          type: "p",
          text: "**Refunds:** overcharging above the agreed fare (difference refunded); a charge for a trip that did not happen (full refund); a wrongly charged cancellation fee; duplicate mobile money payments.",
        },
        {
          type: "p",
          text: "**Compensation:** financial loss caused by a failure of the platform (reimbursed); a safety failure caused by Ridons, for example letting an unverified rider carry you (assessed case by case, in addition to any insurance claim); and proven unauthorised transactions on your account (full reimbursement).",
        },
        {
          type: "p",
          text: "If you are not satisfied with our answer, you may ask for a review by a senior manager, and you may contact RURA at any time.",
        },
      ],
    },
    {
      id: "accidents-and-insurance",
      title: "Accidents and insurance",
      blocks: [
        {
          type: "p",
          text: "Every Ridons rider must hold valid motor insurance that covers passengers. If there is an accident, use SOS, get medical help first, and report it. We will give you the rider's insurance details and help you with the claim. [Add any Ridons trip-level personal accident cover once arranged – see A18.]",
        },
      ],
    },
    {
      id: "suspending-or-closing-your-account",
      title: "Suspending or closing your account",
      blocks: [
        {
          type: "ul",
          items: [
            "You may delete your account at any time in Settings. Some records are kept as the law requires (see the {{Privacy Policy|/legal/privacy#how-long-we-keep-data}}).",
            "We may warn you, or temporarily suspend your account, if you break these terms. If the case is serious or repeated, we may close it. Before closing an account permanently we tell you why, give you a chance to respond, and a person reviews the decision. We may suspend immediately where this is needed for safety or to stop fraud.",
            "You can appeal within [14] days through the app or by phone.",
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
          text: "**17.1** Ridons is responsible for providing the app with reasonable care and skill, for verifying riders as RURA requires, and for the refunds and compensation in {{section 14|#complaints-refunds-and-compensation}}.",
        },
        {
          type: "p",
          text: "**17.2** The rider is responsible for driving safely and lawfully. You are responsible for following these terms and the rider's reasonable safety instructions.",
        },
        {
          type: "p",
          text: "**17.3** We are not responsible for losses we could not reasonably foresee, or for delays caused by traffic, weather, road closures, network outages or other events outside our control. We do our best to keep the app available but cannot promise it will never be interrupted.",
        },
        {
          type: "p",
          text: "**17.4** Nothing in these terms limits any liability that cannot be limited under Rwandan law, including for death or personal injury caused by our negligence, or your rights under consumer protection law.",
        },
      ],
    },
    {
      id: "changes-to-these-terms",
      title: "Changes to these terms",
      blocks: [
        {
          type: "p",
          text: "We will notify you in the app at least [14] days before a material change. If you keep using Ridons after that date, the new terms apply. If you do not agree, you may close your account.",
        },
      ],
    },
    {
      id: "language",
      title: "Language",
      blocks: [
        {
          type: "p",
          text: "These terms are available in Kinyarwanda, English and French. If there is a difference between versions, the [Kinyarwanda / English – lawyer to decide] version applies.",
        },
      ],
    },
    {
      id: "law-and-disputes",
      title: "Law and disputes",
      blocks: [
        {
          type: "p",
          text: "These terms are governed by the laws of Rwanda. We will first try to settle any dispute through our complaints process. You may refer a complaint to RURA. If a dispute is not settled, it will be decided by the competent courts of Rwanda.",
        },
      ],
    },
    {
      id: "contact",
      title: "Contact",
      blocks: [
        { type: "p", text: "[Company legal name], KG 24 St, Kigali, Rwanda · [support number / WhatsApp] · [support@ridons.com] · ridons.com" },
      ],
    },
  ],
};
