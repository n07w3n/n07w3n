import Section from "@ui/Section";
import Tech from "@ui/Tech";
import ContactLine from "@ui/ContactLine";
import Footer from "@ui/Footer";

export default function Home() {
  return (
    <div className="font-sans">
      <Section>
        <div className="text-2xl font-mono">Newton Schneider</div>
        <div className="text-neutral-600 dark:text-neutral-400">Desenvolvedor Full-Stack · Next.js</div>
      </Section>
      <Section>
        <div className="font-mono mb-2">Sobre</div>
        <div className="text-neutral-600 dark:text-neutral-400">
          <p className="max-w-3xl text-balance">
            Desenvolvedor Full Stack. Gosto de entender como as coisas funcionam, simplificar problemas complexos e construir produtos
            digitais que realmente façam sentido para quem utiliza. Há mais de 6 anos desenvolvo e-commerces e aplicações web, hoje com foco
            em Next.js.
          </p>
        </div>
      </Section>
      <Section>
        <div className="font-mono mb-2">Tecnologias</div>
        <div className="flex flex-wrap gap-3">
          <Tech>Next.js</Tech>
          <Tech>JavaScript</Tech>
          <Tech>React</Tech>
          <Tech>Node.js</Tech>
          <Tech>HTML</Tech>
          <Tech>CSS</Tech>
          <Tech>PHP</Tech>
          
          <Tech>Tailwind CSS</Tech>
        </div>
      </Section>
      <Section>
        <div className="font-mono mb-2">Projetos</div>
        <div className="text-neutral-600 dark:text-neutral-400">
          <div>Kood Commerce</div>
          <div>Plataforma de e-commerce headless e composable.</div>
        </div>
      </Section>
      <Section>
        <div className="font-mono mb-2">Contato</div>
        <div className="text-neutral-600 dark:text-neutral-400">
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
        <Footer />
      </Section>
    </div>
  );
}
