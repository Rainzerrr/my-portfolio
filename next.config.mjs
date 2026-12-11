import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // AVIF puis WebP selon le navigateur.
    formats: ["image/avif", "image/webp"],
    // Garde les images optimisées en cache 31 jours au lieu de 60 s,
    // pour éviter de les recalculer à chaque visite.
    minimumCacheTTL: 2678400,
  },
};

export default withNextIntl(nextConfig);
