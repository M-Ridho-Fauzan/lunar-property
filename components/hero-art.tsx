import Image, { type StaticImageData } from "next/image";

type HeroTheme = "dark" | "light";
const appearances = ["dark", "light"] as const;

export function HeroArt({ images, sizes }: { images: Record<HeroTheme, StaticImageData>; sizes: string }) {
  return (
    <div className="hero-art" aria-hidden="true">
      {appearances.map((appearance) => (
        <div key={appearance} className="hero-frame" data-appearance={appearance}>
          <Image src={images[appearance]} sizes={sizes} fetchPriority="high" alt="" />
        </div>
      ))}
    </div>
  );
}
