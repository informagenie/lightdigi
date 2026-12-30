import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"]
  },
  // Copie du PDF jointe aux e-mails : lue par la route, jamais servie publiquement.
  outputFileTracingIncludes: {
    "/api/top-100": ["./private/**/*"]
  },
  redirects() {
    return [
      {
        // Ancienne adresse publique du PDF, déjà partagée : elle mène au formulaire.
        source: "/documents/light-digital-top-100-edition-2026.pdf",
        destination: "/top-100#recevoir",
        permanent: false
      }
    ];
  }
};

export default nextConfig;
