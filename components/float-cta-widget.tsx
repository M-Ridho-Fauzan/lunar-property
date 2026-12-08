import { IconBrandWhatsapp } from "@tabler/icons-react";

export default function FloatCtaWidget({ label = "Preview inquiry" }: { label?: string }) {
  return (
    <a className="float-cta-bg" href="#inquiry">
      <IconBrandWhatsapp aria-hidden="true" className="text-green-900 dark:text-green-400" />
      <span className="font-bold">{label}</span>
    </a>
  );
}
