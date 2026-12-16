import Section from "@ui/Section";
import Tech from "@ui/Tech";
import ContactLine from "@ui/ContactLine";
import Footer from "@ui/Footer";
import { useTranslations } from "next-intl";

export default function Home() {
  const t = useTranslations("Home");

  return (
    <div className="font-sans">
      <Section>
        <div className="text-2xl font-mono">Newton Schneider</div>
        <div className="text-neutral-600 dark:text-neutral-400">{t("occupation")}</div>
      </Section>
      <Section>
        <div className="font-mono mb-2">{t("about.title")}</div>
        <div className="text-neutral-600 dark:text-neutral-400">
          <p className="max-w-3xl text-balance">{t("about.description")}</p>
        </div>
      </Section>
      <Section>
        <div className="font-mono mb-2">{t("technologies")}</div>
        <div className="flex flex-wrap gap-3">
          <Tech>Next.js</Tech>
          <Tech>JavaScript</Tech>
          <Tech>React</Tech>
          <Tech>Node.js</Tech>
          <Tech>HTML</Tech>
          <Tech>CSS</Tech>
          <Tech>Tailwind CSS</Tech>
          <Tech>PHP</Tech>
        </div>
      </Section>
      <Section>
        <div className="font-mono mb-2">{t("projects.title")}</div>
        <div className="text-neutral-600 dark:text-neutral-400">
          <div>{t("projects.items.kood_commerce.title")}</div>
          <div>{t("projects.items.kood_commerce.description")}</div>
        </div>
      </Section>
      <Section>
        <div className="font-mono mb-2">{t("contact.title")}</div>
        <div className="text-neutral-600 dark:text-neutral-400">
          <p className="mb-3">{t("contact.description")}</p>
          <ul className="flex flex-col gap-1 font-mono text-sm">
            <ContactLine label="E-mail" href="mailto:n07w3n@proton.me" external={false}>
              n07w3n@proton.me
            </ContactLine>
            <ContactLine label="GitHub" href="https://github.com/n07w3n">
              github.com/n07w3n
            </ContactLine>
            <ContactLine label="LinkedIn" href="https://linkedin.com/in/n07w3n">
              linkedin.com/in/n07w3n
            </ContactLine>
          </ul>
        </div>
      </Section>
      <Section>
        <Footer />
      </Section>
    </div>
  );
}
