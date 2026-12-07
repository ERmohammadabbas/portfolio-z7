import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

type SectionIntroProps = {
  eyebrow: string
  title: string
  description?: ReactNode
  alignment?: "left" | "center"
  className?: string
}

export function SectionIntro({
  eyebrow,
  title,
  description,
  alignment = "center",
  className,
}: SectionIntroProps) {
  const centered = alignment === "center"

  return (
    <div className={cn(centered ? "text-center" : "text-left", className)}>
      <p className={cn("mb-4 inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#c4f56b] sm:text-[11px]", centered && "justify-center")}>
        <span className="h-px w-7 bg-current" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="font-serif text-3xl font-medium leading-[1.08] tracking-[-0.04em] text-[#f4f6f1] sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && (
        <p className={cn("mt-5 max-w-3xl text-base leading-7 text-[#a9b0a1] sm:text-lg sm:leading-8", centered && "mx-auto")}>
          {description}
        </p>
      )}
    </div>
  )
}
