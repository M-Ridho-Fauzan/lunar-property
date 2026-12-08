import { siteConfig } from "@/lib/site-config";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-width footer-row">
        <span>{siteConfig.name}</span>
        {siteConfig.links.instagram && (
          <a className="text-link" href={siteConfig.links.instagram}>Instagram</a>
        )}
        <a className="text-link" href="#top">
          Back to top
        </a>
      </div>
    </footer>
  );
}
