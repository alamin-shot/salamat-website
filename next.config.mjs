const nextConfig = {
  devIndicators: {
    position: "bottom-right",
  },
  images: {
    formats: ["image/avif", "image/webp"], // 🔥 add this
    remotePatterns: [
      {
        protocol: "http",
        hostname: "192.168.68.63",
        port: "9000",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "d2c2zgda4zwbg9.cloudfront.net",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "web-api.tekzo.com.bd",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "web-api.salamatinnovation.com",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "web-api.salamatinnovation.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "d2c2zgda4zwbg9.cloudfront.net",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
