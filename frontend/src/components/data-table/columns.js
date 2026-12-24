import { createColumnHelper } from '@tanstack/react-table'

const columnHelper = createColumnHelper()

export function generateColumns(data, exclude = []) {
    if (!data || data.length === 0) return []

    return Object.keys(data[0])
        .filter((key) => !exclude.includes(key))
        .map((key) =>
            columnHelper.accessor(key, {
                header: key
                    .replace(/_/g, ' ')
                    .replace(/([A-Z])/g, ' $1')
                    .replace(/^./, (str) => str.toUpperCase()),
            }),
        )
}
