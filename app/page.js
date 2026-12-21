import Footer from "@ui/footer/Footer";
import Header from "@ui/header/Header";
import Badge from "@ui/shared/Badge";
import ContactLine from "@ui/shared/ContactLine";
import Container from "@ui/shared/Container";
import Section from "@ui/shared/Section";
import SectionTitle from "@ui/shared/SectionTitle";
import Cross from "@ui/shared/Cross";
import { useTranslations } from "next-intl";

export default function Home() {
  const t = useTranslations("Home");

  return (
    <>
      <Container className="h-3 md:h-auto md:min-h-3 md:flex-1">
        <Cross className="left-[-0.5px] bottom-[-0.5px] -translate-x-1/2 translate-y-1/2" />
      </Container>
      <Header />
      <main className="divide-y divide-dashed divide-border">
        <Section>
          <SectionTitle>{t("about.title")}</SectionTitle>
          <p className="text-neutral-600 dark:text-neutral-400 max-w-3xl text-balance">{t("about.description")}</p>
        </Section>
        <Section>
          <SectionTitle>{t("technologies")}</SectionTitle>
          <div className="text-neutral-600 dark:text-neutral-400 flex flex-wrap gap-3">
            <Badge>Next.js</Badge>
            <Badge>React</Badge>
            <Badge>JavaScript</Badge>
            <Badge>Tailwind CSS</Badge>
            <Badge>Node.js</Badge>
            <Badge>PHP</Badge>
          </div>
        </Section>
        <Section>
          <SectionTitle>{t("experience.title")}</SectionTitle>
          <div className="flex flex-col gap-3 text-neutral-600 dark:text-neutral-400">
            {t.raw("experience.items").map((item) => (
              <div key={item.title}>
                <div className="text-neutral-700 dark:text-neutral-300">{item.title}</div>
                <div className="text-sm mb-2">
                  {item.role} · {item.period}
                </div>
                <p className="max-w-3xl text-balance">{item.description}</p>
              </div>
            ))}
          </div>
        </Section>
        <Section>
          <SectionTitle>{t("contact.title")}</SectionTitle>
          <p className="text-neutral-600 dark:text-neutral-400 max-w-3xl text-balance mb-2">{t("contact.description")}</p>
          <div className="font-mono text-neutral-600 dark:text-neutral-400 text-sm space-y-1.5">
            <ContactLine label="E-mail" href="mailto:n07w3n@proton.me" external={false}>
              n07w3n@proton.me
            </ContactLine>
            <ContactLine label="GitHub" href="https://github.com/n07w3n">
              github.com/n07w3n
            </ContactLine>
            <ContactLine label="LinkedIn" href="https://linkedin.com/in/n07w3n">
              linkedin.com/in/n07w3n
            </ContactLine>
          </div>
        </Section>
      </main>
      <Footer />
      <Container className="h-3 md:h-auto md:min-h-3 md:flex-1">
        <Cross className="right-[-0.5px] top-[-0.5px] translate-x-1/2 -translate-y-1/2" />
      </Container>
    </>
  );
}
