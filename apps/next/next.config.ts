import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";

export default function config(phase: string): NextConfig {
    const nextConfig: NextConfig = {
        output: "export",
        basePath: "/next",
        trailingSlash: true,
        transpilePackages: [
            "@portfolio/data",
            "@portfolio/design-system",
            "@portfolio/translations",
            "@portfolio/types",
            "@portfolio/utils"
        ]
    };

    if (phase === PHASE_DEVELOPMENT_SERVER) {
        nextConfig.redirects = async () => [
            { source: "/", destination: "/next/", basePath: false, permanent: false },
            { source: "/assets/:path*", destination: "/next/assets/:path*", basePath: false, permanent: false },
            { source: "/resume/:path*", destination: "/next/resume/:path*", basePath: false, permanent: false }
        ];
    }

    return nextConfig;
}