/** @type {import('next').NextConfig} */
const nextConfig = {
  // Si vous utilisez des images externes (ex: Supabase, Cloudinary), ajoutez-les ici
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'elanaucarre.fr', // À restreindre plus tard à votre domaine d'hébergement d'images
      },
    ],
  },
};

module.exports = nextConfig;