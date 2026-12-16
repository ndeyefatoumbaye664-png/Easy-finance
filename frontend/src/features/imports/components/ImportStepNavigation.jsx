export function ImportStepNavigation({
  steps,
  currentStep,
  onStepSelect,
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3">
      <div className="flex flex-wrap items-center gap-2">
        {steps.map((label, index) => (
          <button
            key={label}
            type="button"
            aria-current={currentStep === index ? "step" : undefined}
            onClick={() => onStepSelect(index)}
            className={`rounded-lg px-3 py-2 text-xs font-medium transition ${
              currentStep === index
                ? "bg-teal-600 text-white"
                : index < currentStep
                  ? "bg-teal-50 text-teal-700"
                  : "bg-slate-100 text-slate-500"
            }`}
          >
            {index + 1}. {label}
          </button>
        ))}
      </div>
    </div>
  );
}
