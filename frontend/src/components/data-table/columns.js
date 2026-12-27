import { createColumnHelper } from '@tanstack/react-table'

const columnHelper = createColumnHelper()

const formatHeader = (key) => {
    return key
        .replace(/_/g, ' ')
        .replace(/([A-Z])/g, ' $1')
        .replace(/^./, (str) => str.toUpperCase())
}

export function generateColumns(data, options = {}) {
    if (!data || data.length === 0) return []

    const { exclude = [], nested = {} } = options

    return Object.keys(data[0])
        .filter((key) => !exclude.includes(key))
        .map((key) => {
            // Handle nested associations
            if (nested[key]) {
                const nestedKey = nested[key]

                return columnHelper.accessor(
                    (row) => row[key]?.[nestedKey] ?? '-',
                    {
                        id: key,
                        header: formatHeader(
                            nestedKey === 'name' ? key : nestedKey,
                        ),
                    },
                )
            }

            return columnHelper.accessor(key, {
                header: formatHeader(key),
            })
        })
}
