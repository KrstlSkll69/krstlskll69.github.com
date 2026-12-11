"use client"

import { useRef } from "react"
import { Download } from "lucide-react"

export default function ButtonPreview({
    file,
    label,
}: {
    file: string
    label: string
}) {
    const ref = useRef<HTMLDialogElement>(null)
    const src = `/assets/88x31/${file}.gif`

    return (
        <>
            <button
                type="button"
                aria-label={`Preview ${label}`}
                onClick={() => ref.current?.showModal()}
                className="my-2 cursor-zoom-in"
            >
                <img
                    src={src}
                    alt={label}
                    width={88}
                    height={31}
                    draggable={false}
                    className="h-[62px] w-[176px] select-none [image-rendering:pixelated]"
                />
            </button>
            <dialog
                ref={ref}
                onClick={(e) =>
                    e.target === e.currentTarget && ref.current?.close()
                }
                className="m-auto max-w-[calc(100vw-2rem)] rounded-2xl border border-zinc-300 bg-zinc-100 p-0 text-neutral-800 backdrop:bg-black/50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-neutral-200"
            >
                <div className="flex flex-col items-center gap-4 p-5">
                    <img
                        src={src}
                        alt={label}
                        width={352}
                        height={124}
                        className="h-auto w-[352px] max-w-full [image-rendering:pixelated]"
                    />
                    <a
                        href={src}
                        download
                        className="flex w-24 items-center justify-center gap-1.5 rounded-lg bg-zinc-200 py-1.5 text-xs font-medium text-neutral-700 transition-colors hover:bg-zinc-300 active:scale-[.97] dark:bg-zinc-800 dark:text-neutral-200 dark:hover:bg-zinc-700"
                    >
                        <Download size={14} />
                        GIF
                    </a>
                </div>
            </dialog>
        </>
    )
}
