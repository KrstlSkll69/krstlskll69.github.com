"use client"

import { User } from "lucide-react"
import Tag from "@/components/Base/Tag"
import { useProfile } from "@/lib/profile"

export default function PronounsTag() {
    const { pronouns } = useProfile()

    return (
        <Tag>
            <User size={14} />
            {pronouns}
        </Tag>
    )
}
