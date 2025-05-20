import React from "react";
import { Check } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

interface BookingProgressIndicatorProps {
  currentStep: number;
  className?: string;
}

export default function BookingProgressIndicator({
  currentStep,
  className = "",
}: BookingProgressIndicatorProps) {
  const { t } = useLanguage();

  // Define the steps of the booking process
  const steps = [
    { id: 1, name: t("Výber termínu", "Date Selection") },
    { id: 2, name: t("Osobné údaje", "Personal Details") },
    { id: 3, name: t("Zhrnutie a platba", "Summary & Payment") },
    { id: 4, name: t("Potvrdenie", "Confirmation") },
  ];

  return (
    <div className={cn("w-full py-4", className)}>
      <nav aria-label="Progress">
        <ol className="flex items-center justify-between w-full">
          {steps.map((step) => {
            const isComplete = currentStep > step.id;
            const isCurrent = currentStep === step.id;

            return (
              <li
                key={step.id}
                className={cn(
                  "relative flex flex-col items-center",
                  isComplete || isCurrent ? "text-black" : "text-gray-400"
                )}
              >
                <div
                  className={cn(
                    "flex items-center justify-center w-8 h-8 rounded-full border",
                    isComplete
                      ? "bg-black text-white border-black"
                      : isCurrent
                      ? "border-black"
                      : "border-gray-300"
                  )}
                >
                  {isComplete ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    <span>{step.id}</span>
                  )}
                </div>
                <div className="mt-2 text-xs text-center font-medium">
                  {step.name}
                </div>
                {step.id !== steps.length && (
                  <div
                    className={cn(
                      "absolute top-4 left-0 -translate-y-1/2 w-full h-px",
                      isComplete ? "bg-black" : "bg-gray-300"
                    )}
                    style={{
                      width: "calc(100% - 2rem)",
                      left: "calc(50% + 1rem)",
                    }}
                  />
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </div>
  );
}