import { ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"

type DemoLinkProps = {
  href: string
  label?: string
  className?: string
}

export function DemoLink({ href, label = "Live demo", className }: DemoLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group inline-flex h-10 items-center gap-2 rounded-3xl border border-border/80 bg-transparent px-4 text-foreground transition-colors duration-200 hover:bg-foreground/[0.02]",
        className
      )}
    >
      <span>{label}</span>
      <ArrowUpRight
        className="h-3.5 w-3.5 shrink-0 transform-gpu origin-center transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-45"
        strokeWidth={1.75}
        aria-hidden
      />
    </a>
  )
}
