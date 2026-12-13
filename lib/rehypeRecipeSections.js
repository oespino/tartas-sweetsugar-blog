// Plugin de rehype que envuelve partes de la receta para poder darles estilo propio:
// - la sección "## INGREDIENTES...", hasta el siguiente "## "
// - el vídeo de Instagram del final, con la frase que lo presenta
// Uso: .use(rehypeRecipeSections, { ingredients: 'rounded-2xl', video: 'mt-10' })
export default function rehypeRecipeSections({ ingredients = '', video = '' } = {}) {
    return function transformer(tree) {
        wrapIngredients(tree, ingredients)
        wrapFinalVideo(tree, video)
    }
}

const isElement = (node, tagName) => node?.type === 'element' && node.tagName === tagName
const isBlank = node => node.type === 'text' && node.value.trim() === ''

function wrap(tree, start, end, tagName, classes) {
    const children = tree.children.slice(start, end)
    tree.children.splice(start, end - start, {
        type: 'element',
        tagName,
        properties: { className: classes.split(/\s+/).filter(Boolean) },
        children
    })
}

function textOf(node) {
    return node.type === 'text' ? node.value : (node.children ?? []).map(textOf).join('')
}

function wrapIngredients(tree, classes) {
    const start = tree.children.findIndex(node => isElement(node, 'h2') && /^\s*INGREDIENTES/i.test(textOf(node)))
    if (start === -1) return
    const next = tree.children.findIndex((node, index) => index > start && isElement(node, 'h2'))
    wrap(tree, start, next === -1 ? tree.children.length : next, 'section', classes)
}

function wrapFinalVideo(tree, classes) {
    const content = tree.children.filter(node => !isBlank(node))
    const last = content.at(-1)
    // El HTML escrito en el markdown llega como un nodo "raw"
    if (last?.type !== 'raw' || !last.value.includes('instagram-media')) return
    const intro = content.at(-2)
    const start = tree.children.indexOf(isElement(intro, 'p') ? intro : last)
    wrap(tree, start, tree.children.length, 'div', classes)
}
