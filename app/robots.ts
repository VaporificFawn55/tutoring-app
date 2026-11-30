import type { MetadataRoute } from "next";

// The whole app is private (everything sits behind sign-in), so ask crawlers to
// stay out. Only well-behaved bots obey this; real access control lives in
// firestore.rules and App Check.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", disallow: "/" },
  };
}
