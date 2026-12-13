import { useRouter } from 'next/router';
import Image from 'next/image'
import Link from 'next/link'

export default function Header() {
    const router = useRouter()

    const headerNavs = [
        {
            title: "INICIO",
            location: '/'
        },
        {
            title: "RECETARIO",
            location: '/recetario'
        },
        {
            title: "SOBRE MÍ",
            location: '/sobre-mi'
        }
    ]

    // The logo hangs over the page, so every page leaves room for it above its content
    return (
        <nav className="relative w-full bg-yellow-800 text-yellow-50 shadow-lg shadow-yellow-900/20 lg:py-8">
            <div className="relative mx-auto flex h-16 w-full max-w-screen-lg items-center justify-end px-4 sm:px-6 lg:h-auto lg:justify-start lg:px-0">
                <Link href="/" className="absolute top-2 left-4 z-30 sm:left-6 lg:-top-2 lg:left-10">
                    <Image alt="Tartas Sweet Sugar" src="/logo.png" height={130} width={100} className="w-14 drop-shadow-md min-[360px]:w-20 lg:w-25" />
                </Link>
                <ul className="flex gap-4 sm:gap-8 lg:gap-2 lg:pl-40">
                    {headerNavs.map(hn => {
                        const active = router.pathname === hn.location
                        return (
                            <li key={hn.location}>
                                <Link
                                    href={hn.location}
                                    aria-current={active ? 'page' : undefined}
                                    className={`block border-b-2 py-2 text-[13px] tracking-wider whitespace-nowrap transition-colors sm:text-sm sm:tracking-widest lg:mx-4 ${active
                                        ? 'border-yellow-100 font-bold text-white'
                                        : 'border-transparent hover:border-yellow-100/60 hover:text-white'}`}
                                >
                                    {hn.title}
                                </Link>
                            </li>
                        )
                    })}
                </ul>
            </div>
        </nav>
    )
}
