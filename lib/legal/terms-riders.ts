import type { LegalDoc } from "./types";

// Source: terms-riders.html (Last updated: 23 November 2026).
export const termsRiders: LegalDoc = {
  slug: "terms-riders",
  shortTitle: "Rider Terms",
  title: "Ridons Terms of Use for Riders (Motari)",
  subtitle: "Rider agreement for moto-taxi riders (motari)",
  description:
    "Terms of Use for Riders (Motari) for Ridons, the moto-taxi app by Aivize Labs Ltd, Kigali.",
  effectiveDate: "23 November 2026",
  lastUpdated: "23 November 2026",
  summaryTitle: "The main points",
  summary: [
    "You work for yourself. You decide when to go online and which offers to take — saying no does not hurt your standing.",
    "We take 8% of the agreed price on each finished trip. No sign-up fee, no daily fee, no subscription. No ride, no charge.",
    "You can use other apps and pick up street passengers. We will not punish you for it.",
    "Keep your documents valid, carry two good helmets, carry one passenger, and always enter the passenger's 4-digit start code.",
    "No account is closed for good without written reasons first, a decision made by a person, and a 14-day right to appeal.",
    "Every finished trip builds your Ridons record. Nobody else sees it unless you agree.",
  ],
  sections: [
    {
      id: "welcome",
      title: "Welcome",
      blocks: [
        {
          type: "p",
          text: 'Ridons helps you find passengers in Kigali. We are **Aivize Labs Ltd** (TIN 150381415), KG 24 Ave, Gasabo, Kigali. When you tap "I agree" in the app, you accept these terms. Our {{Privacy Policy|/legal/privacy}}, also in the app under Settings, then Privacy, explains how we use your data.',
        },
        {
          type: "p",
          text: 'Some things need your permission separately, and the app asks you for each one on its own screen: using your location in the background while you are online, the live selfie and background check, and sharing your record with a bank, insurer or saving scheme. Tapping "I agree" to these terms is not that permission.',
        },
        {
          type: "p",
          text: "Ridons is in its pilot phase. We are working with RURA toward our operating licence. Some features may change during the pilot. We will tell you first.",
        },
      ],
    },
    {
      id: "your-work-is-your-own",
      title: "Your work is your own",
      blocks: [
        {
          type: "ul",
          items: [
            "You are not a Ridons employee. You work for yourself, and Ridons helps you find passengers.",
            "You decide when to go online and which offers to take. Saying no does not hurt your standing.",
            "You can use other apps and pick up street passengers. We will not punish you for it.",
            "If the law says you must belong to a cooperative, stay in it. Ridons does not replace it.",
          ],
        },
      ],
    },
    {
      id: "what-you-need-to-ride-with-us",
      title: "What you need to ride with us",
      blocks: [
        {
          type: "ul",
          items: [
            "A valid national ID.",
            "A valid motorcycle driving licence.",
            "A valid RURA motorcycle-taxi permit.",
            "Motor insurance that covers passengers.",
            "A roadworthy motorcycle with valid registration and plate. If you rent it, the owner's permission.",
            "Two good helmets, one for the passenger.",
            "A smartphone that runs the Ridons rider app, with location turned on while you are online.",
          ],
        },
        {
          type: "p",
          text: "Before your first trip, we check your documents, run a background check where the law allows, and match a live selfie to your ID photo. The app explains this and asks for your agreement on a separate screen before it opens the camera. If you do not agree, we cannot verify you and you cannot ride with Ridons. Upload new documents before the old ones expire. If a document expires, we pause your account. It restarts when we have checked the new one.",
        },
        {
          type: "p",
          text: "Your account is for you only. Never let anyone else ride on it.",
        },
      ],
    },
    {
      id: "doing-a-trip",
      title: "Doing a trip",
      blocks: [
        {
          type: "ol",
          items: [
            "You see offers near you, with the reference price the passenger saw.",
            "Accept, make one counter-offer, or skip.",
            "When the passenger picks you, the price is fixed. Do not ask for more, even if the trip takes longer. If RURA sets a maximum price, never go above it.",
            "At pickup, check the passenger's name and ask for their 4-digit start code. Enter it in the app. Never start without it.",
            "End the trip in the app. The passenger gets a receipt by SMS.",
            "Do every Ridons trip in the app, so it is recorded and the passenger is protected.",
          ],
        },
      ],
    },
    {
      id: "what-we-charge-and-how-you-get-paid",
      title: "What we charge, and how you get paid",
      blocks: [
        {
          type: "p",
          text: "We take **8%** of the agreed price on each finished trip. That is all. No sign-up fee, no daily fee, no subscription. No ride, no charge.",
        },
        {
          type: "note",
          text: "Example: the agreed price is RWF 1,000. Our commission is RWF 80. You keep RWF 920.",
        },
        {
          type: "ul",
          items: [
            "**Passenger pays cash:** you keep all the cash. The 8% is added to your balance, and you pay it weekly by mobile money to the Ridons number shown in your app.",
            "**Passenger pays by mobile money:** we send you the price minus 8% to your mobile-money number within 24 hours.",
            "If you do not pay your balance within 14 days, we remind you. If it stays unpaid 7 days after that, we may pause new offers until you pay. We charge no interest.",
            "Your earnings statement in the app lists every trip.",
            "If something looks wrong, tell us within 30 days. We will check it.",
            "Taxes and contributions on your earnings are your responsibility.",
            "If we ever change the commission or fees, we tell you in the app and by SMS at least 30 days before. We will not quietly lower your earnings.",
          ],
        },
      ],
    },
    {
      id: "your-ridons-record",
      title: "Your Ridons record",
      blocks: [
        {
          type: "p",
          text: "Every finished trip builds your record: the trip, the price, how it was paid and our commission. You can see it and download it at any time while you have an account.",
        },
        {
          type: "ul",
          items: [
            "If you stop riding but keep your account, you can still download your record for 12 months.",
            "If you delete your account, download your record first. After deletion we keep only what the law requires, and you can no longer download it.",
            "Nobody else sees it unless you agree. If a bank, insurer or saving scheme wants it, the app asks you first and tells you what will be shared. You can say no, and you can take your permission back later.",
            "Your record is only extra proof. The bank or insurer decides. We do not promise any loan, insurance, motorcycle or income.",
            "We never sell your record.",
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
            "Follow traffic law and RURA rules.",
            "One passenger. A clean helmet for them, fastened. Wear yours.",
            "Never ride after alcohol or drugs.",
            "Do not hold your phone while riding. Take offers only when stopped.",
            "Rest when you are tired. We never reward speed, more trips or longer hours.",
            "Press SOS if you or a passenger is in danger. Our team will call you.",
            "Report any accident in the app within 24 hours.",
          ],
        },
      ],
    },
    {
      id: "how-to-treat-passengers",
      title: "How to treat passengers",
      blocks: [
        {
          type: "ul",
          items: [
            "Be polite and respectful.",
            "Never harass, threaten or touch a passenger without consent.",
            "Never refuse or treat a passenger differently because of sex, ethnicity, religion, disability, age or any other reason the law protects.",
            "Help a passenger who needs it, as far as it is safe.",
            "After a trip, contact the passenger only to return a lost item.",
            "No fake trips, fake accounts or fake GPS.",
          ],
        },
      ],
    },
    {
      id: "your-motorcycle-and-insurance",
      title: "Your motorcycle and insurance",
      blocks: [
        {
          type: "p",
          text: "You look after the motorcycle, its fuel or charging, and any traffic fines. Your motor insurance must stay valid and cover passengers.",
        },
      ],
    },
    {
      id: "ratings",
      title: "Ratings",
      blocks: [
        {
          type: "p",
          text: "You can see your average rating and the comments. If it drops below 4.0, we talk to you first and offer help. A person checks before any further step. We ignore ratings caused by things outside your control, like app problems.",
        },
      ],
    },
    {
      id: "suspension-and-appeal",
      title: "Suspension and appeal",
      blocks: [
        {
          type: "ul",
          items: [
            "**Paused:** a document expired. It restarts when the new one is checked.",
            "**Suspended:** while we look into a safety complaint, suspected fraud or account sharing. We tell you why and hear your side.",
            "**Closed for good:** for violence, harassment, serious safety breaches, fraud, account sharing, documents not renewed after 60 days, or repeated serious breaches after warnings. We give you the reasons in writing first and a person makes the decision, not only the app.",
          ],
        },
        {
          type: "p",
          text: "If someone's safety is at risk, or to stop fraud, we may suspend you at once and explain right after.",
        },
        {
          type: "p",
          text: "You can appeal within 14 days in the app, by calling {{+250 789 914 381|tel:+250789914381}}, or through your cooperative. Someone who was not part of the first decision will review it, and we reply within 7 days. We will never punish you for complaining or raising a safety concern. If we close your account, we pay what we owe you within 7 days, and you can still download your record for 12 months unless you ask us to delete it.",
        },
      ],
    },
    {
      id: "your-data",
      title: "Your data",
      blocks: [
        {
          type: "p",
          text: "Our {{Privacy Policy|/legal/privacy}} explains it in full. While you are online, the app uses your location even when it is in the background, to show you offers, guide trips and keep you and passengers safe. When you go offline, it stops. Passengers see your first name, photo, plate number, rating and live position during a trip. We keep your documents and selfie safe and use them only to verify you and to follow the law.",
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
            "You are responsible for how you ride and for meeting the legal requirements of a moto-taxi rider.",
            "We are responsible for running the app, paying you what we owe, protecting your data and treating you fairly.",
            "Each of us pays for the harm we cause by breaking these terms or the law.",
            "Nothing here takes away your rights under Rwandan law.",
          ],
        },
      ],
    },
    {
      id: "changes-leaving-and-disputes",
      title: "Changes, leaving and disputes",
      blocks: [
        {
          type: "ul",
          items: [
            "If we change these terms in an important way, we tell you in the app and by SMS 30 days before. If you disagree, you can stop riding with us.",
            "You can stop riding at any time by going offline. Your account stays open until you delete it.",
            "You can delete your account at any time: in the app go to Settings, then Account, then Delete account, or follow the steps at {{ridons.com/delete-account|/legal/delete-account}}. We delete your account and personal data within 30 days, except what the law or safety requires us to keep, as our Privacy Policy explains.",
            "Deleting your account does not cancel money owed either way. Any commission you still owe stays owed, and we keep only the record needed to settle it. We pay you what we owe within 7 days.",
            "Rwandan law applies. If we cannot settle a dispute together, through your cooperative, or with RURA's help, either of us can take it to the competent courts of Rwanda.",
          ],
        },
      ],
    },
    {
      id: "contact",
      title: "Contact",
      blocks: [
        {
          type: "p",
          text: "Rider support: Phone / WhatsApp {{+250 789 914 381|tel:+250789914381}} · {{contact@ridons.com|mailto:contact@ridons.com}}",
        },
        {
          type: "p",
          text: "We will explain these terms to you in Kinyarwanda, in person, if you ask.",
        },
      ],
    },
  ],
};