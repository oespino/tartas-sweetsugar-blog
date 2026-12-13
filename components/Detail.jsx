import Image from 'next/image'
import { useEffect, useState } from 'react'

const INSTAGRAM_SCRIPT_ID = 'instagram-embed'

// Turns the Instagram placeholders of the page into the actual videos
function loadInstagramVideos() {
    if (window.instgrm) {
        window.instgrm.Embeds.process()
    } else if (!document.getElementById(INSTAGRAM_SCRIPT_ID)) {
        // the script processes the page by itself when it finishes loading
        const script = document.createElement('script')
        script.id = INSTAGRAM_SCRIPT_ID
        script.src = 'https://www.instagram.com/embed.js'
        script.async = true
        document.body.appendChild(script)
    }
}

export default function Detail({ id, title, date, category, image, contentHtml }) {
    const [shareMessage, setShareMessage] = useState('')

    useEffect(() => {
        if (contentHtml.includes('instagram-media')) loadInstagramVideos()
    }, [contentHtml])

    useEffect(() => {
        if (!shareMessage) return
        const timer = setTimeout(() => setShareMessage(''), 3000)
        return () => clearTimeout(timer)
    }, [shareMessage])

    // Opens the share menu of the device or, in browsers without one (Firefox on desktop), copies the link
    async function handleClick() {
        const url = window.location.href
        if (navigator.share) {
            try {
                await navigator.share({ title: `Tartas Sweet Sugar - ${title}`, url })
                return
            } catch (error) {
                // the visitor closed the menu
                if (error.name === 'AbortError') return
            }
        }
        try {
            await navigator.clipboard.writeText(url)
            setShareMessage('¡Enlace copiado!')
        } catch {
            setShareMessage('No se ha podido copiar el enlace')
        }
    }

    return (
        <div>
            <div className='flex items-start justify-between gap-4 pb-6'>
                <h1 className="text-3xl font-bold leading-tight sm:text-4xl">{title}</h1>
                <div className="relative shrink-0">
                    <button
                        type="button"
                        aria-label="Compartir"
                        className="block cursor-pointer rounded-full p-1 transition-opacity hover:opacity-70"
                        onClick={handleClick}
                    >
                        <Image src={`/share_icon.svg`} height={40} width={40} alt='' />
                    </button>
                    <div role="status" className="absolute top-full right-0 z-10 mt-1">
                        {shareMessage && (
                            <p className="rounded-lg bg-yellow-800 px-3 py-2 text-sm font-bold whitespace-nowrap text-yellow-50 shadow-md">{shareMessage}</p>
                        )}
                    </div>
                </div>
            </div>
            <Image
                src={`/images/${image}`}
                height={535}
                width={700}
                sizes="(min-width: 768px) 688px, 100vw"
                alt={title}
                preload
                className="rounded-xl"
                style={{
                    objectFit: "cover",
                    width: "100%",
                    height: "auto"
                }}></Image>
            <div className="py-4" dangerouslySetInnerHTML={{ __html: contentHtml }} />
        </div>
    )
}
