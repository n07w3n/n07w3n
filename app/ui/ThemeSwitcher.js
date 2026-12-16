"use client";

import { SunIcon } from "@ui/icons/SunIcon";
import { MoonIcon } from "@ui/icons/MoonIcon";
import { useTranslations } from "next-intl";

export default function ThemeSwitcher() {
  const t = useTranslations("Home");

  return (
    <button
      type="button"
      className="size-8 flex items-center justify-center cursor-pointer border border-dashed border-neutral-300 dark:border-neutral-800 p-1 hover:bg-neutral-100 hover:border-neutral-400 text-neutral-700 dark:text-neutral-500 dark:hover:border-neutral-700 dark:hover:bg-neutral-900"
      title={t("theme")}
      onClick={() => {
        const dark = document.documentElement.classList.toggle("dark");
        localStorage.theme = dark ? "dark" : "light";
      }}
    >
      <SunIcon className="size-5 hidden dark:block" />
      <MoonIcon className="size-4 dark:hidden" />
    </button>
  );
}
