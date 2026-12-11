export default function Footer() {
    return (
        <footer className="flex flex-col items-center gap-2 px-3 py-12 text-center text-sm sm:flex-row sm:justify-between sm:gap-4 sm:text-left">
            <span className="text-neutral-600 dark:text-neutral-400">
                © {new Date().getFullYear()} KrystalSkull
            </span>

            <p className="text-neutral-600 dark:text-neutral-400">
                Skidded from{" "}
                <a
                    href="https://naibuu.dev/"
                    target="_blank"
                    rel="noreferrer"
                    className="underline"
                >
                    Naibuu
                </a>{" "}
                and{" "}
                <a
                    href="https://www.thororen.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="underline"
                >
                    Thororen
                </a>
                .
            </p>
        </footer>
    )
}
