"use client";

import { SunIcon } from "@ui/icons/SunIcon";
import { MoonIcon } from "@ui/icons/MoonIcon";
import { useTranslations } from "next-intl";

export default function ThemeSwitcher() {
  const t = useTranslations("Home");

  const toggle = () => {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.theme = dark ? "dark" : "light";
    } catch {}
  };

  return (
    <button
      type="button"
      aria-label={t("theme")}
      title={t("theme")}
      onClick={toggle}
      className="size-8 grid place-items-center cursor-pointer border border-dashed border-neutral-300 dark:border-neutral-800 p-1 hover:bg-neutral-100 hover:border-neutral-400 text-neutral-700 dark:text-neutral-500 dark:hover:border-neutral-700 dark:hover:bg-neutral-900"
    >
      <SunIcon className="col-start-1 row-start-1 size-4.5 transition-all duration-300 motion-reduce:transition-none opacity-100 rotate-0 scale-100 dark:opacity-0 dark:-rotate-90 dark:scale-50" />
      <MoonIcon className="col-start-1 row-start-1 size-4 transition-all duration-300 motion-reduce:transition-none opacity-0 rotate-90 scale-50 dark:opacity-100 dark:rotate-0 dark:scale-100" />
    </button>
  );
}