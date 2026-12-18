import { NextResponse, type NextRequest } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

const handleI18nRouting = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  const internalLocale = request.headers.get("X-NEXT-INTL-LOCALE");
  const pathLocale = request.nextUrl.pathname.split("/")[1];

  if (internalLocale && internalLocale === pathLocale) {
    return NextResponse.next();
  }

  return handleI18nRouting(request);
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
