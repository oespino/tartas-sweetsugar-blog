import Image from 'next/image'
import { useEffect } from 'react'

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

    useEffect(() => {
        if (contentHtml.includes('instagram-media')) loadInstagramVideos()
    }, [contentHtml])

    function handleClick() {
        if (navigator.share) {
            navigator.share({
                title: `Tartas Sweet Sugar - ${title}`,
                url: window.location.href
            })
        }
    }

    return (
        <div>
            <div className='flex items-start justify-between gap-4 pb-6'>
                <h1 className="text-3xl font-bold leading-tight sm:text-4xl">{title}</h1>
                <button
                    type="button"
                    aria-label="Compartir"
                    className="shrink-0 cursor-pointer rounded-full p-1 transition-opacity hover:opacity-70"
                    onClick={handleClick}
                >
                    <Image src={`/share_icon.svg`} height={40} width={40} alt='' />
                </button>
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
