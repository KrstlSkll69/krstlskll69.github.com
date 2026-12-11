import Box from "@/components/Base/Box"
import { contributions } from "@/consts"

export default function Contributions() {
    return (
        <Box compact className="flex flex-1 items-center">
            <ul className="grid w-full grid-cols-2 gap-3 sm:grid-cols-4">
                {contributions.map((contribution) => (
                    <li key={contribution.name} className="min-w-0">
                        <a
                            href={contribution.url}
                            target="_blank"
                            rel="noreferrer"
                            className="group flex flex-col items-center gap-2 rounded-xl bg-zinc-200 p-3 text-center transition-colors hover:bg-zinc-300 dark:bg-zinc-800 dark:hover:bg-zinc-700/70"
                        >
                            <img
                                src={contribution.img}
                                alt={contribution.alt}
                                width={40}
                                height={40}
                                draggable={false}
                                className="size-10 rounded-lg object-cover select-none"
                            />
                            <span className="w-full truncate text-xs font-medium text-neutral-700 transition-colors group-hover:text-sky-500 dark:text-neutral-200">
                                {contribution.name}
                            </span>
                        </a>
                    </li>
                ))}
            </ul>
        </Box>
    )
}
