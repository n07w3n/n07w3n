import { cookies, headers } from "next/headers";
import { getRequestConfig } from "next-intl/server";

const locales = ["en", "pt-BR"];

export default getRequestConfig(async () => {
  const saved = (await cookies()).get("locale")?.value;
  const browser = (await headers()).get("accept-language")?.split(",")[0];
  const locale = [saved, browser].find((l) => l && locales.includes(l)) ?? "en";
  
  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});
