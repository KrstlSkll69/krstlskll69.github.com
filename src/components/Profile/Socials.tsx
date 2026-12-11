import Box from "@/components/Base/Box"
import { socials } from "@/consts"

export default function Socials() {
    return (
        <Box
            compact
            className="grid flex-1 grid-cols-2 content-center gap-2 sm:grid-cols-3"
        >
            {socials.map((social) => (
                <a
                    key={social.text}
                    href={social.url}
                    target={
                        social.url.startsWith("mailto:") ? undefined : "_blank"
                    }
                    rel={
                        social.url.startsWith("mailto:")
                            ? undefined
                            : "noreferrer"
                    }
                    className="flex items-center gap-2 rounded-xl bg-zinc-200 px-3 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-zinc-300 hover:text-sky-500 dark:bg-zinc-800 dark:text-neutral-200 dark:hover:bg-zinc-700/70"
                >
                    <social.icon size={18} className="shrink-0" />
                    <span className="truncate">{social.text}</span>
                </a>
            ))}
        </Box>
    )
}
