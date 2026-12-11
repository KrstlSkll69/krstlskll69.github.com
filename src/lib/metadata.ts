import type { Metadata } from "next"
import { pfpFallback } from "@/consts"

interface Options {
    title: string
    description: string
    path?: string
    image?: string
}

export function createMetadata({
    title,
    description,
    path,
    image = pfpFallback,
}: Options): Metadata {
    return {
        title,
        description,
        other: { title },
        openGraph: {
            type: "website",
            url: path,
            title,
            description,
            images: image,
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: image,
        },
    }
}
