"use client";
import { setLocale } from "@/app/actions/locale";
import { useLocale, useTranslations } from "next-intl";

export default function LocaleSwitcher() {
  const locale = useLocale();
  const t = useTranslations("Footer");

  return (
    <select
      value={locale}
      onChange={(e) => {
        setLocale(e.target.value);
        e.target.blur();
      }}
      title={t("language")}
      className="text-neutral-600 dark:text-neutral-400 hover:text-foreground cursor-pointer text-sm font-mono border border-dashed border-border hover:border-border-strong h-8 px-1"
    >
      <option value="en">English</option>
      <option value="pt-BR">Português</option>
    </select>
  );
}
