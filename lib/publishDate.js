// Fechas de publicación de los posts. Un post con fecha futura está programado: no se genera su
// página ni aparece en la portada, el recetario, las relacionadas ni el sitemap hasta que llega su
// día (el despliegue diario de .github/workflows/despliegue-diario.yml lo publica).
// En CommonJS para que lo puedan usar tanto lib/posts.js como scripts/generate-sitemap.js.

// El "hoy" es el de España, no el del servidor (Vercel compila en UTC)
const TIME_ZONE = 'Europe/Madrid'

// "YYYY-MM-DD" de la fecha del front matter, o '' si no es válida.
// gray-matter devuelve un string si la fecha va entre comillas y un Date si no.
function toDay(date) {
    const value = date instanceof Date ? date.toISOString() : String(date || '')
    return /^\d{4}-\d{2}-\d{2}/.test(value) ? value.slice(0, 10) : ''
}

function today() {
    // en-CA formatea como YYYY-MM-DD
    return new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE, year: 'numeric', month: '2-digit', day: '2-digit' })
        .format(new Date())
}

// Publicado si su fecha es hoy o anterior. Sin fecha válida no se considera programado.
function isPublished(date, now = today()) {
    const day = toDay(date)
    return day === '' || day <= now
}

module.exports = { toDay, today, isPublished }
