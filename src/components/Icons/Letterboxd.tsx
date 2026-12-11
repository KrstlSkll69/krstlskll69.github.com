import type { LucideProps } from "lucide-react"

export default function Letterboxd({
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
            fill="none"
            {...rest}
        >
            <circle cx="5.2" cy="12" r="3.4" stroke={color} strokeWidth={1.9} />
            <circle cx="12" cy="12" r="3.4" stroke={color} strokeWidth={1.9} />
            <circle
                cx="18.8"
                cy="12"
                r="3.4"
                stroke={color}
                strokeWidth={1.9}
            />
        </svg>
    )
}
