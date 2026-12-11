import type { LucideProps } from "lucide-react"

export default function StoryGraph({
    size = 24,
    color = "currentColor",
    ...rest
}: LucideProps) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill={color}
            {...rest}
        >
            <rect x="3" y="4" width="3.6" height="14" rx="0.8" />
            <rect x="8.2" y="4" width="3.6" height="14" rx="0.8" />
            <rect
                x="14.5"
                y="3.8"
                width="3.6"
                height="14.2"
                rx="0.8"
                transform="rotate(-16 16.3 11)"
            />
            <rect x="2.5" y="19.5" width="19" height="2" rx="1" />
        </svg>
    )
}
