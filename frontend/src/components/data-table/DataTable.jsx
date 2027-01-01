import { useTable } from '@tanstack/react-table'

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table'

import { features } from './data-table-features'
import { Eye, FileDown, Pencil, Plus, Trash2 } from 'lucide-react'
import { Button } from '../ui/button'

export function DataTable({
    columns,
    data = [],
    addButtonLabel,
    onAdd,
    onEdit,
    onDelete,
    onView,
    onDownload,
    page = 1,
    pageSize = 5,
    totalRecords = 0,
    onPageChange,
    onPageSizeChange,
}) {
    const table = useTable({
        features,
        data,
        columns,
    })

    const hasAction = onEdit || onDelete || onView || onDownload

    const totalPages = Math.ceil(totalRecords / pageSize)

    const startRecord = totalRecords === 0 ? 0 : (page - 1) * pageSize + 1

    const endRecord = Math.min(page * pageSize, totalRecords)
    return (
        <>
            <div className="flex justify-end mb-4">
                {addButtonLabel && (
                    <Button onClick={onAdd}>
                        <Plus className="mr-1" />
                        {addButtonLabel}
                    </Button>
                )}
            </div>
            <div className="overflow-hidden rounded-md border">
                <Table>
                    <TableHeader>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow key={headerGroup.id}>
                                {headerGroup.headers.map((header) => (
                                    <TableHead key={header.id}>
                                        {header.isPlaceholder ? null : (
                                            <table.FlexRender header={header} />
                                        )}
                                    </TableHead>
                                ))}
                                {data.length > 0 && hasAction && (
                                    <TableHead className="text-right">
                                        Actions
                                    </TableHead>
                                )}
                            </TableRow>
                        ))}
                    </TableHeader>

                    <TableBody>
                        {table.getRowModel().rows.length ? (
                            table.getRowModel().rows.map((row) => (
                                <TableRow key={row.id}>
                                    {row.getVisibleCells().map((cell) => (
                                        <TableCell key={cell.id}>
                                            <table.FlexRender cell={cell} />
                                        </TableCell>
                                    ))}
                                    {hasAction && (
                                        <TableCell className="text-right">
                                            <div className="flex justify-end gap-2">
                                                {onEdit && (
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        onClick={() =>
                                                            onEdit?.(
                                                                row.original,
                                                            )
                                                        }
                                                        title="Edit"
                                                    >
                                                        <Pencil className="h-4 w-4" />
                                                    </Button>
                                                )}

                                                {onDelete && (
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        onClick={() =>
                                                            onDelete?.(
                                                                row.original,
                                                            )
                                                        }
                                                        title="Delete"
                                                    >
                                                        <Trash2 className="h-4 w-4 text-red-500" />
                                                    </Button>
                                                )}
                                                {onView && (
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        onClick={() =>
                                                            onView?.(
                                                                row.original,
                                                            )
                                                        }
                                                        title="View"
                                                    >
                                                        <Eye className="h-4 w-4" />
                                                    </Button>
                                                )}
                                                {onDownload && (
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        onClick={() =>
                                                            onDownload?.(
                                                                row.original,
                                                            )
                                                        }
                                                        title="Invoice Download"
                                                    >
                                                        <FileDown className="h-4 w-4" />
                                                    </Button>
                                                )}
                                            </div>
                                        </TableCell>
                                    )}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell
                                    colSpan={columns.length}
                                    className="h-24 text-center"
                                >
                                    No results.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-4">
                {/* Record information */}
                <div className="text-sm text-muted-foreground">
                    Showing {startRecord} to {endRecord} of {totalRecords}{' '}
                    records
                </div>

                <div className="flex items-center gap-4">
                    {/* Page size */}
                    <div className="flex items-center gap-2">
                        <span className="text-sm whitespace-nowrap">
                            Rows per page
                        </span>

                        <select
                            value={pageSize}
                            onChange={(e) =>
                                onPageSizeChange(Number(e.target.value))
                            }
                            className="border rounded-md px-2 py-1 text-sm"
                        >
                            {[5, 10, 20, 50].map((size) => (
                                <option key={size} value={size}>
                                    {size}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Page navigation */}
                    <div className="flex items-center gap-2">
                        <span className="text-sm whitespace-nowrap">
                            Page {page} of {totalPages}
                        </span>

                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => onPageChange(page - 1)}
                            disabled={page <= 1}
                        >
                            Previous
                        </Button>

                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                                onPageChange(page + 1)
                                console.log(page)
                            }}
                            disabled={page >= totalPages || totalPages === 0}
                        >
                            Next
                        </Button>
                    </div>
                </div>
            </div>
        </>
    )
}
