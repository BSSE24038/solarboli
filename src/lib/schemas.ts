import { z } from "zod";

/** Normalize 03XXXXXXXXX, 923XXXXXXXXX, or +923XXXXXXXXX (ignoring spaces/dashes) to +923XXXXXXXXX. */
export function normalizePakistaniWhatsapp(raw: string): string | null {
  const cleaned = raw.replace(/[\s()-]+/g, "").trim();
  if (/^03\d{9}$/.test(cleaned)) {
    return `+92${cleaned.slice(1)}`;
  }
  if (/^923\d{9}$/.test(cleaned)) {
    return `+${cleaned}`;
  }
  if (/^\+923\d{9}$/.test(cleaned)) {
    return cleaned;
  }
  return null;
}

export const pakistanWhatsappSchema = z
  .string()
  .trim()
  .min(1, "Enter your WhatsApp number.")
  .refine(
    (value) => normalizePakistaniWhatsapp(value) !== null,
    "Enter a valid Pakistani mobile number (e.g. 0300 1234567 or +923001234567).",
  );

export const HOUSE_TYPES = [
  { value: "house", label: "Independent house" },
  { value: "portion", label: "Upper or lower portion" },
  { value: "apartment", label: "Apartment" },
  { value: "small_commercial", label: "Small shop or office" },
  { value: "other", label: "Other" },
] as const;

export const ROOF_TYPES = [
  { value: "flat_concrete", label: "Flat concrete (RCC)" },
  { value: "sloped", label: "Sloped / metal shed" },
  { value: "other", label: "Other" },
] as const;

export const SYSTEM_TYPES = [
  { value: "on_grid", label: "On-grid (net billing)" },
  { value: "hybrid", label: "Hybrid (with batteries)" },
  { value: "not_sure", label: "Not sure yet" },
] as const;

export const BUDGET_BANDS = [
  { value: "under_0.7m", label: "Under PKR 0.7M" },
  { value: "0.7_to_1m", label: "PKR 0.7M – 1.0M" },
  { value: "1_to_1.5m", label: "PKR 1.0M – 1.5M" },
  { value: "above_1.5m", label: "Above PKR 1.5M" },
  { value: "not_sure", label: "Not sure yet" },
] as const;

export const TIMING_OPTIONS = [
  { value: "within_1_month", label: "Within 1 month" },
  { value: "1_to_3_months", label: "1 – 3 months" },
  { value: "3_to_6_months", label: "3 – 6 months" },
  { value: "just_exploring", label: "Just exploring" },
] as const;

export const AEDB_CLASSES = [
  { value: "C-1", label: "AEDB C-1" },
  { value: "C-2", label: "AEDB C-2" },
  { value: "C-3", label: "AEDB C-3" },
  { value: "none_yet", label: "Not AEDB-certified yet" },
] as const;

export const buyerRequestSchema = z
  .object({
    // Step 1: Where
    area: z
      .string()
      .trim()
      .min(2, "Enter your area or housing society in Lahore.")
      .max(100, "Area name must be 100 characters or fewer."),
    houseType: z.enum(
      ["house", "portion", "apartment", "small_commercial", "other"],
      { message: "Select your property type." },
    ),

    // Step 2: Roof
    roofType: z.enum(["flat_concrete", "sloped", "other"], {
      message: "Select your roof type.",
    }),
    usableRoofNotSure: z.boolean(),
    usableRoofAreaSqFt: z.string().trim().max(20).optional(),
    roofOwnershipConfirmed: z
      .boolean()
      .refine(
        (v) => v === true,
        "Confirm you own the house or are the decision-maker.",
      ),

    // Step 3: Power
    monthlyBillPkr: z
      .string()
      .trim()
      .min(1, "Enter your approximate monthly electricity bill in PKR.")
      .refine((v) => {
        const num = Number(v.replace(/,/g, ""));
        return Number.isFinite(num) && num >= 2000 && num <= 2000000;
      }, "Enter a realistic monthly bill between PKR 2,000 and 2,000,000."),
    sanctionedLoadNotSure: z.boolean(),
    sanctionedLoadKw: z.string().trim().max(20).optional(),
    systemType: z.enum(["on_grid", "hybrid", "not_sure"], {
      message: "Choose a system type or select Not sure yet.",
    }),

    // Step 4: Plans
    budgetBand: z.enum(
      ["under_0.7m", "0.7_to_1m", "1_to_1.5m", "above_1.5m", "not_sure"],
      { message: "Select a budget range." },
    ),
    financingInterest: z.enum(["yes", "no"], {
      message: "Indicate whether you are interested in financing options.",
    }),
    timing: z.enum(
      ["within_1_month", "1_to_3_months", "3_to_6_months", "just_exploring"],
      { message: "Select your target timeline." },
    ),

    // Step 5: Contact
    whatsapp: pakistanWhatsappSchema,
    consent: z
      .boolean()
      .refine(
        (v) => v === true,
        "Please agree to WhatsApp verification and 3-installer sharing terms.",
      ),

    // Anti-spam & optional estimator context
    suggestedKwNote: z.string().trim().max(20).optional(),
    website: z.string().max(200).optional(),
    formLoadedAt: z.number().finite(),
  })
  .superRefine((data, ctx) => {
    if (!data.usableRoofNotSure && data.usableRoofAreaSqFt) {
      const area = Number(data.usableRoofAreaSqFt.replace(/,/g, ""));
      if (!Number.isFinite(area) || area < 50 || area > 100000) {
        ctx.addIssue({
          code: "custom",
          path: ["usableRoofAreaSqFt"],
          message: "Enter a usable roof area between 50 and 100,000 sq ft.",
        });
      }
    }
    if (!data.sanctionedLoadNotSure && data.sanctionedLoadKw) {
      const kw = Number(data.sanctionedLoadKw);
      if (!Number.isFinite(kw) || kw < 1 || kw > 200) {
        ctx.addIssue({
          code: "custom",
          path: ["sanctionedLoadKw"],
          message: "Enter a sanctioned load between 1 and 200 kW.",
        });
      }
    }
  });

export type BuyerRequestInput = z.infer<typeof buyerRequestSchema>;

export const installerApplicationSchema = z.object({
  companyName: z
    .string()
    .trim()
    .min(2, "Enter your company name.")
    .max(120, "Company name must be 120 characters or fewer."),
  contactName: z
    .string()
    .trim()
    .min(2, "Enter your full name.")
    .max(100, "Contact name must be 100 characters or fewer."),
  whatsapp: pakistanWhatsappSchema,
  aedbClass: z.enum(["C-1", "C-2", "C-3", "none_yet"], {
    message: "Select your AEDB certification class.",
  }),
  pecEngineer: z.enum(["yes", "no"], {
    message: "Indicate whether you have a PEC-registered engineer on staff.",
  }),
  areasServed: z
    .string()
    .trim()
    .min(2, "List the Lahore areas you currently serve.")
    .max(240, "Please keep areas served under 240 characters."),
  monthlyInstalls: z
    .string()
    .trim()
    .min(1, "Enter approximate installs per month.")
    .refine((v) => {
      const num = Number(v);
      return Number.isInteger(num) && num >= 0 && num <= 500;
    }, "Enter a whole number between 0 and 500."),
  notes: z
    .string()
    .trim()
    .max(1000, "Notes must be 1,000 characters or fewer.")
    .optional(),
  consent: z
    .boolean()
    .refine(
      (v) => v === true,
      "Please agree to our review and verification checks.",
    ),
  website: z.string().max(200).optional(),
  formLoadedAt: z.number().finite(),
});

export type InstallerApplicationInput = z.infer<
  typeof installerApplicationSchema
>;
