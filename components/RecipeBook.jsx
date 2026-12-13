import { useState } from 'react'
import PreviewSmall from './PreviewSmall'

// Lowercase and without accents, so that "limon" finds "Limón"
function normalize(text) {
    return text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
}

export default function RecipeBook({ posts }) {
    const [search, setSearch] = useState('')

    const words = normalize(search).split(/\s+/).filter(Boolean)
    const results = posts.filter(post => {
        const title = normalize(post.title)
        return words.every(word => title.includes(word))
    })

    return (
        <main className="mx-auto w-full max-w-screen-lg grow px-4 pt-16 pb-16 sm:pt-20">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <h1 className="text-4xl font-bold">Recetario</h1>
                    <div className="mt-3 h-1 w-16 rounded-full bg-yellow-800/30"></div>
                </div>
                <input
                    type="search"
                    value={search}
                    onChange={event => setSearch(event.target.value)}
                    placeholder="Buscar receta..."
                    aria-label="Buscar receta"
                    className="w-full rounded-full bg-white px-5 py-3 shadow-sm ring-1 ring-yellow-800/20 placeholder:text-yellow-800/70 sm:w-72"
                />
            </div>
            <p role="status" className="mt-6 mb-4">
                {results.length === 0
                    ? 'No hay ninguna receta con ese nombre. Prueba con otra palabra.'
                    : `${results.length} ${results.length === 1 ? 'receta' : 'recetas'}`}
            </p>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
                {results.map(post => (
                    <PreviewSmall key={post.id} id={post.id} title={post.title} image={post.image} compact />
                ))}
            </div>
        </main>
    )
}
