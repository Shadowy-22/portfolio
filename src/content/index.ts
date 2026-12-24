import type { Locale } from "@/i18n/routing";
import { en } from "./en";
import { es } from "./es";
import { pt } from "./pt";

const content = { es, en, pt };

export const getContent = (locale: Locale) => content[locale];
