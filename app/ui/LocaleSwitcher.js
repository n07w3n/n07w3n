"use client";
import { useLocale, useTranslations } from "next-intl";
import { setLocale } from "@/app/actions/locale";

export function LocaleSwitcher() {
  const locale = useLocale();
  const t = useTranslations("Home");

  return (
    <select
      value={locale}
      onChange={(e) => {
        setLocale(e.target.value);
        e.target.blur();
      }}
      className="font-mono text-sm cursor-pointer h-8 px-1 border border-dashed border-neutral-300 dark:border-neutral-800 p-1 hover:bg-neutral-100 hover:border-neutral-400 text-neutral-700 dark:text-neutral-500 dark:hover:border-neutral-700 dark:hover:bg-neutral-900 focus:text-foreground outline-0"
      title={t("language")}
    >
      <option value="en">English</option>
      <option value="pt-BR">Português</option>
    </select>
  );
}
