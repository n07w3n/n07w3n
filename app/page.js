import Section from "@ui/Section";
import Tech from "@ui/Tech";
import ContactLine from "@ui/ContactLine";
import Footer from "@ui/Footer";
import { useTranslations } from "next-intl";
import Header from "@ui/Header";
import Cross from "@ui/Cross";

export default function Home() {
  const t = useTranslations("Home");

  return (
    <div className="font-sans md:flex-1 flex flex-col">
      <div className="flex flex-col h-3 md:h-auto md:flex-1">
        <div className="relative flex-1 mx-3 border-l border-r border-dashed border-neutral-300 dark:border-neutral-900 md:max-w-7xl md:mx-auto md:w-full">
          <Cross className="left-[-0.5px] bottom-[-0.5px] -translate-x-1/2 translate-y-1/2" />
        </div>
      </div>
      <Header>
        <div className="text-2xl font-mono">Newton Schneider</div>
        <div className="text-neutral-600 dark:text-neutral-400">{t("occupation")}</div>
      </Header>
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
        <div className="font-mono mb-2">{t("experience.title")}</div>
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
      <div className="flex flex-col h-3 md:h-auto md:flex-1">
        <div className="relative flex-1 mx-3 border-l border-r border-dashed border-neutral-300 dark:border-neutral-900 md:max-w-7xl md:mx-auto md:w-full">
          <Cross className="right-[-0.5px] top-[-0.5px] translate-x-1/2 -translate-y-1/2" />
        </div>
      </div>
    </div>
  );
}
