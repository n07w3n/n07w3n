"use client";

import { SunIcon } from "@ui/icons/SunIcon";
import { MoonIcon } from "@ui/icons/MoonIcon";
import { useTranslations } from "next-intl";

export default function ThemeSwitcher() {
  const t = useTranslations("Footer");

  function toggleTheme() {
    const dark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", dark ? "dark" : "light");
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      title={t("theme")}
      className="text-neutral-600 dark:text-neutral-400 hover:text-foreground cursor-pointer border border-dashed border-border hover:border-border-strong size-8 flex items-center justify-center"
    >
      <SunIcon className="size-4 dark:hidden" />
      <MoonIcon className="size-3.5 hidden dark:block" />
    </button>
  );
}