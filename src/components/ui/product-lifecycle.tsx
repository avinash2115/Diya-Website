import {
  Boxes,
  CheckCircle2,
  Code2,
  Lightbulb,
  Package,
  PenTool,
  Rocket,
  Search,
  Target,
  TrendingUp,
} from "lucide-react";
import { productLifecycle } from "@/data/engagement";
import { cn } from "@/lib/utils";

const icons = {
  lightbulb: Lightbulb,
  search: Search,
  target: Target,
  "pen-tool": PenTool,
  boxes: Boxes,
  package: Package,
  code: Code2,
  "check-circle": CheckCircle2,
  rocket: Rocket,
  "trending-up": TrendingUp,
} as const;

export function ProductLifecycleGrid({ className }: { className?: string }) {
  return (
    <ol className={cn("grid gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5", className)}>
      {productLifecycle.map((item) => {
        const Icon = icons[item.icon];
        return (
          <li
            key={item.title}
            className="flex flex-col items-center rounded-xl border border-line bg-white px-4 py-6 text-center shadow-[0_1px_2px_rgba(16,20,95,0.04)]"
          >
            <span className="grid size-16 place-items-center rounded-lg bg-brand-soft text-brand">
              <Icon className="size-8" aria-hidden />
            </span>
            <p className="mt-4 font-medium text-ink">{item.title}</p>
          </li>
        );
      })}
    </ol>
  );
}
