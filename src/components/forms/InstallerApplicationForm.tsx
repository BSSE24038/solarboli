"use client";

import * as React from "react";
import Link from "next/link";
import { useForm, type FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { toast } from "sonner";
import {
  AEDB_CLASSES,
  installerApplicationSchema,
  normalizePakistaniWhatsapp,
  type InstallerApplicationInput,
} from "@/lib/schemas";
import { INSTALLER_FORM_COPY } from "@/content/forms";
import { submitInstallerApplication } from "@/app/actions";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  FieldError,
  FieldLabel,
  TextArea,
  TextInput,
} from "@/components/ui/form-fields";

export function InstallerApplicationForm({
  demoMode = false,
}: {
  demoMode?: boolean;
}) {
  const [serverError, setServerError] = React.useState<string | null>(null);
  const [submitted, setSubmitted] = React.useState(false);
  const [formLoadedAt, setFormLoadedAt] = React.useState(() => Date.now());

  const {
    register,
    handleSubmit,
    watch,
    setError,
    setFocus,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InstallerApplicationInput>({
    resolver: zodResolver(installerApplicationSchema),
    mode: "onTouched",
    defaultValues: {
      companyName: "",
      contactName: "",
      whatsapp: "",
      aedbClass: "C-2",
      pecEngineer: "yes",
      areasServed: "",
      monthlyInstalls: "",
      notes: "",
      consent: false,
      website: "",
      formLoadedAt,
    },
  });

  const values = watch();

  const focusFirstError = () => {
    const order: FieldPath<InstallerApplicationInput>[] = [
      "companyName",
      "contactName",
      "whatsapp",
      "aedbClass",
      "pecEngineer",
      "areasServed",
      "monthlyInstalls",
      "notes",
      "consent",
    ];
    for (const key of order) {
      if (errors[key]) {
        setFocus(key);
        return;
      }
    }
  };

  const onSubmit = async (data: InstallerApplicationInput) => {
    setServerError(null);
    const result = await submitInstallerApplication({
      ...data,
      formLoadedAt,
    });

    if (!result.ok) {
      if (result.fieldErrors) {
        for (const [key, messages] of Object.entries(result.fieldErrors)) {
          if (messages && messages[0]) {
            setError(key as FieldPath<InstallerApplicationInput>, {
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
      toast.success("Application submitted. We'll follow up on WhatsApp.");
    }
    const nextTimestamp = Date.now();
    setFormLoadedAt(nextTimestamp);
    reset({
      companyName: "",
      contactName: "",
      whatsapp: "",
      aedbClass: "C-2",
      pecEngineer: "yes",
      areasServed: "",
      monthlyInstalls: "",
      notes: "",
      consent: false,
      website: "",
      formLoadedAt: nextTimestamp,
    });
    setSubmitted(true);
  };

  if (submitted) {
    const copy = demoMode
      ? INSTALLER_FORM_COPY.demoSuccess
      : INSTALLER_FORM_COPY.success;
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
            Submit another application
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="border border-rule-strong bg-paper-elevated p-5 sm:p-8">
      <form
        onSubmit={handleSubmit(onSubmit, focusFirstError)}
        noValidate
        className="space-y-5"
      >
        {/* Honeypot anti-spam field */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="installer-website">Website</label>
          <input
            id="installer-website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register("website")}
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <FieldLabel htmlFor="installer-company" required>
              Company name
            </FieldLabel>
            <TextInput
              id="installer-company"
              type="text"
              autoComplete="organization"
              placeholder="e.g. Ravi Solar Engineering"
              hasError={Boolean(errors.companyName)}
              className="mt-2"
              {...register("companyName")}
            />
            <FieldError message={errors.companyName?.message} />
          </div>

          <div>
            <FieldLabel htmlFor="installer-contact" required>
              Contact person name
            </FieldLabel>
            <TextInput
              id="installer-contact"
              type="text"
              autoComplete="name"
              placeholder="Full name"
              hasError={Boolean(errors.contactName)}
              className="mt-2"
              {...register("contactName")}
            />
            <FieldError message={errors.contactName?.message} />
          </div>
        </div>

        <div>
          <FieldLabel htmlFor="installer-whatsapp" required>
            WhatsApp number (Pakistan)
          </FieldLabel>
          <TextInput
            id="installer-whatsapp"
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

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <fieldset>
            <legend className="text-sm font-medium text-ink">
              AEDB certification class{" "}
              <span className="font-mono text-xs text-terracotta">*</span>
            </legend>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {AEDB_CLASSES.map((item) => (
                <label
                  key={item.value}
                  className={cn(
                    "flex min-h-11 cursor-pointer items-center gap-2 rounded-sm border px-3 py-2 text-xs transition-colors sm:text-sm",
                    values.aedbClass === item.value
                      ? "border-forest bg-forest/[0.06] text-ink dark:border-gold dark:bg-gold/[0.08]"
                      : "border-rule-strong bg-paper text-ink-muted hover:text-ink",
                  )}
                >
                  <input
                    type="radio"
                    value={item.value}
                    className="size-4 accent-forest dark:accent-gold"
                    {...register("aedbClass")}
                  />
                  <span>{item.label}</span>
                </label>
              ))}
            </div>
            <FieldError message={errors.aedbClass?.message} />
          </fieldset>

          <fieldset>
            <legend className="text-sm font-medium text-ink">
              PEC-registered engineer on staff?{" "}
              <span className="font-mono text-xs text-terracotta">*</span>
            </legend>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {[
                { value: "yes", label: "Yes" },
                { value: "no", label: "No" },
              ].map((item) => (
                <label
                  key={item.value}
                  className={cn(
                    "flex min-h-11 cursor-pointer items-center gap-2 rounded-sm border px-3 py-2 text-sm transition-colors",
                    values.pecEngineer === item.value
                      ? "border-forest bg-forest/[0.06] text-ink dark:border-gold dark:bg-gold/[0.08]"
                      : "border-rule-strong bg-paper text-ink-muted hover:text-ink",
                  )}
                >
                  <input
                    type="radio"
                    value={item.value}
                    className="size-4 accent-forest dark:accent-gold"
                    {...register("pecEngineer")}
                  />
                  <span>{item.label}</span>
                </label>
              ))}
            </div>
            <FieldError message={errors.pecEngineer?.message} />
          </fieldset>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <FieldLabel htmlFor="installer-areas" required>
              Areas of Lahore served
            </FieldLabel>
            <TextInput
              id="installer-areas"
              type="text"
              placeholder="e.g. All Lahore, or South / Central Lahore zones"
              hasError={Boolean(errors.areasServed)}
              className="mt-2"
              {...register("areasServed")}
            />
            <FieldError message={errors.areasServed?.message} />
          </div>

          <div>
            <FieldLabel htmlFor="installer-monthly" required>
              Approximate installs per month
            </FieldLabel>
            <TextInput
              id="installer-monthly"
              type="number"
              inputMode="numeric"
              min={0}
              max={500}
              placeholder="e.g. 6"
              hasError={Boolean(errors.monthlyInstalls)}
              className="tabular-nums-mono mt-2"
              {...register("monthlyInstalls")}
            />
            <FieldError message={errors.monthlyInstalls?.message} />
          </div>
        </div>

        <div>
          <FieldLabel htmlFor="installer-notes">
            Notes (optional — office address, inverter brands, etc.)
          </FieldLabel>
          <TextArea
            id="installer-notes"
            placeholder="Share your Lahore office area or brands you commonly install."
            hasError={Boolean(errors.notes)}
            className="mt-2"
            {...register("notes")}
          />
          <FieldError message={errors.notes?.message} />
        </div>

        <div>
          <label className="flex min-h-11 cursor-pointer items-start gap-3 text-sm leading-relaxed text-ink">
            <input
              type="checkbox"
              className="mt-1 size-4 shrink-0 accent-forest dark:accent-gold"
              {...register("consent")}
            />
            <span>
              I confirm these details are accurate and consent to SolarBoli
              verifying my AEDB/PEC credentials and visiting our office before
              listing. See our{" "}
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

        {serverError && (
          <div
            role="alert"
            className="border border-terracotta bg-terracotta/10 px-4 py-3 text-sm text-terracotta"
          >
            {serverError}
          </div>
        )}

        <div className="border-t border-rule-strong pt-5">
          <Button
            type="submit"
            size="lg"
            disabled={isSubmitting}
            className="w-full justify-between sm:w-auto"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                <span>Submitting application...</span>
              </>
            ) : (
              <>
                <span>Submit installer application</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
