"use client"

import { useEffect, useState } from "react"
import Box from "@/components/Base/Box"
import { fixedFriends, friends } from "@/consts"
import type { Friend } from "@/types"

function shuffle<T>(array: T[]): T[] {
    const copy = [...array]
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[copy[i], copy[j]] = [copy[j], copy[i]]
    }
    return copy
}

export default function Friends() {
    const [list, setList] = useState<Friend[]>(() => [
        ...fixedFriends,
        ...friends,
    ])

    useEffect(() => {
        setList([...fixedFriends, ...shuffle(friends)])
    }, [])

    return (
        <Box compact className="relative flex-1 lg:p-0">
            <div className="max-h-64 scrollbar-none overflow-y-auto lg:absolute lg:inset-0 lg:max-h-none [&::-webkit-scrollbar]:hidden">
                <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-3 lg:p-4 xl:grid-cols-4">
                    {list.map((friend) => (
                        <li key={friend.name} className="min-w-0">
                            <a
                                href={friend.url}
                                title={friend.name}
                                target="_blank"
                                rel="noreferrer"
                                className="group flex flex-col items-center gap-1.5 rounded-xl p-1.5 text-center transition-colors hover:bg-zinc-200 dark:hover:bg-zinc-800"
                            >
                                <img
                                    src={friend.img ?? friend.fallback}
                                    alt={friend.alt}
                                    width={40}
                                    height={40}
                                    loading="lazy"
                                    draggable={false}
                                    className="size-10 rounded-full object-cover transition-transform select-none group-hover:scale-105"
                                />
                                <span className="w-full truncate text-xs font-medium text-neutral-700 transition-colors group-hover:text-sky-500 dark:text-neutral-200">
                                    {friend.name}
                                </span>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </Box>
    )
}
