import { contactLink, mainNav, mobileNav } from "@/content/navigation";

import { Footer } from "./footer";
import { Navbar } from "./navbar/navbar";

/**
 * Navbar + main + footer, shared by every marketing page. `footer={false}`
 * is for pages whose Figma frames have no footer (Work listing).
 */
export function SiteShell({ children, footer = true }: { children: React.ReactNode; footer?: boolean }) {
  return (
    <div className="relative">
      <Navbar items={mainNav} mobileItems={mobileNav} contact={contactLink} />
      <main id="main">{children}</main>
      {footer && <Footer />}
    </div>
  );
}
