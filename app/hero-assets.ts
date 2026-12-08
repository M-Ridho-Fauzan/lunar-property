import { getImageProps } from "next/image";

import moonlight from "./hero-dark.webp";
import goldenHour from "./hero-light.webp";

export const heroAssets = { dark: moonlight, light: goldenHour };

export const heroSizes = "(max-width: 47.99rem) 100vw, (min-width: 90rem) 72rem, 80vw";

function preloadCandidate(src: typeof moonlight) {
  const { props } = getImageProps({ src, sizes: heroSizes, alt: "" });
  return { src: props.src, srcSet: props.srcSet, sizes: props.sizes };
}

const candidates = JSON.stringify({
  dark: preloadCandidate(heroAssets.dark),
  light: preloadCandidate(heroAssets.light),
}).replace(/</g, "\\u003c");

// The provider's pre-paint script runs before this homepage-specific preload.
export const preloadHero = `(() => {
  const theme = document.documentElement.classList.contains("light") ? "light" : "dark";
  const candidates = ${candidates};
  const image = candidates[theme];
  const link = document.createElement("link");
  link.rel = "preload";
  link.as = "image";
  link.setAttribute("fetchpriority", "high");
  if (image.srcSet && image.sizes) {
    link.setAttribute("imagesrcset", image.srcSet);
    link.setAttribute("imagesizes", image.sizes);
  } else {
    link.href = image.src;
  }
  document.head.append(link);
})();`;
