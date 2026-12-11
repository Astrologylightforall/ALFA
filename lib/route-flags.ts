/** Routes that render without the site chrome (nav, footer, widgets). */
export const isBareRoute = (pathname: string | null) =>
  !!pathname && (pathname.startsWith("/admin") || pathname.startsWith("/lp/"));
export const isLanding = (pathname: string | null) => !!pathname && pathname.startsWith("/lp/");
