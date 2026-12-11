import { RectangleHorizontal } from "lucide-react"
import { buttons, siteUrl } from "@/consts"
import { createMetadata } from "@/lib/metadata"
import Box from "@/components/Base/Box"
import Section from "@/components/Base/Section"
import DiscordEmbed from "@/components/Layout/DiscordEmbed"
import ButtonPreview from "@/components/Tools/ButtonPreview"
import CopyButton from "@/components/Tools/CopyButton"

export const metadata = createMetadata({
    title: "88x31 | KrystalSkull",
    description: "My 88x31 buttons, ready to put on your site.",
    path: "/88x31",
})

export default function ButtonPage() {
    return (
        <>
            <DiscordEmbed page="88x31" />

            <Section icon={RectangleHorizontal} title="88x31">
                <div className="grid grid-cols-[repeat(auto-fill,minmax(16rem,1fr))] gap-4">
                    {buttons.map(({ label, file }) => (
                        <Box
                            key={file}
                            compact
                            className="flex flex-col items-center gap-3"
                        >
                            <ButtonPreview file={file} label={label} />
                            <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                                {label}
                            </span>
                            <CopyButton
                                label="Copy HTML"
                                text={`<a rel="noreferrer" referrerpolicy="strict-origin" target="_blank" href="${siteUrl}"><img width="88" height="31" alt="Krystal's site" style="image-rendering: pixelated;" src="${siteUrl}/assets/88x31/${file}.gif" /></a>`}
                            />
                        </Box>
                    ))}
                </div>
            </Section>
        </>
    )
}
