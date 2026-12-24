import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// Elige español o inglés según el idioma del navegador.
export default createMiddleware(routing);

export const config = {
  matcher: "/((?!api|_next|_vercel|.*opengraph-image.*|.*\\..*).*)",
};
