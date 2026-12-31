"use client";

import { useEffect, useRef, type ComponentType } from "react";
import { CloudUpload, Factory, Radio, RefreshCcw, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

type LogoItem = {
  name: string;
  src?: string;
  icon?: ComponentType<{ className?: string }>;
};

const engineeringLogos: LogoItem[] = [
  { name: "React", src: "https://cdn.simpleicons.org/react/61DAFB" },
  { name: "Next.js", src: "https://cdn.simpleicons.org/nextdotjs/000000" },
  { name: "Angular", src: "https://cdn.simpleicons.org/angular/DD0031" },
  { name: "Vue", src: "https://cdn.simpleicons.org/vuedotjs/4FC08D" },
  { name: "Node.js", src: "https://cdn.simpleicons.org/nodedotjs/5FA04E" },
  { name: "Python", src: "https://cdn.simpleicons.org/python/3776AB" },
  { name: "Java", src: "https://cdn.simpleicons.org/openjdk/437291" },
  { name: ".NET", src: "https://cdn.simpleicons.org/dotnet/512BD4" },
  { name: "Go", src: "https://cdn.simpleicons.org/go/00ADD8" },
  { name: "React Native", src: "https://cdn.simpleicons.org/react/61DAFB" },
  { name: "Flutter", src: "https://cdn.simpleicons.org/flutter/02569B" },
  { name: "iOS", src: "https://cdn.simpleicons.org/apple/000000" },
  { name: "Android", src: "https://cdn.simpleicons.org/android/3DDC84" },
  { name: "TypeScript", src: "https://cdn.simpleicons.org/typescript/3178C6" },
  { name: "Docker", src: "https://cdn.simpleicons.org/docker/2496ED" },
  { name: "Kubernetes", src: "https://cdn.simpleicons.org/kubernetes/326CE5" },
];

const aiDataLogos: LogoItem[] = [
  { name: "Generative AI", src: "https://cdn.simpleicons.org/googlegemini/8E75B2" },
  { name: "LLM Applications", src: "https://cdn.simpleicons.org/huggingface/FFD21E" },
  { name: "AI Assistants", src: "https://cdn.simpleicons.org/anthropic/191919" },
  { name: "RAG Systems", src: "https://cdn.simpleicons.org/langchain/1C3C3C" },
  { name: "Machine Learning", src: "https://cdn.simpleicons.org/pytorch/EE4C2C" },
  { name: "Predictive Analytics", src: "https://cdn.simpleicons.org/tensorflow/FF6F00" },
  { name: "Data Engineering", src: "https://cdn.simpleicons.org/apacheairflow/017CEE" },
  { name: "Data Warehousing", src: "https://cdn.simpleicons.org/snowflake/29B5E8" },
  { name: "Data Lakes", src: "https://cdn.simpleicons.org/databricks/FF3621" },
  { name: "Data Governance", icon: ShieldCheck },
  { name: "Business Intelligence", src: "https://cdn.simpleicons.org/metabase/509EE3" },
  { name: "Data Visualization", src: "https://cdn.simpleicons.org/grafana/F46800" },
  { name: "ETL / ELT", src: "https://cdn.simpleicons.org/airbyte/615EFF" },
  { name: "Data Migration", src: "https://cdn.simpleicons.org/googlecloud/4285F4" },
];

const cloudLogos: LogoItem[] = [
  { name: "AWS", src: "/logos/aws.svg" },
  { name: "Microsoft Azure", src: "/logos/azure.svg" },
  { name: "Google Cloud", src: "https://cdn.simpleicons.org/googlecloud/4285F4" },
  { name: "Kubernetes", src: "https://cdn.simpleicons.org/kubernetes/326CE5" },
  { name: "Docker", src: "https://cdn.simpleicons.org/docker/2496ED" },
  { name: "CI/CD", src: "https://cdn.simpleicons.org/githubactions/2088FF" },
  { name: "Infrastructure as Code", src: "https://cdn.simpleicons.org/terraform/7B42BC" },
  { name: "Cloud migration", icon: CloudUpload },
  { name: "Cloud modernization", icon: RefreshCcw },
  { name: "Observability", src: "https://cdn.simpleicons.org/prometheus/E6522C" },
  { name: "Infrastructure management", src: "https://cdn.simpleicons.org/ansible/EE0000" },
];

const industrialLogos: LogoItem[] = [
  { name: "Siemens", src: "https://cdn.simpleicons.org/siemens/009999" },
  { name: "Rockwell Automation", src: "https://cdn.simpleicons.org/rockwellautomation/CD163F" },
  { name: "Schneider Electric", src: "https://cdn.simpleicons.org/schneiderelectric/3DCD58" },
  { name: "Mitsubishi Electric", src: "https://cdn.simpleicons.org/mitsubishi/E60012" },
  { name: "Ignition", src: "https://cdn.simpleicons.org/inductiveautomation/202020" },
  { name: "MQTT", src: "https://cdn.simpleicons.org/mqtt/660066" },
  { name: "OPC UA", icon: Radio },
  { name: "Node-RED", src: "https://cdn.simpleicons.org/nodered/8F0000" },
  { name: "Grafana", src: "https://cdn.simpleicons.org/grafana/F46800" },
  { name: "AWS", src: "/logos/aws.svg" },
  { name: "Microsoft Azure", src: "/logos/azure.svg" },
  { name: "Cloudflare", src: "https://cdn.simpleicons.org/cloudflare/F38020" },
  { name: "Tailscale", src: "https://cdn.simpleicons.org/tailscale/242424" },
  { name: "SCADA / HMI", icon: Factory },
];

export function TechLogoMarquee({ className }: { className?: string }) {
  return (
    <LogoMarquee
      items={engineeringLogos}
      label="Technologies we work with"
      className={className}
    />
  );
}

export function AiDataLogoMarquee({ className }: { className?: string }) {
  return (
    <LogoMarquee
      items={aiDataLogos}
      label="AI and data capabilities"
      speed={0.85}
      className={className}
    />
  );
}

export function CloudLogoMarquee({ className }: { className?: string }) {
  return (
    <LogoMarquee
      items={cloudLogos}
      label="Cloud and DevOps platforms"
      speed={0.8}
      itemClassName="w-[176px]"
      className={className}
    />
  );
}

export function IndustrialLogoMarquee({ className }: { className?: string }) {
  return (
    <LogoMarquee
      items={industrialLogos}
      label="Industrial automation and OT platforms"
      speed={0.8}
      itemClassName="w-[176px]"
      className={className}
    />
  );
}

function LogoMarquee({
  items,
  label,
  speed = 0.75,
  itemClassName,
  className,
}: {
  items: LogoItem[];
  label: string;
  speed?: number;
  itemClassName?: string;
  className?: string;
}) {
  const trackRef = useRef<HTMLUListElement>(null);
  const offsetRef = useRef(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let frame = 0;

    const tick = () => {
      const halfWidth = track.scrollWidth / 2;
      offsetRef.current -= speed;
      if (halfWidth > 0 && Math.abs(offsetRef.current) >= halfWidth) {
        offsetRef.current = 0;
      }
      track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
      frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [speed]);

  const sequence = [...items, ...items];

  return (
    <div
      className={cn("relative overflow-hidden py-3", className)}
      aria-label={label}
    >
      <ul
        ref={trackRef}
        className="logo-marquee-track flex w-max gap-5 will-change-transform"
      >
        {sequence.map((item, index) => (
          <li
            key={`${item.name}-${index}`}
            className={cn(
              "flex h-[124px] w-[164px] shrink-0 flex-col items-center justify-center gap-3 rounded-xl border border-line bg-white shadow-[0_1px_2px_rgba(16,20,95,0.04)]",
              itemClassName,
            )}
          >
            {item.src ? (
              <img
                src={item.src}
                alt=""
                width={56}
                height={56}
                className="h-14 w-14 object-contain"
              />
            ) : item.icon ? (
              <span className="grid size-14 place-items-center rounded-lg bg-brand-soft text-brand">
                <item.icon className="size-8" />
              </span>
            ) : null}
            <span className="px-2 text-center text-xs font-medium leading-4 text-ink">
              {item.name}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
