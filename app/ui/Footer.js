import { cacheLife } from "next/cache";
import ThemeSwitcher from "./ThemeSwitcher";
import { LocaleSwitcher } from "./LocaleSwitcher";

async function getCurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await getCurrentYear();

  return (
    <div className="flex items-center">
      <div className="text-neutral-400 font-mono text-sm dark:text-neutral-600">
        &copy; {year} Newton Schneider.
      </div>
      <div className="ml-auto flex items-center gap-4">
        <LocaleSwitcher/>
        <ThemeSwitcher />
      </div>
    </div>
  );
}
