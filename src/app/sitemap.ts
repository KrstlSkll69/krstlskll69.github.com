import type { MetadataRoute } from "next"
import { projects, siteUrl } from "@/consts"

const pages = ["", "/projects", "/now", "/88x31"]

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        ...pages.map((path) => ({ url: `${siteUrl}${path}` })),
        ...projects.map(({ slug }) => ({
            url: `${siteUrl}/projects/${slug}`,
        })),
    ]
}
