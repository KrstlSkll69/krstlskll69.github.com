import {
    House,
    Mail,
    Notebook,
    Plane,
    Radio,
    RectangleHorizontal,
} from "lucide-react"
import Bluesky from "@/components/Icons/Bluesky"
import Discord from "@/components/Icons/Discord"
import Github from "@/components/Icons/Github"
import LastFM from "@/components/Icons/LastFM"
import Letterboxd from "@/components/Icons/Letterboxd"
import Steam from "@/components/Icons/Steam"
import StoryGraph from "@/components/Icons/StoryGraph"
import Telegram from "@/components/Icons/Telegram"
import Twitter from "@/components/Icons/Twitter"
import type {
    Contribution,
    Friend,
    Info,
    NavLink,
    Project,
    Skill,
    Social,
} from "./types"

export const siteUrl = "https://krystal.thororen.com"
export const discordUserId = "929208515883569182"
export const pfpFallback =
    "/assets/images/brand/7a394673-1c73-4099-8244-4d3c0f416cbd.png"
export const githubUser = "KrstlSkll69"
export const lastfmUser = "krystalskull_"
export const lastfmApiKey = "ac7abdcfbbad42c788e072bbe43f1be6"
export const steamId = "KrystalSkull69"
export const defaultPronouns = "She/Her, It/Its"

export const liveRefreshSeconds = 15

export const bio =
    "Hi! I'm Krystal! Known as 'Indi/Indiana Jone' within the Discord Client Modding Community. I'm proficient in Markdown, Sass, CSS, HTML, Javascript, Typescript."

export const navLinks: NavLink[] = [
    { text: "Home", href: "/", icon: House },
    { text: "Projects", href: "/projects", icon: Notebook },
    { text: "Now", href: "/now", icon: Radio },
    { text: "88x31", href: "/88x31", icon: RectangleHorizontal },
]

export const information: Info[] = [
    {
        icon: Plane,
        text: "Your Mom's House",
    },
]

export const socials: Social[] = [
    {
        text: "Discord",
        url: `https://discord.com/users/${discordUserId}`,
        icon: Discord,
    },
    {
        text: "Telegram",
        url: "https://t.me/krystalskullofficial",
        icon: Telegram,
    },
    {
        text: "Bluesky",
        url: "https://bsky.app/profile/did:plc:l36smqxi5tikdooukmctmfi6",
        icon: Bluesky,
    },
    {
        text: "Twitter",
        url: "https://twitter.com/krstlskll69",
        icon: Twitter,
    },
    {
        text: "GitHub",
        url: `https://github.com/${githubUser}`,
        icon: Github,
    },
    {
        text: "Last.fm",
        url: `https://www.last.fm/user/${lastfmUser}`,
        icon: LastFM,
    },
    {
        text: "Steam",
        url: `https://steamcommunity.com/id/${steamId}`,
        icon: Steam,
    },
    {
        text: "Letterboxd",
        url: "https://boxd.it/of1VT",
        icon: Letterboxd,
    },
    {
        text: "StoryGraph",
        url: "https://app.thestorygraph.com/profile/junpier_macintosh",
        icon: StoryGraph,
    },
    {
        text: "Email",
        url: "mailto:indianajone@nest.rip",
        icon: Mail,
    },
]

export const skills: Skill[] = [
    {
        text: "Software design",
        description: "Sass, CSS, & HTML",
        progress: 85,
    },
    {
        text: "Software development",
        description: "Visual Studio Code",
        progress: 75,
    },
]

export const projects: Project[] = [
    {
        slug: "equicord",
        start: 2023,
        title: "Equicord",
        description:
            "The other cutest Discord mod, currently the head of support and community manager.",
        url: "https://equicord.org",
        github: "https://github.com/Equicord",
        icon: "/assets/icons/equicord.png",
        tags: ["Discord", "Support", "Community"],
        tasks: ["Head of Support", "Community Manager"],
    },
    {
        slug: "css-snippets",
        start: 2024,
        title: "CSS Snippets",
        description: "A collection of CSS Snippets I made for discord.",
        github: "https://github.com/KrstlSkll69/vc-snippets",
        icon: "/assets/icons/css-snippets.png",
        tags: ["CSS", "Sass", "Discord"],
    },
    {
        slug: "aio-emu-boogie",
        start: 2023,
        title: "AIO Emu Boogie",
        description: "A discord server with 1,400+ people.",
        url: "https://discord.gg/rVpjqJU564",
        icon: "/assets/icons/aio-emu-boogie.png",
        tags: ["Discord", "Community"],
    },
    {
        slug: "nest-rip",
        start: 2024,
        title: "Nest.rip",
        description:
            "An image/file hosting service with a focus on privacy and security.",
        url: "https://nest.rip/",
        icon: "/assets/icons/nest.png",
        tags: ["Privacy", "Hosting"],
    },
    {
        slug: "userpfp",
        start: 2024,
        title: "UserPFP",
        description:
            "A Discord theme/plugin that allows having animated profile pictures without Nitro.",
        github: "https://github.com/UserPFP/UserPFP",
        icon: "/assets/icons/userpfp.png",
        tags: ["CSS", "Discord"],
    },
]

export const contributions: Contribution[] = [
    {
        url: "https://github.com/verticalsync/Suncord",
        img: "https://raw.githubusercontent.com/Equicord/Equibored/main/images/clientMods/suncord/logo.png",
        alt: "suncord",
        name: "Suncord",
    },
    {
        url: "https://github.com/Discord-Client-Encyclopedia-Management/Discord3rdparties",
        img: "https://avatars.githubusercontent.com/u/104919556",
        alt: "discord3rdpartys",
        name: "Discord3rdPartys",
    },
    {
        url: "https://vendroid.nin0.dev",
        img: "https://avatars.githubusercontent.com/u/164646305",
        alt: "vendroidenhanced",
        name: "Vendroid",
    },
    {
        url: "https://github.com/Faf4a/ThemeLibrary",
        img: "https://themes.equicord.org/favicon.ico",
        alt: "themelibrary",
        name: "ThemeLibrary",
    },
]

export const fixedFriends: Friend[] = [
    {
        url: "https://twitch.tv/videbive/home",
        img: "/assets/images/friends/076ae8bb-c75e-43d4-a7de-5f1e8d48cf96.avif",
        alt: "VideBive",
        name: "VideBive",
    },
    {
        url: "https://www.youtube.com/@mamearcadeplaythroughs",
        img: "/assets/images/friends/02628142-cb33-4108-bbf2-6a5368f08678.avif",
        alt: "Adonis",
        name: "Adonis",
    },
]

export const friends: Friend[] = [
    {
        url: "https://www.thororen.com",
        img: "https://www.thororen.com/assets/profile",
        alt: "thororen",
        name: "thororen",
    },
    {
        url: "https://creations.works",
        img: "https://creations.works/api/pfp",
        alt: "creations",
        name: "creations",
    },
    {
        url: "https://github.com/secp192k1",
        img: "/assets/images/friends/alphexo.avif",
        alt: "Alphexo",
        name: "Alphexo",
    },
    {
        url: "https://tesk.page/",
        img: "https://tesk.page/assets/logo-512x512.webp",
        alt: "EvilSkeleton",
        name: "EvilSkeleton",
    },
    {
        url: "https://zaynedrift.com/",
        img: "/assets/images/friends/10e5f8de-3492-4723-acc4-462a4e3d6c2d.avif",
        alt: "Zaynedrift",
        name: "Zayne",
    },
    {
        url: "https://nin0.dev/",
        img: "/assets/images/friends/3f5752e0-e696-4c95-9803-b04a24a14396.avif",
        alt: "nin0 dev",
        name: "nin0dev",
    },
    {
        url: "https://github.com/Jair4x",
        img: "/assets/images/friends/ad2f93fd-6a6b-4457-8de9-1a80dab063dd.avif",
        alt: "Jairo",
        name: "Jair4x",
    },
    {
        url: "https://zoey-on-github.github.io/",
        img: "/assets/images/friends/48652d6f-090f-4a07-a487-c4fc041eeaed.avif",
        alt: "juliethefoxcoon",
        name: "JulieFox",
    },
    {
        url: "https://hhls.xyz/",
        img: "/assets/images/friends/0f3fe256-ff47-4f3b-9d44-032f423c0d09.avif",
        alt: "hahalosahalt",
        name: "hahalosahalt",
    },
    {
        url: "https://sadan.zip/",
        img: "https://sadan.zip/assets/avatar.webp",
        alt: "sadan",
        name: "sadan",
    },
    {
        url: "https://github.com/Bims-sh",
        img: "https://avatars.githubusercontent.com/u/46683337",
        alt: "bims.sh",
        name: "Bims",
    },
    {
        url: "https://mantikafasi.dev/",
        img: "/assets/images/friends/d2e4e58d-7276-4e0e-9e92-83d0c1086fd9.avif",
        alt: "mantikafasi",
        name: "mantikafasi",
    },
    {
        url: "https://github.com/vmohammad24/",
        img: "/assets/images/friends/390d8532-d10a-4e8e-8db6-7b280c959d8c.avif",
        alt: "mohammad",
        name: "vmohammad",
    },
    {
        url: "https://e-z.bio/cortex",
        img: "/assets/images/friends/3f8eabe6-5225-43b5-9ca4-f9066fd168f2.avif",
        alt: "environment.",
        name: "Cortex",
    },
    {
        url: "https://nurmarv.in/",
        img: "/assets/images/friends/1406dbb3-8a79-42bc-be07-570edc7bdc6b.avif",
        alt: "Marvin",
        name: "Marvin",
    },
    {
        url: "https://github.com/SerStars",
        img: "/assets/images/friends/059f7385-40df-4312-bbab-678b3f68720a.avif",
        alt: "SerStars_lol",
        name: "SerStars",
    },
    {
        url: "https://rushii.dev/",
        img: "/assets/images/friends/a20cf785-fe1b-453f-b956-5303931b2add.avif",
        alt: "Rushii",
        name: "Rushii",
    },
    {
        url: "https://rand.mudrhiod.me/",
        img: "/assets/images/friends/b28b3673-32da-4871-933f-452f0c5c865e.avif",
        alt: "Mudrhiod",
        name: "Moodle",
    },
    {
        url: "https://luqenov.dev/",
        img: "https://avatars.githubusercontent.com/u/83366426",
        alt: "g",
        name: "g",
    },
]

export const buttons = [
    {
        label: "KRSTLSKLL (Preferred)",
        file: "9928cb62-df3e-48ee-8a58-c43900e8889c",
    },
    {
        label: "KRSTLSKLL Cat",
        file: "678552e0-b2f0-441c-af7b-483a23360645",
    },
    {
        label: "Krystal",
        file: "krystal",
    },
]

export const avatarFallbacks = new Map<string, string>([
    [discordUserId, pfpFallback],
])
