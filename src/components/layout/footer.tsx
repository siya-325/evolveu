import Link from "next/link";

import { Container } from "@/components/layout/container";
import { siteConfig } from "@/config/site";
import { navigation } from "@/content/navigation";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <Container className="flex flex-wrap items-center justify-between gap-4 py-6 text-sm text-muted-foreground">
        <p>{siteConfig.name}</p>
        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap items-center gap-4">
            {navigation.footer.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-foreground">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </footer>
  );
}
