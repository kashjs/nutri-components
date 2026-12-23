import Style from './styles.module.css';
import { useRef, useEffect } from 'react';

export interface DataTableColumnDef<Row> {
    key: string;
    accessor?: (row: Row) => unknown;
    width?: string;
    // `any` on purpose: each column has a different value type, and cellRenderer
    // callbacks need to use their value without casting it first.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    cellRenderer?: (value: any) => React.ReactNode;
}

export interface DataTablePaginationContext {
    hasMore?: boolean;
    loadMore?: () => void;
}

export interface DataTableProps<Row> {
    data: Row[];
    columnDef: DataTableColumnDef<Row>[];
    width?: string;
    height?: string;
    paginationContext?: DataTablePaginationContext;
}

interface TableRowProps<Row> {
    row: Row;
    columnDef: DataTableColumnDef<Row>[];
}

function TableRow<Row>({ row, columnDef }: TableRowProps<Row>) {
    return <tr>{columnDef.map(def => {
        const value = def.accessor ? def.accessor(row) : row[def.key as keyof Row];

        return <td key={def.key} style={{ width: def.width || 'auto' }}>
            {def.cellRenderer ? def.cellRenderer(value) : (value as React.ReactNode)}
        </td>
    })}</tr>
}

export function DataTable<Row extends { id: string | number }>({ data, columnDef, width = 'auto', height = 'auto', paginationContext = {} }: DataTableProps<Row>) {
    const containerRef = useRef<HTMLDivElement>(null);
    const sentinelRef = useRef<HTMLTableRowElement>(null);
    const loadMoreRef = useRef(paginationContext.loadMore);

    // No deps array on purpose: runs after every render so the ref always holds the latest loadMore.
    useEffect(() => {
        loadMoreRef.current = paginationContext.loadMore;
    });

    useEffect(() => {
        const sentinel = sentinelRef.current;
        if (!sentinel || !paginationContext.hasMore) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    loadMoreRef.current?.();
                }
            },
            { root: containerRef.current, rootMargin: '200px' }
        )
        observer.observe(sentinel);

        return () => observer.disconnect();
    }, [paginationContext.hasMore, data.length]);

    return <div className={Style.dataTableContainer} style={{ width, height }} ref={containerRef}>
        <table className={Style.dataTable}>
            <thead>
                <tr>
                    {columnDef.map(def => <th key={def.key}>{def.key}</th>)}
                </tr>
            </thead>
            <tbody>
                {data.map(row => <TableRow key={row.id} row={row} columnDef={columnDef}></TableRow>)}
                <tr ref={sentinelRef}></tr>
            </tbody>
        </table>
    </div>
}