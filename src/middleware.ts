import { NextRequest, NextResponse } from "next/server";
import { normalizeLegacyPath, REDIRECTS } from "@/lib/redirects";

export function middleware(req: NextRequest) {
  const normalized = normalizeLegacyPath(req.nextUrl.pathname);
  const target = REDIRECTS[normalized];
  if (target) {
    const url = req.nextUrl.clone();
    url.pathname = target;
    return NextResponse.redirect(url, 301);
  }

  if (
    /^\/(fr|en)(\/|$)/.test(normalized) ||
    /^\/(api|admin|_next)(\/|$)/.test(normalized) ||
    /^\/(sitemap\.xml|robots\.txt|llms\.txt)$/.test(normalized)
  ) {
    return NextResponse.next();
  }

  // Unmatched non-legacy root path: render the branded bilingual 404 with a real 404 status.
  const rewrite = req.nextUrl.clone();
  rewrite.pathname = `/fr${req.nextUrl.pathname}`;
  return NextResponse.rewrite(rewrite);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|images/).*)"],
};
