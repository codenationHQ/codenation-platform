const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'res.cloudinary.com' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },

  transpilePackages: ['@codenation/ui', '@codenation/lib'],

  reactStrictMode: true,
}

module.exports = nextConfig