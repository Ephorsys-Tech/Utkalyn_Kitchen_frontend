export const getLocalDate = (date = new Date()) => {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')

    return `${year}-${month}-${day}`
}

// Convert MongoDB date values into YYYY-MM-DD.
export const toDateKey = date => {
    if (!date) return ''

    if (typeof date === 'string') {
        const dateOnlyMatch = date.match(/^(\d{4}-\d{2}-\d{2})/)
        if (dateOnlyMatch) return dateOnlyMatch[1]
    }

    const parsedDate = new Date(date)

    if (Number.isNaN(parsedDate.getTime())) return ''

    return getLocalDate(parsedDate)
}

export const formatDate = date => {
    if (!date) return 'Not available'

    const parsedDate =
        typeof date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(date)
            ? new Date(`${date}T00:00:00`)
            : new Date(date)

    if (Number.isNaN(parsedDate.getTime())) return 'Not available'

    return parsedDate.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
    })
}

export const formatPaymentDate = date => {
    if (!date) return 'Date unavailable'

    const parsedDate = new Date(date)

    if (Number.isNaN(parsedDate.getTime())) return date

    return parsedDate.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
    })
}