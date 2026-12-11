import { GitCommitHorizontal } from "lucide-react"
import { liveRefreshSeconds } from "@/consts"
import { createMetadata } from "@/lib/metadata"
import Section from "@/components/Base/Section"
import DiscordEmbed from "@/components/Layout/DiscordEmbed"
import ActivityFeed from "@/components/Widgets/ActivityFeed"
import ListeningSection from "@/components/Widgets/ListeningSection"
import LiveRefresh from "@/components/Widgets/LiveRefresh"
import SteamSection from "@/components/Widgets/SteamSection"

export const dynamic = "force-dynamic"

export const metadata = createMetadata({
    title: "Now | KrystalSkull",
    description:
        "What I'm up to right now: what I'm playing, listening to, and recent GitHub activity.",
    path: "/now",
})

export default function Now() {
    return (
        <>
            <DiscordEmbed page="now" />
            <LiveRefresh seconds={liveRefreshSeconds} />

            <div className="flex flex-col gap-8">
                <SteamSection />
                <ListeningSection />

                <Section icon={GitCommitHorizontal} title="Recent activity">
                    <ActivityFeed />
                </Section>
            </div>
        </>
    )
}
