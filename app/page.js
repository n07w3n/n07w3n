import Section from "@ui/Section";
import Tech from "@ui/Tech";
import ContactLine from "@ui/ContactLine";
import Footer from "@ui/Footer";

export default function Home() {
  return (
    <div className="font-sans">
      <Section>
        <div className="text-2xl font-mono">Newton Schneider</div>
      </Section>
      <Section>
        <div className="font-mono mb-2">Sobre</div>
        <div className="text-neutral-500 dark:text-neutral-400">
          <p>Desenvolvedor Full-Stack com mais de 6 anos de experiência no desenvolvimento de e-commerces e aplicações web.</p>
          <p>Atualmente focado em desenvolvimento moderno com Next.js.</p>
        </div>
      </Section>
      <Section>
        <div className="font-mono mb-2.5">Tecnologias</div>
        <div className="flex flex-wrap gap-3">
          <Tech>HTML</Tech>
          <Tech>CSS</Tech>
          <Tech>JavaScript</Tech>
          <Tech>PHP</Tech>
          <Tech>Node.js</Tech>
          <Tech>React</Tech>
          <Tech>Next.js</Tech>
          <Tech>Tailwind CSS</Tech>
        </div>
      </Section>
      <Section>
        <div className="font-mono mb-2">Projetos</div>
        <div className="text-neutral-500 dark:text-neutral-400">
          <div>Kood Commerce</div>
          <div>Plataforma de e-commerce headless e composable.</div>
        </div>
      </Section>
      <Section>
        <div className="font-mono mb-2">Contato</div>
        <div className="text-neutral-500 dark:text-neutral-400">
          <p className="mb-3">Quer conversar sobre uma vaga ou projeto? Entre em contato por qualquer um destes canais.</p>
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
        <Footer/>
      </Section>
    </div>
  );
}
