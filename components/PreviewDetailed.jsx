import Image from "next/image"
import Link from 'next/link'

export default function PreviewDetailed({ id, title, image, summary }) {

    return (
        <article>
            <Link
                href={`/post/${id}`}
                className="group grid overflow-hidden rounded-2xl bg-white shadow-md shadow-yellow-800/10 ring-1 ring-yellow-800/10 transition-shadow duration-300 hover:shadow-xl hover:shadow-yellow-800/15 md:grid-cols-[3fr_2fr]"
            >
                <div className="relative aspect-700/535 w-full overflow-hidden md:min-h-full">
                    <Image
                        alt={title}
                        src={`/images/${image}`}
                        height={535}
                        width={700}
                        sizes="(min-width: 1024px) 600px, (min-width: 768px) 60vw, 100vw"
                        preload
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                    />
                </div>
                <div className="flex flex-col items-start justify-center p-6 lg:p-10">
                    <p className="text-sm font-bold tracking-widest uppercase opacity-80">Última receta</p>
                    <h2 className="mt-2 text-3xl font-bold leading-tight lg:text-4xl">{title}</h2>
                    <p className="mt-4 text-lg leading-relaxed">{summary}</p>
                    <span className="mt-6 rounded-full bg-yellow-800 px-6 py-3 font-bold text-yellow-50 transition-colors group-hover:bg-yellow-900">
                        Ver receta
                    </span>
                </div>
            </Link>
        </article>
    )
}
