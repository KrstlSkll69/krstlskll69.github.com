import Box from "@/components/Base/Box"
import { skills } from "@/consts"

export default function Skills() {
    return (
        <Box compact className="flex flex-1 flex-col justify-center gap-4">
            {skills.map((skill) => (
                <div key={skill.text} className="flex flex-col gap-1.5">
                    <div className="flex items-baseline justify-between gap-2">
                        <span className="font-medium text-neutral-800 dark:text-neutral-200">
                            {skill.text}
                        </span>
                        <span className="text-xs font-medium text-neutral-500 tabular-nums dark:text-neutral-400">
                            {skill.progress}%
                        </span>
                    </div>

                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                        {skill.description}
                    </p>

                    <div className="h-3 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                        <div
                            style={{ width: `${skill.progress}%` }}
                            className="h-full rounded-full bg-linear-to-r from-sky-600 to-sky-400"
                        />
                    </div>
                </div>
            ))}
        </Box>
    )
}
