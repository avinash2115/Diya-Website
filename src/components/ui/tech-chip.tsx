import {
  Boxes,
  ChartColumn,
  CheckCircle2,
  Cloud,
  Cpu,
  Database,
  Eye,
  Factory,
  KeyRound,
  Layers3,
  Link2,
  PenTool,
  ShieldCheck,
  Sparkles,
  Webhook,
  Workflow,
} from "lucide-react";
import { getTechMark, type TechIconName } from "@/lib/tech-logos";
import { cn } from "@/lib/utils";

const icons: Record<TechIconName, typeof Cpu> = {
  sparkles: Sparkles,
  shield: ShieldCheck,
  database: Database,
  webhook: Webhook,
  cloud: Cloud,
  workflow: Workflow,
  chart: ChartColumn,
  layers: Layers3,
  key: KeyRound,
  eye: Eye,
  boxes: Boxes,
  pen: PenTool,
  check: CheckCircle2,
  cpu: Cpu,
  link: Link2,
  factory: Factory,
};

export function TechChip({ name, className }: { name: string; className?: string }) {
  const mark = getTechMark(name);
  const Icon = mark.kind === "icon" ? icons[mark.name] : null;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-sm text-ink",
        className,
      )}
    >
      {mark.kind === "image" ? (
        <img src={mark.src} alt="" width={18} height={18} className="size-[18px] object-contain" />
      ) : Icon ? (
        <Icon className="size-[18px] text-brand" aria-hidden />
      ) : null}
      {name}
    </span>
  );
}

export function TechChipList({
  items,
  className,
}: {
  items: string[];
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {items.map((item) => (
        <TechChip key={item} name={item} />
      ))}
    </div>
  );
}
