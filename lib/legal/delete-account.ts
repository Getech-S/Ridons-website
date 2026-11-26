import type { LegalDoc } from "./types";

// Source: delete-account.html (Last updated: 23 November 2026).
export const deleteAccount: LegalDoc = {
  slug: "delete-account",
  shortTitle: "Delete account",
  title: "Delete your Ridons account",
  subtitle: "For the Ridons passenger app and the Ridons rider app · Aivize Labs Ltd",
  description:
    "Delete your Ridons account for Ridons, the moto-taxi app by Aivize Labs Ltd, Kigali.",
  effectiveDate: "23 November 2026",
  lastUpdated: "23 November 2026",
  summaryTitle: "In short",
  summary: [
    "You can delete your Ridons account and the personal data linked to it at any time, in the app or without the app.",
    "We confirm your request and delete your account and personal data within 30 days.",
    "Riders: download your trip and earnings record from the app before you delete, because it is deleted with your account.",
    "Pausing, logging out or deactivating an account is not deletion.",
  ],
  sections: [
    {
      id: "option-1-in-the-app",
      title: "Option 1: in the app",
      blocks: [
        {
          type: "p",
          text: "You can delete your Ridons account and the personal data linked to it at any time. You do not need the app installed to ask.",
        },
        {
          type: "ol",
          items: [
            "Open the Ridons app (passenger or rider).",
            "Go to **Settings**, then **Account**.",
            "Tap **Delete account** and confirm.",
          ],
        },
      ],
    },
    {
      id: "option-2-without-the-app",
      title: "Option 2: without the app",
      blocks: [
        {
          type: "ol",
          items: [
            'Send an email to {{contact@ridons.com|mailto:contact@ridons.com?subject=Delete%20my%20Ridons%20account&body=Please%20delete%20my%20Ridons%20account.%0A%0APhone%20number%20on%20the%20account%3A%20%0AI%20am%20a%3A%20passenger%20%2F%20rider}} with the subject **"Delete my Ridons account"**, or send a WhatsApp message to {{+250 789 914 381|https://wa.me/250789914381}}.',
            "Tell us the phone number on your account and whether you are a passenger or a rider.",
            "To protect you, we send a code to that phone number. Reply with the code so we know the request is yours.",
          ],
        },
      ],
    },
    {
      id: "what-happens-next",
      title: "What happens next",
      blocks: [
        {
          type: "ul",
          items: [
            "We confirm your request and delete your account and personal data within **30 days**.",
            "Your name, phone number, photo, email, settings, location history, messages and support call recordings are deleted.",
            "**Riders:** download your trip and earnings record from the app before you delete, because it is deleted with your account.",
            "Pausing, logging out or deactivating an account is not deletion.",
          ],
        },
      ],
    },
    {
      id: "what-we-keep-and-why",
      title: "What we keep, and why",
      blocks: [
        {
          type: "p",
          text: "We keep only what the law or safety requires, only for the time shown, and we do not use it to run your account:",
        },
        {
          type: "table",
          head: ["Data", "How long", "Why"],
          rows: [
            ["Trip, payment and commission records", "10 years", "Required by Rwanda's tax procedures law (Law N° 020/2023)"],
            ["Rider documents, selfie and background check", "2 years", "To answer safety complaints and regulator checks"],
            ["SOS alerts and accident reports", "5 years after the matter is closed", "Safety and legal claims"],
            ["Complaints and support records", "3 years", "To show how complaints were handled"],
            ["Fraud and safety flags", "2 years", "To stop the same fraud or abuse happening again"],
            ["Records of your consent", "5 years", "Proof of what you agreed to"],
            ["Commission a rider still owes", "Until settled", "To settle the balance. Money owed does not stop the deletion."],
          ],
        },
        {
          type: "p",
          text: "Read more in our {{Privacy Policy|/legal/privacy#retention}}.",
        },
      ],
    },
    {
      id: "questions",
      title: "Questions",
      blocks: [
        {
          type: "p",
          text: "Data Protection Officer, Aivize Labs Ltd (Ridons) · {{contact@ridons.com|mailto:contact@ridons.com?subject=Privacy}} · Phone / WhatsApp {{+250 789 914 381|tel:+250789914381}}",
        },
      ],
    },
  ],
};