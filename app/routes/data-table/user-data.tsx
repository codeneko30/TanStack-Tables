

import { useEffect, useMemo, useState } from "react";
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import {
  Search, ChevronLeft, ChevronRight, SlidersHorizontal, ListChecks, CheckCircle2,
  Clock, User, X, ArrowUp, ArrowDown, ArrowUpDown, ClipboardList, Trash2,
} from "lucide-react";

export function meta() {
  return [{ title: "Full TanStack Data Table" }];
}

const columnHelper = createColumnHelper();

export default function FullTanstackDataTable() {
  const [todos, setTodos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let ignore = false;
    async function loadTodos() {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/todos");
        if (!res.ok) throw new Error("Failed to fetch todos");
        const data = await res.json();
        if (!ignore) setTodos(data);
      } catch (error) {
        console.error(error);
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }
    loadTodos();
    return () => {
      ignore = true;
    };
  }, []);

  const [sorting, setSorting] = useState([]);
  const [columnFilters, setColumnFilters] = useState([]);
  const [globalFilter, setGlobalFilter] = useState("");
  const [rowSelection, setRowSelection] = useState({});
  const [columnVisibility, setColumnVisibility] = useState({});
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });
  const [showColumnsPanel, setShowColumnsPanel] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const userIdOptions = useMemo(
    () => Array.from(new Set(todos.map((t) => t.userId))).sort((a, b) => a - b),
    [todos]
  );

  const columns = useMemo(
    () => [
      columnHelper.display({
        id: "select",
        header: ({ table }) => (
          <input
            type="checkbox"
            checked={table.getIsAllRowsSelected()}
            ref={(el) => {
              if (el) el.indeterminate = table.getIsSomeRowsSelected();
            }}
            onChange={table.getToggleAllRowsSelectedHandler()}
            className="h-4 w-4 cursor-pointer rounded border-slate-300 text-teal-600 focus:ring-teal-500"
          />
        ),
        cell: ({ row }) => (
          <input
            type="checkbox"
            checked={row.getIsSelected()}
            onChange={row.getToggleSelectedHandler()}
            className="h-4 w-4 cursor-pointer rounded border-slate-300 text-teal-600 focus:ring-teal-500"
          />
        ),
        enableSorting: false,
        enableHiding: false,
      }),
      columnHelper.accessor("id", {
        header: "ID",
        cell: (info) => <span className="font-mono text-xs text-slate-400">#{info.getValue()}</span>,
        enableColumnFilter: false,
      }),
      columnHelper.accessor("title", {
        header: "Title",
        cell: (info) => <span className="text-slate-700">{info.getValue()}</span>,
        meta: { filterVariant: "text" },
      }),
      columnHelper.accessor("userId", {
        header: "User",
        cell: (info) => (
          <span className="inline-flex items-center gap-1 rounded-full border border-violet-200 bg-violet-50 px-2.5 py-1 text-xs font-semibold text-violet-700">
            <User size={11} />
            User #{info.getValue()}
          </span>
        ),
        meta: { filterVariant: "select" },
        filterFn: (row, columnId, filterValue) => String(row.getValue(columnId)) === filterValue,
      }),
      columnHelper.accessor("completed", {
        header: "Status",
        cell: (info) =>
          info.getValue() ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-teal-200 bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-700">
              <CheckCircle2 size={11} />
              Completed
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">
              <Clock size={11} />
              Pending
            </span>
          ),
        meta: { filterVariant: "select" },
        filterFn: (row, columnId, filterValue) => row.getValue(columnId) === (filterValue === "true"),
      }),
    ],
    []
  );

  const table = useReactTable({
    data: todos,
    columns,
    state: { sorting, columnFilters, globalFilter, rowSelection, columnVisibility, pagination },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onGlobalFilterChange: setGlobalFilter,
    onRowSelectionChange: setRowSelection,
    onColumnVisibilityChange: setColumnVisibility,
    onPaginationChange: setPagination,
    enableRowSelection: true,
    globalFilterFn: "includesString",
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  const selectedCount = table.getSelectedRowModel().rows.length;
  const titleColumn = table.getColumn("title");
  const userColumn = table.getColumn("userId");
  const statusColumn = table.getColumn("completed");
  const activeFilterCount = columnFilters.length;

  return (
    <main className="min-h-screen w-full bg-slate-50">
      <div className="mx-auto w-full max-w-7xl p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-teal-400 shadow-lg shadow-slate-900/10">
              <ClipboardList size={22} />
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">Task Ledger</h1>
              <p className="text-sm text-slate-500">Sorting, filtering, selection and pagination — all in sync</p>
            </div>
          </div>
          {!isLoading && (
            <div className="flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-700">
              <span className="h-2 w-2 animate-pulse rounded-full bg-teal-500" />
              {todos.length} tasks loaded
            </div>
          )}
        </div>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-slate-200 bg-white py-24 shadow-sm">
            <div className="relative h-12 w-12">
              <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-100 border-t-teal-600" />
              <ClipboardList size={16} className="absolute inset-0 m-auto text-teal-600" />
            </div>
            <p className="text-sm font-medium text-slate-500">Loading tasks…</p>
          </div>
        ) : (
          <>
            {/* Toolbar */}
            <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1 sm:max-w-md">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  value={globalFilter}
                  onChange={(e) => setGlobalFilter(e.target.value)}
                  placeholder="Search all tasks…"
                  className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-9 text-sm text-slate-700 shadow-sm outline-none transition-all placeholder:text-slate-400 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
                />
                {globalFilter && (
                  <button
                    onClick={() => setGlobalFilter("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => setShowFilters((v) => !v)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium shadow-sm transition-colors ${
                  showFilters || activeFilterCount > 0
                    ? "border-teal-300 bg-teal-50 text-teal-700"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                <SlidersHorizontal size={15} />
                Filters
                {activeFilterCount > 0 && (
                  <span className="rounded-full bg-teal-600 px-1.5 py-0.5 text-xs font-semibold text-white">{activeFilterCount}</span>
                )}
              </button>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowColumnsPanel((v) => !v)}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50"
                >
                  Columns
                  <span className="rounded-full bg-teal-50 px-2 py-0.5 text-xs font-semibold text-teal-700">
                    {table.getVisibleLeafColumns().length}
                  </span>
                </button>
                {showColumnsPanel && (
                  <div className="absolute right-0 z-30 mt-2 w-52 rounded-xl border border-slate-200 bg-white p-2 shadow-2xl">
                    <div className="mb-2 flex items-center justify-between px-2 py-1">
                      <span className="text-xs font-bold uppercase tracking-wide text-slate-400">Toggle columns</span>
                      <button onClick={() => setShowColumnsPanel(false)} className="text-slate-400 hover:text-slate-600">
                        <X size={13} />
                      </button>
                    </div>
                    {table
                      .getAllLeafColumns()
                      .filter((column) => column.getCanHide())
                      .map((column) => (
                        <label
                          key={column.id}
                          className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-2 text-sm text-slate-700 transition-colors hover:bg-teal-50"
                        >
                          <input
                            type="checkbox"
                            checked={column.getIsVisible()}
                            onChange={column.getToggleVisibilityHandler()}
                            className="h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
                          />
                          {String(column.columnDef.header)}
                        </label>
                      ))}
                  </div>
                )}
              </div>
            </div>

            {/* Filters row */}
            {showFilters && (
              <div className="mb-4 grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-3">
                <FilterField label="Title contains">
                  <input
                    value={(titleColumn?.getFilterValue() ?? "")}
                    onChange={(e) => titleColumn?.setFilterValue(e.target.value)}
                    placeholder="e.g. delectus"
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-teal-500 focus:bg-white"
                  />
                </FilterField>
                <FilterField label="User">
                  <select
                    value={(userColumn?.getFilterValue() ?? "")}
                    onChange={(e) => userColumn?.setFilterValue(e.target.value || undefined)}
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-teal-500 focus:bg-white"
                  >
                    <option value="">All users</option>
                    {userIdOptions.map((id) => (
                      <option key={id} value={String(id)}>
                        User #{id}
                      </option>
                    ))}
                  </select>
                </FilterField>
                <FilterField label="Status">
                  <select
                    value={(statusColumn?.getFilterValue() ?? "")}
                    onChange={(e) => statusColumn?.setFilterValue(e.target.value || undefined)}
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-teal-500 focus:bg-white"
                  >
                    <option value="">All statuses</option>
                    <option value="true">Completed</option>
                    <option value="false">Pending</option>
                  </select>
                </FilterField>
                {activeFilterCount > 0 && (
                  <button
                    onClick={() => setColumnFilters([])}
                    className="inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-slate-500 transition-colors hover:text-rose-600 sm:col-span-3"
                  >
                    <X size={12} />
                    Clear all filters
                  </button>
                )}
              </div>
            )}

            {/* Selection bar */}
            {selectedCount > 0 && (
              <div className="mb-4 flex items-center justify-between rounded-xl border border-teal-200 bg-teal-50 px-4 py-2.5">
                <span className="flex items-center gap-1.5 text-sm font-medium text-teal-700">
                  <ListChecks size={15} />
                  {selectedCount} task{selectedCount > 1 ? "s" : ""} selected
                </span>
                <button
                  onClick={() => setRowSelection({})}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 transition-colors hover:text-teal-900"
                >
                  <Trash2 size={12} />
                  Clear selection
                </button>
              </div>
            )}

            {/* Desktop table */}
            <div className="hidden overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm md:block">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="bg-slate-50">
                  {table.getHeaderGroups().map((headerGroup) => (
                    <tr key={headerGroup.id}>
                      {headerGroup.headers.map((header) => (
                        <th key={header.id} className="whitespace-nowrap border-b border-slate-200 px-4 py-3.5 text-xs font-bold uppercase tracking-wide text-slate-500">
                          <div
                            className={header.column.getCanSort() ? "flex cursor-pointer select-none items-center gap-1.5 transition-colors hover:text-teal-700" : "flex items-center gap-1.5"}
                            onClick={header.column.getToggleSortingHandler()}
                          >
                            {flexRender(header.column.columnDef.header, header.getContext())}
                            {header.column.getIsSorted() === "asc" ? (
                              <ArrowUp size={12} className="text-teal-600" />
                            ) : header.column.getIsSorted() === "desc" ? (
                              <ArrowDown size={12} className="text-teal-600" />
                            ) : header.column.getCanSort() ? (
                              <ArrowUpDown size={12} className="text-slate-300" />
                            ) : null}
                          </div>
                        </th>
                      ))}
                    </tr>
                  ))}
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {table.getRowModel().rows.length === 0 ? (
                    <tr>
                      <td colSpan={table.getAllLeafColumns().length} className="py-16 text-center">
                        <div className="flex flex-col items-center gap-3">
                          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                            <ClipboardList size={24} />
                          </div>
                          <p className="text-sm font-medium text-slate-500">No tasks match your filters</p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    table.getRowModel().rows.map((row) => (
                      <tr key={row.id} className={row.getIsSelected() ? "bg-teal-50/60" : "transition-colors hover:bg-slate-50"}>
                        {row.getVisibleCells().map((cell) => (
                          <td key={cell.id} className="whitespace-nowrap px-4 py-3.5 align-top">
                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                          </td>
                        ))}
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="flex flex-col gap-2.5 md:hidden">
              {table.getRowModel().rows.length === 0 ? (
                <div className="flex flex-col items-center gap-3 rounded-2xl border border-slate-200 bg-white py-16 shadow-sm">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                    <ClipboardList size={24} />
                  </div>
                  <p className="text-sm font-medium text-slate-500">No tasks match your filters</p>
                </div>
              ) : (
                table.getRowModel().rows.map((row) => {
                  const t = row.original;
                  return (
                    <div
                      key={row.id}
                      className={`flex items-start gap-3 rounded-2xl border p-3.5 shadow-sm transition-colors ${
                        row.getIsSelected() ? "border-teal-300 bg-teal-50/60" : "border-slate-200 bg-white"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={row.getIsSelected()}
                        onChange={row.getToggleSelectedHandler()}
                        className="mt-1 h-4 w-4 shrink-0 cursor-pointer rounded border-slate-300 text-teal-600 focus:ring-teal-500"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium leading-snug text-slate-800">{t.title}</p>
                        <div className="mt-2 flex flex-wrap items-center gap-1.5">
                          <span className="inline-flex items-center gap-1 rounded-full border border-violet-200 bg-violet-50 px-2 py-0.5 text-xs font-semibold text-violet-700">
                            <User size={10} />
                            User #{t.userId}
                          </span>
                          {t.completed ? (
                            <span className="inline-flex items-center gap-1 rounded-full border border-teal-200 bg-teal-50 px-2 py-0.5 text-xs font-semibold text-teal-700">
                              <CheckCircle2 size={10} />
                              Completed
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-700">
                              <Clock size={10} />
                              Pending
                            </span>
                          )}
                          <span className="font-mono text-xs text-slate-300">#{t.id}</span>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Pagination */}
            <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => table.firstPage()}
                  disabled={!table.getCanPreviousPage()}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 shadow-sm transition-all hover:border-teal-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  «
                </button>
                <button
                  type="button"
                  onClick={() => table.previousPage()}
                  disabled={!table.getCanPreviousPage()}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm transition-all hover:border-teal-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft size={14} />
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() => table.nextPage()}
                  disabled={!table.getCanNextPage()}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm transition-all hover:border-teal-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                  <ChevronRight size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => table.lastPage()}
                  disabled={!table.getCanNextPage()}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 shadow-sm transition-all hover:border-teal-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  »
                </button>
              </div>
              <div className="text-sm text-slate-600">
                Page <strong className="text-slate-900">{table.getState().pagination.pageIndex + 1}</strong> of{" "}
                <strong className="text-slate-900">{table.getPageCount()}</strong>
              </div>
              <select
                value={table.getState().pagination.pageSize}
                onChange={(e) => table.setPageSize(Number(e.target.value))}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm outline-none focus:border-teal-500 sm:ml-auto"
              >
                {[10, 20, 50].map((size) => (
                  <option key={size} value={size}>
                    Show {size}
                  </option>
                ))}
              </select>
            </div>
          </>
        )}
      </div>
    </main>
  );
}

function FilterField({ label, children }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-400">{label}</label>
      {children}
    </div>
  );
}