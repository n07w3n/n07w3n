import { cookies, headers } from "next/headers";
import { getRequestConfig } from "next-intl/server";

const locales = ["en", "pt-BR"];

export default getRequestConfig(async () => {
  const saved = (await cookies()).get("locale")?.value;
  const lang = (await headers()).get("accept-language")?.split(",")[0].split("-")[0];
  const browser = locales.find((l) => l.split("-")[0] === lang);
  const locale = [saved, browser].find((l) => l && locales.includes(l)) ?? "pt-BR";

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});