"use client";

import * as React from "react";
import Link from "next/link";
import { useForm, type FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Loader2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import {
  BUDGET_BANDS,
  HOUSE_TYPES,
  ROOF_TYPES,
  SYSTEM_TYPES,
  TIMING_OPTIONS,
  buyerRequestSchema,
  normalizePakistaniWhatsapp,
  type BuyerRequestInput,
} from "@/lib/schemas";
import { BUYER_FORM_COPY, LAHORE_AREA_SUGGESTIONS } from "@/content/forms";
import { submitBuyerRequest } from "@/app/actions";
import { cn, formatPkr } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  FieldError,
  FieldLabel,
  TextInput,
} from "@/components/ui/form-fields";

const STEP_FIELDS: FieldPath<BuyerRequestInput>[][] = [
  ["area", "houseType"],
  ["roofType", "usableRoofAreaSqFt", "usableRoofNotSure", "roofOwnershipConfirmed"],
  ["monthlyBillPkr", "sanctionedLoadKw", "sanctionedLoadNotSure", "systemType"],
  ["budgetBand", "financingInterest", "timing"],
  ["whatsapp", "consent"],
];

function findLabel<T extends readonly { value: string; label: string }[]>(
  list: T,
  val: string,
): string {
  return list.find((item) => item.value === val)?.label ?? val;
}

export function BuyerRequestForm({
  initialSuggestedKw,
  demoMode = false,
}: {
  initialSuggestedKw?: string;
  demoMode?: boolean;
}) {
  const [step, setStep] = React.useState(0);
  const [dismissedKwNote, setDismissedKwNote] = React.useState(false);
  const [serverError, setServerError] = React.useState<string | null>(null);
  const [submitted, setSubmitted] = React.useState(false);
  const [formLoadedAt, setFormLoadedAt] = React.useState(() => Date.now());

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    setError,
    setFocus,
    trigger,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BuyerRequestInput>({
    resolver: zodResolver(buyerRequestSchema),
    shouldUnregister: false,
    mode: "onTouched",
    defaultValues: {
      area: "",
      houseType: "house",
      roofType: "flat_concrete",
      usableRoofNotSure: false,
      usableRoofAreaSqFt: "",
      roofOwnershipConfirmed: false,
      monthlyBillPkr: "",
      sanctionedLoadNotSure: false,
      sanctionedLoadKw: "",
      systemType: "on_grid",
      budgetBand: "0.7_to_1m",
      financingInterest: "no",
      timing: "1_to_3_months",
      whatsapp: "",
      consent: false,
      suggestedKwNote: initialSuggestedKw || "",
      website: "",
      formLoadedAt,
    },
  });

  const values = watch();

  const focusFirstStepError = (fields: FieldPath<BuyerRequestInput>[]) => {
    for (const field of fields) {
      if (errors[field]) {
        setFocus(field);
        return;
      }
    }
  };

  const handleNext = async () => {
    setServerError(null);
    const currentFields = STEP_FIELDS[step];
    const valid = await trigger(currentFields, { shouldFocus: true });
    if (!valid) {
      focusFirstStepError(currentFields);
      return;
    }
    setStep((prev) => Math.min(4, prev + 1));
  };

  const handleBack = () => {
    setServerError(null);
    setStep((prev) => Math.max(0, prev - 1));
  };

  const onSubmit = async (data: BuyerRequestInput) => {
    setServerError(null);
    const result = await submitBuyerRequest({
      ...data,
      formLoadedAt,
    });

    if (!result.ok) {
      if (result.fieldErrors) {
        for (const [key, messages] of Object.entries(result.fieldErrors)) {
          if (messages && messages[0]) {
            setError(key as FieldPath<BuyerRequestInput>, {
              type: "server",
              message: messages[0],
            });
          }
        }
      }
      setServerError(result.message);
      toast.error(result.message);
      return;
    }

    if (!demoMode) {
      toast.success("Request submitted. We'll verify it on WhatsApp.");
    }
    const nextTimestamp = Date.now();
    setFormLoadedAt(nextTimestamp);
    reset({
      area: "",
      houseType: "house",
      roofType: "flat_concrete",
      usableRoofNotSure: false,
      usableRoofAreaSqFt: "",
      roofOwnershipConfirmed: false,
      monthlyBillPkr: "",
      sanctionedLoadNotSure: false,
      sanctionedLoadKw: "",
      systemType: "on_grid",
      budgetBand: "0.7_to_1m",
      financingInterest: "no",
      timing: "1_to_3_months",
      whatsapp: "",
      consent: false,
      suggestedKwNote: "",
      website: "",
      formLoadedAt: nextTimestamp,
    });
    setStep(0);
    setSubmitted(true);
  };

  if (submitted) {
    const copy = demoMode ? BUYER_FORM_COPY.demoSuccess : BUYER_FORM_COPY.success;
    return (
      <div
        role="status"
        className="border border-rule-strong bg-paper-elevated p-6 sm:p-10"
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-solar-ink">
          {copy.eyebrow}
        </p>
        <h2 className="font-editorial mt-3 text-4xl leading-[1.02] text-forest dark:text-ink sm:text-5xl">
          {copy.title}
        </h2>

        {copy.points.length > 0 && (
          <ul className="mt-6 divide-y divide-rule border-y border-rule">
            {copy.points.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 py-4 text-sm leading-relaxed text-ink"
              >
                <Check
                  className="mt-0.5 size-4 shrink-0 text-solar-ink"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href="/">
              <span>Back to home</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={() => setSubmitted(false)}
          >
            Submit another request
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="border border-rule-strong bg-paper-elevated">
      {/* 5-step numbered mono progress indicator */}
      <div className="border-b border-rule-strong bg-paper-muted/50 px-5 py-4 sm:px-8">
        <ol className="grid grid-cols-5 gap-2" aria-label="Request progress">
          {BUYER_FORM_COPY.steps.map((item, idx) => {
            const isCurrent = idx === step;
            const isDone = idx < step;
            return (
              <li key={item.number} className="min-w-0">
                <button
                  type="button"
                  disabled={idx > step}
                  onClick={() => idx < step && setStep(idx)}
                  aria-current={isCurrent ? "step" : undefined}
                  className={cn(
                    "flex min-h-11 w-full flex-col items-start justify-center border-b-2 pb-1.5 text-left transition-colors",
                    isCurrent
                      ? "border-forest text-forest dark:border-gold dark:text-ink"
                      : isDone
                        ? "cursor-pointer border-solar text-ink hover:border-forest"
                        : "cursor-default border-rule text-ink-muted/65",
                  )}
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em]">
                    {item.number}
                  </span>
                  <span className="truncate text-xs font-medium sm:text-sm">
                    {item.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit, () => focusFirstStepError(STEP_FIELDS[step]))}
        noValidate
        className="p-5 sm:p-8"
      >
        {/* Honeypot anti-spam field */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="buyer-website">Website</label>
          <input
            id="buyer-website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register("website")}
          />
        </div>

        {/* Step 1: Where */}
        {step === 0 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-editorial text-3xl text-forest dark:text-ink">
                01. Where is the property in Lahore?
              </h2>
              <p className="mt-1 text-sm text-ink-muted">
                Installers only unlock requests in neighborhoods they serve.
              </p>
            </div>

            <div>
              <FieldLabel htmlFor="buyer-area" required>
                Area or housing society in Lahore
              </FieldLabel>
              <TextInput
                id="buyer-area"
                type="text"
                list="lahore-areas-list"
                placeholder="e.g. Your neighborhood, block, or housing society"
                hasError={Boolean(errors.area)}
                aria-describedby="buyer-area-error"
                className="mt-2"
                {...register("area")}
              />
              <datalist id="lahore-areas-list">
                {LAHORE_AREA_SUGGESTIONS.map((area) => (
                  <option key={area} value={area} />
                ))}
              </datalist>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {LAHORE_AREA_SUGGESTIONS.slice(0, 6).map((area) => (
                  <button
                    key={area}
                    type="button"
                    onClick={() =>
                      setValue("area", area, {
                        shouldValidate: true,
                        shouldDirty: true,
                      })
                    }
                    className={cn(
                      "min-h-9 cursor-pointer rounded-sm border px-2.5 py-1 font-mono text-[11px] transition-colors",
                      values.area.toLowerCase() === area.toLowerCase()
                        ? "border-forest bg-forest text-[#F6F3EC] dark:border-gold dark:bg-gold dark:text-[#0D1512]"
                        : "border-rule-strong bg-paper text-ink-muted hover:text-ink",
                    )}
                  >
                    {area}
                  </button>
                ))}
              </div>
              <FieldError id="buyer-area-error" message={errors.area?.message} />
            </div>

            <fieldset>
              <legend className="text-sm font-medium text-ink">
                Property type <span className="font-mono text-xs text-terracotta">*</span>
              </legend>
              <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {HOUSE_TYPES.map((item) => (
                  <label
                    key={item.value}
                    className={cn(
                      "flex min-h-11 cursor-pointer items-center gap-3 rounded-sm border px-3.5 py-2.5 text-sm transition-colors",
                      values.houseType === item.value
                        ? "border-forest bg-forest/[0.06] text-ink dark:border-gold dark:bg-gold/[0.08]"
                        : "border-rule-strong bg-paper text-ink-muted hover:text-ink",
                    )}
                  >
                    <input
                      type="radio"
                      value={item.value}
                      className="size-4 accent-forest dark:accent-gold"
                      {...register("houseType")}
                    />
                    <span>{item.label}</span>
                  </label>
                ))}
              </div>
              <FieldError message={errors.houseType?.message} />
            </fieldset>
          </div>
        )}

        {/* Step 2: Roof */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-editorial text-3xl text-forest dark:text-ink">
                02. Roof details &amp; decision-maker check
              </h2>
              <p className="mt-1 text-sm text-ink-muted">
                Helps installers estimate structure type and available area.
              </p>
            </div>

            <fieldset>
              <legend className="text-sm font-medium text-ink">
                Roof type <span className="font-mono text-xs text-terracotta">*</span>
              </legend>
              <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {ROOF_TYPES.map((item) => (
                  <label
                    key={item.value}
                    className={cn(
                      "flex min-h-11 cursor-pointer items-center gap-3 rounded-sm border px-3.5 py-2.5 text-sm transition-colors",
                      values.roofType === item.value
                        ? "border-forest bg-forest/[0.06] text-ink dark:border-gold dark:bg-gold/[0.08]"
                        : "border-rule-strong bg-paper text-ink-muted hover:text-ink",
                    )}
                  >
                    <input
                      type="radio"
                      value={item.value}
                      className="size-4 accent-forest dark:accent-gold"
                      {...register("roofType")}
                    />
                    <span>{item.label}</span>
                  </label>
                ))}
              </div>
              <FieldError message={errors.roofType?.message} />
            </fieldset>

            <div>
              <FieldLabel htmlFor="buyer-roof-area">
                Usable unshaded roof area (sq ft, optional)
              </FieldLabel>
              <TextInput
                id="buyer-roof-area"
                type="number"
                inputMode="numeric"
                min={50}
                max={100000}
                placeholder="e.g. 600"
                disabled={values.usableRoofNotSure}
                hasError={Boolean(errors.usableRoofAreaSqFt)}
                className="tabular-nums-mono mt-2"
                {...register("usableRoofAreaSqFt")}
              />
              <label className="mt-2.5 inline-flex min-h-11 cursor-pointer items-center gap-2.5 text-sm text-ink-muted">
                <input
                  type="checkbox"
                  className="size-4 accent-forest dark:accent-gold"
                  {...register("usableRoofNotSure", {
                    onChange: (e) => {
                      if (e.target.checked) {
                        setValue("usableRoofAreaSqFt", "", {
                          shouldValidate: true,
                        });
                      }
                    },
                  })}
                />
                <span>I&apos;m not sure of the exact roof area</span>
              </label>
              <FieldError message={errors.usableRoofAreaSqFt?.message} />
            </div>

            <div className="border-t border-rule pt-4">
              <label className="flex min-h-11 cursor-pointer items-start gap-3 text-sm text-ink">
                <input
                  type="checkbox"
                  className="mt-0.5 size-4 shrink-0 accent-forest dark:accent-gold"
                  {...register("roofOwnershipConfirmed")}
                />
                <span>
                  I own this house or am the decision-maker for a solar
                  installation here.
                  <span className="ml-1 font-mono text-xs text-terracotta">*</span>
                </span>
              </label>
              <FieldError message={errors.roofOwnershipConfirmed?.message} />
            </div>
          </div>
        )}

        {/* Step 3: Power */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-editorial text-3xl text-forest dark:text-ink">
                03. Electricity usage &amp; system preference
              </h2>
              <p className="mt-1 text-sm text-ink-muted">
                Your peak-summer or average bill helps installers size for net billing.
              </p>
            </div>

            {initialSuggestedKw && !dismissedKwNote && (
              <div className="flex items-center justify-between gap-3 border border-rule-strong bg-paper px-4 py-3 text-xs text-ink">
                <p>
                  <span className="font-mono uppercase tracking-[0.1em] text-solar-ink">
                    Note:{" "}
                  </span>
                  Estimator suggested about{" "}
                  <strong className="font-mono font-medium">
                    {initialSuggestedKw} kW
                  </strong>{" "}
                  (kept as context; you can enter your real bill below).
                </p>
                <button
                  type="button"
                  aria-label="Dismiss estimator note"
                  onClick={() => {
                    setDismissedKwNote(true);
                    setValue("suggestedKwNote", "");
                  }}
                  className="inline-flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center text-ink-muted hover:text-ink"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>
            )}

            <div>
              <FieldLabel htmlFor="buyer-bill" required>
                Average monthly electricity bill (PKR)
              </FieldLabel>
              <TextInput
                id="buyer-bill"
                type="number"
                inputMode="numeric"
                min={2000}
                max={2000000}
                placeholder="e.g. 32000"
                hasError={Boolean(errors.monthlyBillPkr)}
                className="tabular-nums-mono mt-2"
                {...register("monthlyBillPkr")}
              />
              <FieldError message={errors.monthlyBillPkr?.message} />
            </div>

            <div>
              <FieldLabel htmlFor="buyer-sanctioned-load">
                Sanctioned load on your LESCO bill (kW, optional)
              </FieldLabel>
              <TextInput
                id="buyer-sanctioned-load"
                type="number"
                inputMode="decimal"
                step="0.5"
                min={1}
                max={200}
                placeholder="e.g. 5"
                disabled={values.sanctionedLoadNotSure}
                hasError={Boolean(errors.sanctionedLoadKw)}
                className="tabular-nums-mono mt-2"
                {...register("sanctionedLoadKw")}
              />
              <label className="mt-2.5 inline-flex min-h-11 cursor-pointer items-center gap-2.5 text-sm text-ink-muted">
                <input
                  type="checkbox"
                  className="size-4 accent-forest dark:accent-gold"
                  {...register("sanctionedLoadNotSure", {
                    onChange: (e) => {
                      if (e.target.checked) {
                        setValue("sanctionedLoadKw", "", {
                          shouldValidate: true,
                        });
                      }
                    },
                  })}
                />
                <span>I&apos;m not sure (printed on your electricity bill)</span>
              </label>
              <FieldError message={errors.sanctionedLoadKw?.message} />
            </div>

            <fieldset>
              <legend className="text-sm font-medium text-ink">
                System type <span className="font-mono text-xs text-terracotta">*</span>
              </legend>
              <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {SYSTEM_TYPES.map((item) => (
                  <label
                    key={item.value}
                    className={cn(
                      "flex min-h-11 cursor-pointer items-center gap-3 rounded-sm border px-3.5 py-2.5 text-sm transition-colors",
                      values.systemType === item.value
                        ? "border-forest bg-forest/[0.06] text-ink dark:border-gold dark:bg-gold/[0.08]"
                        : "border-rule-strong bg-paper text-ink-muted hover:text-ink",
                    )}
                  >
                    <input
                      type="radio"
                      value={item.value}
                      className="size-4 accent-forest dark:accent-gold"
                      {...register("systemType")}
                    />
                    <span>{item.label}</span>
                  </label>
                ))}
              </div>
              <FieldError message={errors.systemType?.message} />
            </fieldset>
          </div>
        )}

        {/* Step 4: Plans */}
        {step === 3 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-editorial text-3xl text-forest dark:text-ink">
                04. Budget &amp; timeline
              </h2>
              <p className="mt-1 text-sm text-ink-muted">
                Installers use this to match panel and inverter options cleanly.
              </p>
            </div>

            <fieldset>
              <legend className="text-sm font-medium text-ink">
                Target budget band <span className="font-mono text-xs text-terracotta">*</span>
              </legend>
              <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {BUDGET_BANDS.map((item) => (
                  <label
                    key={item.value}
                    className={cn(
                      "flex min-h-11 cursor-pointer items-center gap-3 rounded-sm border px-3.5 py-2.5 text-sm transition-colors",
                      values.budgetBand === item.value
                        ? "border-forest bg-forest/[0.06] text-ink dark:border-gold dark:bg-gold/[0.08]"
                        : "border-rule-strong bg-paper text-ink-muted hover:text-ink",
                    )}
                  >
                    <input
                      type="radio"
                      value={item.value}
                      className="size-4 accent-forest dark:accent-gold"
                      {...register("budgetBand")}
                    />
                    <span>{item.label}</span>
                  </label>
                ))}
              </div>
              <FieldError message={errors.budgetBand?.message} />
            </fieldset>

            <fieldset>
              <legend className="text-sm font-medium text-ink">
                Interested in bank solar financing?{" "}
                <span className="font-mono text-xs text-terracotta">*</span>
              </legend>
              <p className="mt-1 text-xs text-ink-muted">
                Note: SolarBoli does not provide financing; this only helps installers know if bank documentation is relevant.
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                {[
                  { value: "no", label: "No, self-funded" },
                  { value: "yes", label: "Yes, exploring financing" },
                ].map((item) => (
                  <label
                    key={item.value}
                    className={cn(
                      "flex min-h-11 cursor-pointer items-center gap-3 rounded-sm border px-3.5 py-2.5 text-sm transition-colors",
                      values.financingInterest === item.value
                        ? "border-forest bg-forest/[0.06] text-ink dark:border-gold dark:bg-gold/[0.08]"
                        : "border-rule-strong bg-paper text-ink-muted hover:text-ink",
                    )}
                  >
                    <input
                      type="radio"
                      value={item.value}
                      className="size-4 accent-forest dark:accent-gold"
                      {...register("financingInterest")}
                    />
                    <span>{item.label}</span>
                  </label>
                ))}
              </div>
              <FieldError message={errors.financingInterest?.message} />
            </fieldset>

            <fieldset>
              <legend className="text-sm font-medium text-ink">
                When are you looking to install?{" "}
                <span className="font-mono text-xs text-terracotta">*</span>
              </legend>
              <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {TIMING_OPTIONS.map((item) => (
                  <label
                    key={item.value}
                    className={cn(
                      "flex min-h-11 cursor-pointer items-center gap-3 rounded-sm border px-3.5 py-2.5 text-sm transition-colors",
                      values.timing === item.value
                        ? "border-forest bg-forest/[0.06] text-ink dark:border-gold dark:bg-gold/[0.08]"
                        : "border-rule-strong bg-paper text-ink-muted hover:text-ink",
                    )}
                  >
                    <input
                      type="radio"
                      value={item.value}
                      className="size-4 accent-forest dark:accent-gold"
                      {...register("timing")}
                    />
                    <span>{item.label}</span>
                  </label>
                ))}
              </div>
              <FieldError message={errors.timing?.message} />
            </fieldset>
          </div>
        )}

        {/* Step 5: Contact + Review Summary */}
        {step === 4 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-editorial text-3xl text-forest dark:text-ink">
                05. WhatsApp contact &amp; review
              </h2>
              <p className="mt-1 text-sm text-ink-muted">
                We verify your request on WhatsApp before sharing it with at most 3 installers.
              </p>
            </div>

            <div>
              <FieldLabel htmlFor="buyer-whatsapp" required>
                WhatsApp number (Pakistan)
              </FieldLabel>
              <TextInput
                id="buyer-whatsapp"
                type="tel"
                autoComplete="tel"
                placeholder="0300 1234567 or +923001234567"
                hasError={Boolean(errors.whatsapp)}
                className="tabular-nums-mono mt-2"
                {...register("whatsapp")}
              />
              {normalizePakistaniWhatsapp(values.whatsapp) && (
                <p className="mt-1 font-mono text-[11px] text-solar-ink">
                  Formatted as {normalizePakistaniWhatsapp(values.whatsapp)}
                </p>
              )}
              <FieldError message={errors.whatsapp?.message} />
            </div>

            {/* Review summary of steps 1–4 before final submit */}
            <div className="border border-rule-strong bg-paper p-4 sm:p-5">
              <div className="flex items-center justify-between border-b border-rule pb-2.5">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  Review your request
                </h3>
                <span className="font-mono text-[11px] text-ink-muted">
                  Click Edit to adjust
                </span>
              </div>

              <dl className="mt-3 divide-y divide-rule text-xs sm:text-sm">
                <div className="flex items-start justify-between gap-4 py-2.5">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                      01 Location
                    </dt>
                    <dd className="mt-0.5 text-ink">
                      {values.area || "—"} · {findLabel(HOUSE_TYPES, values.houseType)}
                    </dd>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(0)}
                    className="link-underline min-h-9 shrink-0 font-mono text-[11px] text-ink-muted hover:text-ink"
                  >
                    Edit
                  </button>
                </div>

                <div className="flex items-start justify-between gap-4 py-2.5">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                      02 Roof
                    </dt>
                    <dd className="mt-0.5 text-ink">
                      {findLabel(ROOF_TYPES, values.roofType)} ·{" "}
                      {values.usableRoofNotSure
                        ? "Area not sure"
                        : values.usableRoofAreaSqFt
                          ? `${values.usableRoofAreaSqFt} sq ft`
                          : "Area not specified"}
                    </dd>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="link-underline min-h-9 shrink-0 font-mono text-[11px] text-ink-muted hover:text-ink"
                  >
                    Edit
                  </button>
                </div>

                <div className="flex items-start justify-between gap-4 py-2.5">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                      03 Power
                    </dt>
                    <dd className="mt-0.5 text-ink">
                      {values.monthlyBillPkr
                        ? formatPkr(Number(values.monthlyBillPkr.replace(/,/g, "")))
                        : "—"}{" "}
                      / mo ·{" "}
                      {values.sanctionedLoadNotSure
                        ? "Load not sure"
                        : values.sanctionedLoadKw
                          ? `${values.sanctionedLoadKw} kW load`
                          : "Load not specified"}{" "}
                      · {findLabel(SYSTEM_TYPES, values.systemType)}
                    </dd>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="link-underline min-h-9 shrink-0 font-mono text-[11px] text-ink-muted hover:text-ink"
                  >
                    Edit
                  </button>
                </div>

                <div className="flex items-start justify-between gap-4 py-2.5">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                      04 Plans
                    </dt>
                    <dd className="mt-0.5 text-ink">
                      {findLabel(BUDGET_BANDS, values.budgetBand)} ·{" "}
                      {values.financingInterest === "yes"
                        ? "Financing interest"
                        : "Self-funded"}{" "}
                      · {findLabel(TIMING_OPTIONS, values.timing)}
                    </dd>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="link-underline min-h-9 shrink-0 font-mono text-[11px] text-ink-muted hover:text-ink"
                  >
                    Edit
                  </button>
                </div>
              </dl>
            </div>

            <div>
              <label className="flex min-h-11 cursor-pointer items-start gap-3 text-sm leading-relaxed text-ink">
                <input
                  type="checkbox"
                  className="mt-1 size-4 shrink-0 accent-forest dark:accent-gold"
                  {...register("consent")}
                />
                <span>
                  I agree to be contacted on WhatsApp and for my request details to be
                  shared only with up to 3 installers who unlock it. See our{" "}
                  <Link
                    href="/privacy"
                    className="underline underline-offset-4 hover:text-forest dark:hover:text-ink"
                  >
                    privacy policy (draft)
                  </Link>
                  .
                  <span className="ml-1 font-mono text-xs text-terracotta">*</span>
                </span>
              </label>
              <FieldError message={errors.consent?.message} />
            </div>
          </div>
        )}

        {/* Inline server error banner */}
        {serverError && (
          <div
            role="alert"
            className="mt-5 border border-terracotta bg-terracotta/10 px-4 py-3 text-sm text-terracotta"
          >
            {serverError}
          </div>
        )}

        {/* Navigation footer */}
        <div className="mt-8 flex items-center justify-between gap-4 border-t border-rule-strong pt-6">
          {step > 0 ? (
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={handleBack}
              disabled={isSubmitting}
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              <span>Back</span>
            </Button>
          ) : (
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
              Step {step + 1} of 5
            </span>
          )}

          {step < 4 ? (
            <Button type="button" size="lg" onClick={handleNext}>
              <span>Next</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          ) : (
            <Button type="submit" size="lg" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <span>Submit request</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </>
              )}
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}
