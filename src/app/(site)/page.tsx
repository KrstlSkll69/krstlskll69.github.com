import Link from "next/link"
import {
    Activity,
    ArrowRight,
    Globe,
    Hammer,
    Highlighter,
    Share2,
    Star,
    Users,
} from "lucide-react"
import { projects } from "@/consts"
import { createMetadata } from "@/lib/metadata"
import { isActive } from "@/lib/projects"
import Section from "@/components/Base/Section"
import ProjectGrid from "@/components/Cards/ProjectGrid"
import DiscordEmbed from "@/components/Layout/DiscordEmbed"
import Contributions from "@/components/Profile/Contributions"
import Friends from "@/components/Profile/Friends"
import Hero from "@/components/Profile/Hero"
import Skills from "@/components/Profile/Skills"
import Socials from "@/components/Profile/Socials"
import LiveWidgets from "@/components/Widgets/LiveWidgets"

export const revalidate = 3600

export const metadata = createMetadata({
    title: "KrystalSkull",
    description:
        "Known as 'Indi/Indiana Jone' within the Discord Client Modding Community.",
    path: "/",
})

export default function Home() {
    const current = projects.filter(isActive)

    return (
        <>
            <DiscordEmbed />

            <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_24rem]">
                <Section icon={Highlighter} title="Me">
                    <Hero />
                </Section>

                <Section icon={Activity} title="Live">
                    <LiveWidgets className="xl:grid-cols-1" />
                </Section>
            </div>

            <Section
                icon={Hammer}
                title="Projects"
                action={
                    <Link
                        href="/projects"
                        className="flex items-center gap-1 hover:text-sky-500"
                    >
                        All projects <ArrowRight size={14} />
                    </Link>
                }
            >
                <ProjectGrid projects={current} />
            </Section>

            <div className="grid gap-8 lg:grid-cols-2">
                <Section icon={Star} title="Skills">
                    <Skills />
                </Section>

                <Section icon={Globe} title="Contributions">
                    <Contributions />
                </Section>
            </div>

            <div className="grid gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
                <Section icon={Share2} title="Find me">
                    <Socials />
                </Section>

                <Section icon={Users} title="Friends">
                    <Friends />
                </Section>
            </div>
        </>
    )
}
