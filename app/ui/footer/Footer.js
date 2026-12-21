import { cacheLife } from "next/cache";
import Container from "@ui/shared/Container";
import LocaleSwitcher from "@ui/footer/LocaleSwitcher";
import ThemeSwitcher from "@ui/footer/ThemeSwitcher";

async function getCurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await getCurrentYear();

  return (
    <footer className="border-t border-b border-border border-dashed">
      <Container>
        <div className="p-4 md:p-6">
          <div className="flex items-center">
            <div className="text-sm font-mono text-neutral-500">&copy; {year} Newton Schneider.</div>
            <div className="ml-auto flex gap-4">
              <LocaleSwitcher />
              <ThemeSwitcher />
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
