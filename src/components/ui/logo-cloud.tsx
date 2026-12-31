import Image from "next/image";

export function LogoCloud({
  items,
}: {
  items: { name: string; src: string }[];
}) {
  if (!items.length) return null;

  return (
    <div className="flex flex-wrap items-center justify-center gap-8">
      {items.map((item) => (
        // Replace with verified client or partner logos only.
        <Image
          key={item.name}
          src={item.src}
          alt={item.name}
          width={140}
          height={48}
          className="h-10 w-auto opacity-70"
        />
      ))}
    </div>
  );
}
