import { Archive, Globe, Hammer } from "lucide-react"
import { projects } from "@/consts"
import { createMetadata } from "@/lib/metadata"
import { isActive } from "@/lib/projects"
import Section from "@/components/Base/Section"
import ProjectGrid from "@/components/Cards/ProjectGrid"
import DiscordEmbed from "@/components/Layout/DiscordEmbed"
import Contributions from "@/components/Profile/Contributions"

export const metadata = createMetadata({
    title: "Projects | KrystalSkull",
    description: "Projects and communities I'm building and contributing to.",
    path: "/projects",
})

export default function Projects() {
    const current = projects.filter(isActive)
    const past = projects.filter((project) => !isActive(project))

    return (
        <>
            <DiscordEmbed page="projects" />

            <Section icon={Hammer} title="Current">
                <ProjectGrid projects={current} />
            </Section>

            {past.length > 0 && (
                <Section icon={Archive} title="Past">
                    <ProjectGrid projects={past} />
                </Section>
            )}

            <Section icon={Globe} title="Contributions">
                <Contributions />
            </Section>
        </>
    )
}
