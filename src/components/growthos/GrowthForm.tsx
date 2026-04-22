"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Briefcase, Globe, Heart, MessageCircle, Play } from "lucide-react";
import { useForm, useWatch } from "react-hook-form";

import { DotLoader } from "@/components/growthos/DotLoader";
import {
  growthGoals,
  growthInputSchema,
  growthPlatforms,
  type GrowthInputSchema,
} from "@/lib/schemas/growth";
import { cn } from "@/lib/utils";

type GrowthFormProps = {
  loading: boolean;
  onSubmit: (values: GrowthInputSchema) => Promise<void>;
};

const platformMeta = {
  Instagram: { icon: Heart, label: "Instagram" },
  YouTube: { icon: Play, label: "YouTube" },
  LinkedIn: { icon: Briefcase, label: "LinkedIn" },
  WhatsApp: { icon: MessageCircle, label: "WhatsApp" },
  All: { icon: Globe, label: "All" },
} as const;

const EMPTY_GOALS: GrowthInputSchema["goals"] = [];

export function GrowthForm({ loading, onSubmit }: GrowthFormProps) {
  const {
    register,
    control,
    setValue,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<GrowthInputSchema>({
    resolver: zodResolver(growthInputSchema),
    mode: "onChange",
    defaultValues: {
      niche: "",
      city: "",
      goals: [],
      year: 2025,
      platform: "All",
    },
  });

  const selectedGoals = useWatch({ control, name: "goals" }) ?? EMPTY_GOALS;
  const selectedPlatform = useWatch({ control, name: "platform" }) ?? "All";
  const goalSet = new Set(selectedGoals);

  const fieldClass = (hasError?: boolean) =>
    cn(
      "h-11 w-full rounded-[8px] border bg-[color:var(--bg-3)] px-3 text-[15px] text-[color:var(--t1)] outline-none transition-all duration-150 [transition-timing-function:var(--ease)] placeholder:text-[color:var(--t3)] focus:border-[color:var(--b3)] focus:shadow-[0_0_0_3px_rgba(255,255,255,0.04)]",
      hasError ? "border-[rgba(239,68,68,0.5)]" : "border-[color:var(--b1)]",
    );

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-[16px] border border-[color:var(--b1)] bg-[color:var(--bg-2)] p-6 sm:p-8"
    >
      <div className="space-y-5">
        <div>
          <label className="mb-2 block text-[11px] font-medium uppercase tracking-[0.12em] text-[color:var(--t2)]">
            Business niche
          </label>
          <input
            {...register("niche")}
            className={fieldClass(Boolean(errors.niche))}
            placeholder="e.g. Cloud Kitchen, Luxury Watches, Fitness Coaching"
          />
          {errors.niche ? (
            <p className="mt-1 text-[12px] text-[#ef4444]">{errors.niche.message}</p>
          ) : null}
        </div>

        <div>
          <label className="mb-2 block text-[11px] font-medium uppercase tracking-[0.12em] text-[color:var(--t2)]">
            Target market / city
          </label>
          <input
            {...register("city")}
            className={fieldClass(Boolean(errors.city))}
            placeholder="e.g. Mumbai, Dubai, Pan India"
          />
          {errors.city ? (
            <p className="mt-1 text-[12px] text-[#ef4444]">{errors.city.message}</p>
          ) : null}
        </div>

        <div>
          <label className="mb-2 block text-[11px] font-medium uppercase tracking-[0.12em] text-[color:var(--t2)]">
            Growth goals
          </label>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {growthGoals.map((goal) => {
              const selected = goalSet.has(goal);

              return (
                <button
                  key={goal}
                  type="button"
                  onClick={() => {
                    const next = selected
                      ? selectedGoals.filter((item) => item !== goal)
                      : [...selectedGoals, goal];

                    setValue("goals", next, { shouldValidate: true, shouldDirty: true });
                  }}
                  className={cn(
                    "rounded-[6px] border px-3 py-1.5 text-[13px] transition-all duration-150 [transition-timing-function:var(--ease)]",
                    selected
                      ? "border-[color:var(--gold-border)] bg-[color:var(--gold-dim)] text-[color:var(--gold)]"
                      : "border-[color:var(--b1)] bg-[color:var(--bg-3)] text-[color:var(--t2)] hover:border-[color:var(--b3)] hover:text-[color:var(--t1)]",
                  )}
                >
                  {goal}
                </button>
              );
            })}
          </div>
          {errors.goals ? (
            <p className="mt-1 text-[12px] text-[#ef4444]">{errors.goals.message}</p>
          ) : null}
        </div>

        <div>
          <label className="mb-2 block text-[11px] font-medium uppercase tracking-[0.12em] text-[color:var(--t2)]">
            Year
          </label>
          <input
            {...register("year", {
              setValueAs: (value: string) => Number.parseInt(value, 10),
            })}
            type="number"
            className={fieldClass(Boolean(errors.year))}
          />
          {errors.year ? (
            <p className="mt-1 text-[12px] text-[#ef4444]">{errors.year.message}</p>
          ) : null}
        </div>

        <div>
          <label className="mb-2 block text-[11px] font-medium uppercase tracking-[0.12em] text-[color:var(--t2)]">
            Platform
          </label>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
            {growthPlatforms.map((platform) => {
              const meta = platformMeta[platform];
              const Icon = meta.icon;
              const selected = selectedPlatform === platform;

              return (
                <button
                  key={platform}
                  type="button"
                  onClick={() => {
                    setValue("platform", platform, { shouldValidate: true, shouldDirty: true });
                  }}
                  className={cn(
                    "flex flex-col items-center gap-1 rounded-[8px] border px-3 py-2 transition-all duration-150 [transition-timing-function:var(--ease)]",
                    selected
                      ? "border-[color:var(--gold-border)] bg-[color:var(--gold-dim)] text-[color:var(--gold)]"
                      : "border-[color:var(--b1)] bg-[color:var(--bg-3)] text-[color:var(--t2)] hover:border-[color:var(--b3)] hover:text-[color:var(--t1)]",
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <span className="text-[11px]">{meta.label}</span>
                </button>
              );
            })}
          </div>
          {errors.platform ? (
            <p className="mt-1 text-[12px] text-[#ef4444]">{errors.platform.message}</p>
          ) : null}
        </div>
      </div>

      <button
        type="submit"
        disabled={!isValid || loading}
        className="mt-6 flex h-12 w-full items-center justify-center rounded-[8px] bg-[color:var(--gold)] font-[var(--display)] text-[14px] font-semibold tracking-[0.02em] text-black transition-all duration-200 [transition-timing-function:var(--ease)] hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-30"
      >
        {loading ? <DotLoader /> : "Generate My Playbook →"}
      </button>
    </form>
  );
}
