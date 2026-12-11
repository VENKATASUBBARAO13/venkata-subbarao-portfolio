import { techIcon } from "@/lib/tech-icons";

/** Small official logo shown inside a technology badge; renders nothing if no logo exists. */
export default function TechIcon({ name }: { name: string }) {
  const icon = techIcon(name);
  if (!icon) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={icon.src}
      alt=""
      aria-hidden="true"
      width={14}
      height={14}
      loading="lazy"
      className={`h-3.5 w-3.5 shrink-0 object-contain ${icon.invertInDark ? "dark:invert" : ""}`}
    />
  );
}
