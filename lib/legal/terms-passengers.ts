import type { LegalDoc } from "./types";

// Source: terms-passengers.html (Last updated: 23 November 2026).
export const termsPassengers: LegalDoc = {
  slug: "terms-passengers",
  shortTitle: "Passenger Terms",
  title: "Ridons Terms of Use for Passengers",
  subtitle: "The rules for booking and taking moto-taxi rides with Ridons",
  description:
    "Terms of Use for Passengers for Ridons, the moto-taxi app by Aivize Labs Ltd, Kigali.",
  effectiveDate: "23 November 2026",
  lastUpdated: "23 November 2026",
  summaryTitle: "The main points",
  summary: [
    "Ridons connects you with checked moto-taxi riders in Kigali. You see a reference price, agree the price in the app, and once you pick a rider the price is fixed.",
    "You pay only the agreed price. Ridons charges passengers no booking fee, no service fee and no cancellation fee during the pilot.",
    "Check the rider's name, photo and plate number before getting on, give your 4-digit start code, and wear the helmet.",
    "Press SOS in an emergency, or report any problem in the app, by phone/WhatsApp on +250 789 914 381, or at contact@ridons.com.",
    "If you were overcharged, charged wrongly, or harmed because we let an unchecked rider carry you, we will refund or compensate you.",
  ],
  sections: [
    {
      id: "welcome",
      title: "Welcome",
      blocks: [
        {
          type: "p",
          text: "Ridons helps you find a moto-taxi in Kigali. We are **Aivize Labs Ltd** (TIN 150381415), KG 24 Ave, Gasabo, Kigali. When you use Ridons, you agree to these terms. Our {{Privacy Policy|/legal/privacy}}, also in the app under Settings, then Privacy, explains how we use your data. If you do not agree, please do not use the app.",
        },
        {
          type: "p",
          text: "Some features ask for your permission separately in the app, for example your location or sharing your trip. Agreeing to these terms is not that permission. You can say no, or change your mind later in Settings.",
        },
        {
          type: "p",
          text: "Ridons is in its pilot phase. We are working with RURA toward our operating licence. Some features may change during the pilot. We will tell you in the app.",
        },
      ],
    },
    {
      id: "what-we-do",
      title: "What we do, and what we don't",
      blocks: [
        { type: "p", text: "We connect you with riders. The rider drives. We make sure that:" },
        {
          type: "ul",
          items: [
            "every rider's ID, licence, RURA permit and insurance are checked before their first trip;",
            "you see a fair reference price and a record of the price you agree;",
            "the app works and your data is safe;",
            "you can get help, and your complaints are handled.",
          ],
        },
        {
          type: "p",
          text: "We cannot control how a rider rides, and we cannot promise a rider will accept your offer.",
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
            "You must be 18 or older. A parent or guardian can book a ride for a child and is responsible for the child.",
            "Give us true details. Keep your phone number up to date, because we send your receipts and codes there.",
            "One account per person. Keep your phone and login safe.",
            "You can delete your account at any time: in the app go to Settings, then Account, then Delete account, or follow the steps at {{ridons.com/delete-account|/legal/delete-account}}. We delete your account and personal data within 30 days, except records the law or safety requires us to keep, as our Privacy Policy explains. Logging out or stopping use of the app is not deletion.",
          ],
        },
      ],
    },
    {
      id: "booking-a-ride-and-the-price",
      title: "Booking a ride and the price",
      blocks: [
        {
          type: "ol",
          items: [
            "Enter where you are and where you are going. The app shows a reference price.",
            "Accept it, or offer your own price. Your offer must stay within the range the app allows.",
            "Riders nearby can accept or make one counter-offer.",
            "You choose a rider. The price is now fixed. It will not go up, even in traffic.",
          ],
        },
        {
          type: "p",
          text: "We do not charge more when it is busy. If RURA sets a maximum price for moto-taxis, you will never be asked to pay more than it.",
        },
        {
          type: "p",
          text: "No smartphone or no data? Call {{+250 789 914 381|tel:+250789914381}} and our team will book for you.",
        },
      ],
    },
    {
      id: "before-you-get-on",
      title: "Before you get on",
      blocks: [
        {
          type: "ol",
          items: [
            "Check the rider's name, photo and plate number against the app.",
            "Give the rider your 4-digit start code. The trip cannot start without it.",
            "When the trip ends, you get a receipt in the app and by SMS.",
          ],
        },
      ],
    },
    {
      id: "paying",
      title: "Paying",
      blocks: [
        {
          type: "p",
          text: "You pay only the agreed price. We charge you no booking fee and no service fee. We earn an 8% commission from the rider, not from you. There is no cancellation fee during the pilot.",
        },
        {
          type: "ul",
          items: [
            "Pay in cash or by mobile money (MTN MoMo or Airtel Money), where the app offers it.",
            "If a rider asks for more than the agreed price, do not pay the extra. Report it in the app.",
            "We will never ask for your mobile-money PIN.",
            "If a mobile-money payment fails, you still owe the fare. You can pay in cash instead.",
            "If you think you were charged wrongly, tell us within 30 days.",
          ],
        },
      ],
    },
    {
      id: "cancelling",
      title: "Cancelling",
      blocks: [
        {
          type: "ul",
          items: [
            "Cancel before the rider arrives: free.",
            "Cancel after the rider arrives, or you are not at the pickup point within 5 minutes: free during the pilot. If we ever introduce a fee, we will tell you at least 30 days before.",
            "The rider is more than 5 minutes late: you can cancel free.",
            "You feel unsafe, the rider or motorcycle does not match the app, or there is no helmet: cancel free.",
            "The rider cancels: free for you.",
          ],
        },
      ],
    },
    {
      id: "staying-safe",
      title: "Staying safe",
      blocks: [
        {
          type: "ul",
          items: [
            "Wear the helmet, fastened, for the whole trip.",
            "One passenger per motorcycle.",
            "Do not ask the rider to speed or break traffic rules.",
            "Press SOS if you are in danger. Our team will call you and, if needed, the police or an ambulance. You can also call 112.",
            "You can share your live trip with someone you trust.",
            "Need help getting on or off? Tell us when you book.",
          ],
        },
      ],
    },
    {
      id: "please-dont",
      title: "Please don't",
      blocks: [
        {
          type: "ul",
          items: [
            "harass, threaten or hurt a rider, or treat a rider unfairly because of who they are;",
            "carry illegal or dangerous items;",
            "damage the motorcycle or helmet. If you do, you may have to pay the repair cost. We will show you the proof and hear you first;",
            "make false bookings, complaints or SOS alerts;",
            "arrange a Ridons trip outside the app;",
            "let someone else use your account.",
          ],
        },
      ],
    },
    {
      id: "ratings-and-lost-items",
      title: "Ratings and lost items",
      blocks: [
        {
          type: "p",
          text: "After a trip you and the rider can rate each other. Be honest. We may remove abusive or false comments. A low rating leads to a warning and a check by a person, never an automatic ban.",
        },
        {
          type: "p",
          text: "Lost something? Tell us in the app within 7 days. We will connect you with the rider. We cannot promise it will be found.",
        },
      ],
    },
    {
      id: "if-something-goes-wrong",
      title: "If something goes wrong",
      blocks: [
        {
          type: "p",
          text: "Tell us in the app, by phone or WhatsApp on {{+250 789 914 381|tel:+250789914381}}, or at {{contact@ridons.com|mailto:contact@ridons.com}}. You get a reference number and a reply:",
        },
        {
          type: "ul",
          items: [
            "Safety problems: within 15 minutes.",
            "Price or payment problems: within 4 hours. We aim to fix them within 3 working days.",
            "Anything else: within 24 hours. We aim to fix it within 5 working days.",
          ],
        },
        { type: "p", text: "We will refund you if:" },
        {
          type: "ul",
          items: [
            "you were charged more than the agreed price (we refund the difference);",
            "you were charged twice, or for a trip that did not happen;",
            "a fault in our app cost you money;",
            "someone used your account without your permission.",
          ],
        },
        {
          type: "p",
          text: "If we let an unchecked rider carry you and you are harmed, we will compensate you. Refunds go to your mobile-money number within 3 working days. If you disagree with our answer, a senior member of our team who was not part of the first decision will look at it again. You can also complain to RURA.",
        },
      ],
    },
    {
      id: "who-is-responsible",
      title: "Who is responsible",
      blocks: [
        {
          type: "ul",
          items: [
            "The rider is responsible for riding safely and having insurance that covers you. If you are hurt, you can claim from it, and we will help.",
            "We are responsible for checking riders, running the app, protecting your data and handling your complaints.",
            "We are not responsible for things we cannot control, like a nationwide network outage.",
            "Nothing here takes away your rights under Rwandan law.",
          ],
        },
      ],
    },
    {
      id: "suspending-your-account",
      title: "Suspending your account",
      blocks: [
        {
          type: "p",
          text: "We may suspend you while we look into a safety complaint or suspected fraud. We will tell you why. We will not close your account for good without giving you a chance to reply, and a person will make the decision. If someone is in danger, we may act first and explain right after. You can appeal within 14 days, and we reply within 7 days.",
        },
      ],
    },
    {
      id: "changes-and-disputes",
      title: "Changes and disputes",
      blocks: [
        {
          type: "p",
          text: "If we change these terms in an important way, we tell you in the app and by SMS 30 days before. Rwandan law applies. If we cannot settle a dispute together or with RURA's help, either of us can take it to the competent courts of Rwanda.",
        },
      ],
    },
    {
      id: "contact",
      title: "Contact",
      blocks: [
        {
          type: "p",
          text: "Aivize Labs Ltd (Ridons), KG 24 Ave, Gasabo, Kigali · {{contact@ridons.com|mailto:contact@ridons.com}} · Phone / WhatsApp {{+250 789 914 381|tel:+250789914381}}",
        },
        {
          type: "p",
          text: "If you would like these terms explained in Kinyarwanda, contact us and we will help.",
        },
      ],
    },
  ],
};