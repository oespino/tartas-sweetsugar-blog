import Head from 'next/head'
import Footer from '../../components/Footer'
import Header from '../../components/Header'
import RecipeBook from '../../components/RecipeBook'
import { getSortedPostsData } from '../../lib/posts'

export default function RecipePage({ posts }) {

    return (
        <div className='flex flex-col min-h-screen'>
            <Head>
                <title>Recetario | Tartas Sweet Sugar</title>
                <meta name="description" content="Web con recetas de postres, tartas y todo tipo de dulces. Aprende repostería siguiendo mis consejos." />
                <link rel="canonical" href="https://www.sweet-sugar.es/recetario"></link>
                <meta property="og:title" content="Recetario | Tartas Sweet Sugar"></meta>
                <meta property="og:description" content="Web con recetas de postres, tartas y todo tipo de dulces. Aprende repostería siguiendo mis consejos."></meta>
                <meta property="og:image" content="https://www.sweet-sugar.es/favicon.png"></meta>
                <meta property="og:type" content="website"></meta>
                <meta name="twitter:card" content="summary_large_image"></meta>
                <meta property="twitter:title" content="Recetario | Tartas Sweet Sugar"></meta>
                <meta property="twitter:description" content="Web con recetas de postres, tartas y todo tipo de dulces. Aprende repostería siguiendo mis consejos."></meta>
                <meta property="twitter:image" content="https://www.sweet-sugar.es/favicon.png"></meta>
                <link rel="icon" href="/favicon.png" />
            </Head>

            <Header />
            <RecipeBook posts={posts} />
            <Footer />
        </div>
    )
}

// Leading signs are ignored, so that "¡¡Tarta de Halloween...!!" is sorted under the T
function sortKey(title) {
    return title.replace(/^[^\p{L}\p{N}]+/u, '')
}

export async function getStaticProps() {
    const posts = getSortedPostsData()
        .map(({ id, title, image }) => ({ id, title, image }))
        .sort((a, b) => sortKey(a.title).localeCompare(sortKey(b.title), 'es'))
    return {
        props: {
            posts
        }
    }
}
