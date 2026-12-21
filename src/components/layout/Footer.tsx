import { Container } from "@/components/ui/Container";
import { Text } from "@/components/ui/Text";
import { getProfile } from "@/lib/content";
import type { Locale } from "@/site.config";

export function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="border-t border-border py-8">
      <Container>
        <Text size="meta" muted>
          © {new Date().getFullYear()} {getProfile(locale).name}
        </Text>
      </Container>
    </footer>
  );
}
