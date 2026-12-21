import Container from "@ui/shared/Container";
import { useTranslations } from "next-intl";

export default function Header() {
  const t = useTranslations("Header");

  return (
    <header className="border-t border-b border-border border-dashed">
      <Container>
        <div className="p-4 md:p-6">
          <div className="text-2xl font-mono">Newton Schneider</div>
          <div className="text-neutral-600 dark:text-neutral-400">{t("occupation")}</div>
        </div>
      </Container>
    </header>
  );
}
