export const PRIVACY_CONTENT = {
  draftBanner: "Draft, pending legal review",
  title: "Privacy policy",
  subtitle:
    "How SolarBoli collects, uses, and limits access to information submitted during our Lahore pilot.",
  sections: [
    {
      heading: "1. What information we collect",
      paragraphs: [
        "From homeowner quote requests (/request): your Lahore area or housing society, property type, roof type, optional usable roof area (or whether you are unsure), roof ownership or decision-maker confirmation, approximate monthly electricity bill in PKR, optional LESCO sanctioned load in kW (or whether you are unsure), preferred system type, target budget band, financing interest, installation timing, WhatsApp mobile number, optional estimator kW context, and your consent confirmation.",
        "From installer applications (/installers): company name, contact person name, WhatsApp mobile number, AEDB certification class, whether a PEC-registered engineer is on staff, Lahore areas served, approximate monthly installations, optional notes, and your verification consent confirmation.",
      ],
    },
    {
      heading: "2. Why we collect this information",
      paragraphs: [
        "We use homeowner request details solely to confirm on WhatsApp that the request is real and to let up to three verified Lahore installers prepare comparable solar offers.",
        "We use installer application details solely to review eligibility, verify AEDB and PEC credentials, and arrange an in-person Lahore shop or office visit before onboarding.",
      ],
    },
    {
      heading: "3. Who sees your details",
      paragraphs: [
        "Your homeowner request and WhatsApp number are shared only with the verified installers (at most three) who unlock your request during the pilot.",
        "We never sell, rent, or broker homeowner or installer contact numbers to third-party marketers or call centers.",
      ],
    },
    {
      heading: "4. WhatsApp verification",
      paragraphs: [
        "During our manual pilot, our team uses the WhatsApp number you provide to message you during working hours to confirm that your request or installer application is genuine.",
      ],
    },
    {
      heading: "5. Retention and deletion",
      paragraphs: [
        "Data retention period: [to be decided].",
        "To ask for your submitted record to be deleted or corrected, email hello@solarboli.pk (placeholder contact address) from or referencing the WhatsApp number you submitted.",
      ],
    },
  ],
} as const;

export const TERMS_CONTENT = {
  draftBanner: "Draft, pending legal review",
  title: "Terms of use",
  subtitle:
    "Plain-language terms for homeowners and installers using the SolarBoli Lahore pilot.",
  sections: [
    {
      heading: "1. Pilot stage and project status",
      paragraphs: [
        "SolarBoli is a student-founded project built at Information Technology University (ITU), Lahore, currently operating as an early pilot. Features, availability, and installer coverage are limited and may change as the pilot progresses.",
      ],
    },
    {
      heading: "2. What SolarBoli does and does not do",
      paragraphs: [
        "SolarBoli is strictly an information and quote-matching directory. We are not a party to any installation contract between a homeowner and an installer.",
        "We do not perform solar installations, provide engineering design or stamped drawings, offer or arrange financing, guarantee prices, or provide any warranty on equipment or installation workmanship. We never hold customer payments.",
      ],
    },
    {
      heading: "3. Independent installers",
      paragraphs: [
        "Installers listed or matched through SolarBoli are independent businesses. While we check AEDB categories, PEC engineer details, and office locations during pilot onboarding, homeowners remain responsible for reviewing final contracts, equipment serials, and warranties directly with the installer they choose.",
      ],
    },
    {
      heading: "4. Moderation and removal",
      paragraphs: [
        "We may decline, pause, or remove any homeowner request or installer application at our discretion—for example, if contact details cannot be verified on WhatsApp, credentials lapse, or information appears misleading.",
      ],
    },
    {
      heading: "5. Estimates and informational guides",
      paragraphs: [
        "Any net-billing estimator outputs, sample offer tables, and policy notes on SolarBoli are illustrative only. Always check current NEPRA notifications and your installer's site survey before making financial decisions.",
      ],
    },
    {
      heading: "6. Limitation of liability",
      paragraphs: [
        "[Limitation of liability clause — placeholder to be drafted and reviewed by legal counsel.]",
      ],
    },
  ],
} as const;
