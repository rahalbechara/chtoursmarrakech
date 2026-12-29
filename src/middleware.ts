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

  if (normalized.startsWith("/admin")) {
    const isLogin = normalized === "/admin/login";
    const hasSession = Boolean(req.cookies.get("chtours_admin")?.value);
    if (!isLogin && !hasSession) {
      const url = req.nextUrl.clone();
      url.pathname = "/admin/login";
      url.searchParams.set("next", req.nextUrl.pathname);
      return NextResponse.redirect(url);
    }
    if (isLogin && hasSession) {
      const url = req.nextUrl.clone();
      url.pathname = "/admin";
      url.search = "";
      return NextResponse.redirect(url);
    }
    return NextResponse.next();
  }

  if (
    /^\/(fr|en|it|es|ar)(\/|$)/.test(normalized) ||
    /^\/(api|_next)(\/|$)/.test(normalized) ||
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
  matcher: ["/((?!_next/static|_next/image|favicon.ico|images/|flags/).*)"],
};
