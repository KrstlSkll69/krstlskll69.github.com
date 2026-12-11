import { bio, discordUserId, projects, siteUrl, socials } from "@/consts"
import { createCache } from "@/lib/daily-cache"
import { getProject, isActive, yearRange } from "@/lib/projects"
import { excerpt } from "@/lib/text"
import type { Project } from "@/types"

const ACCENT_COLOR = 0x04a4ec
const SOCIALS_BLACKLIST = ["discord", "email"]

interface Link {
    label: string
    url: string
}

interface EmbedImage {
    url: string
    description: string
}

const linkRows = (links: Link[]) =>
    Array.from({ length: Math.ceil(links.length / 5) }, (_, i) => ({
        type: 1,
        components: links.slice(i * 5, i * 5 + 5).map(({ label, url }) => ({
            type: 2,
            style: 5,
            url,
            label,
        })),
    }))

async function loadAvatarHash(userId: string) {
    const res = await fetch(`https://lanyard.equicord.org/v1/users/${userId}`, {
        cache: "no-store",
        signal: AbortSignal.timeout(3000),
    })
    if (!res.ok) throw new Error(`Lanyard responded ${res.status}`)

    const json = await res.json()
    return (json?.data?.discord_user?.avatar as string | undefined) ?? null
}

const getAvatarHash = createCache(loadAvatarHash, {
    ttl: 1000 * 60 * 5,
    retryAfter: 1000 * 30,
})

async function getAvatar(): Promise<EmbedImage> {
    const hash = await getAvatarHash(discordUserId)

    return {
        url: `${siteUrl}/assets/profile${hash ? `?v=${hash}` : ""}`,
        description: "My avatar",
    }
}

const FAVICON: EmbedImage = {
    url: `${siteUrl}/favicon.png`,
    description: "Site icon",
}

const header = (content: string, icon: EmbedImage) => ({
    type: 9,
    components: [{ type: 10, content }],
    accessory: {
        type: 11,
        media: { url: icon.url },
        description: icon.description,
    },
})

export function siteEmbed(avatar: EmbedImage) {
    const currentProjects = projects.filter((p) => !p.end).slice(0, 3)

    return {
        type: 17,
        accent_color: ACCENT_COLOR,
        components: [
            header(`# KrystalSkull\n${bio}`, avatar),
            { type: 14 },
            {
                type: 10,
                content: `**Projects**\n${currentProjects
                    .map((p) => `[${p.title}](${p.url ?? p.github ?? siteUrl})`)
                    .join(" • ")}`,
            },
            { type: 14, spacing: 1 },
            ...linkRows(
                socials
                    .filter(
                        (s) =>
                            !SOCIALS_BLACKLIST.includes(s.text.toLowerCase()) &&
                            /^https?:\/\//.test(s.url),
                    )
                    .map((s) => ({ label: s.text, url: s.url })),
            ),
        ],
    }
}

export function projectEmbed(project: Project, avatar: EmbedImage) {
    const { slug, title, description, details, icon, url, github } = project

    const about = excerpt([description, ...(details ?? [])].join(" "), 280)
    const status = `${isActive(project) ? "Active" : "Past"} · ${yearRange(project)}`

    const links: Link[] = []
    if (url) links.push({ label: "Website", url })
    if (github) links.push({ label: "Source", url: github })
    links.push({ label: "Project page", url: `${siteUrl}/projects/${slug}` })

    return {
        type: 17,
        accent_color: ACCENT_COLOR,
        components: [
            header(
                `# ${title}\n${about}\n-# ${status}`,
                icon
                    ? { url: `${siteUrl}${icon}`, description: `${title} icon` }
                    : avatar,
            ),
            { type: 14, spacing: 1 },
            ...linkRows(links),
        ],
    }
}

export function pageEmbed(
    title: string,
    description: string,
    icon: EmbedImage,
) {
    return {
        type: 17,
        accent_color: ACCENT_COLOR,
        components: [header(`# ${title}\n${description}`, icon)],
    }
}

const PAGE_INFO: Record<
    string,
    { title: string; description: string; icon?: EmbedImage }
> = {
    projects: {
        title: "Projects",
        description:
            "Projects and communities I'm building and contributing to.",
    },
    now: {
        title: "Now",
        description:
            "A live snapshot of what I'm playing, listening to, and recent GitHub activity.",
    },
    "88x31": {
        title: "88x31",
        description: "My 88x31 buttons, ready to put on your site.",
        icon: FAVICON,
    },
}

export async function getEmbed(params: URLSearchParams) {
    const page = params.get("page")
    const slug = params.get("slug")
    const avatar = await getAvatar()

    if (page === "project" && slug) {
        const project = getProject(slug)
        return project ? projectEmbed(project, avatar) : null
    }

    const info = page ? PAGE_INFO[page] : undefined
    return info
        ? pageEmbed(info.title, info.description, info.icon ?? avatar)
        : siteEmbed(avatar)
}
