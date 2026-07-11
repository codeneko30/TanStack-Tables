

import { useEffect, useMemo, useState } from "react";
import { createColumnHelper, flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { Mail, Phone, Building2, Users, UserX } from "lucide-react";

export function meta() {
  return [{ title: "Simple TanStack Table" }];
}

const columnHelper = createColumnHelper();

const avatarTones = [
  "bg-teal-50 text-teal-700",
  "bg-violet-50 text-violet-700",
  "bg-amber-50 text-amber-700",
  "bg-sky-50 text-sky-700",
  "bg-rose-50 text-rose-700",
  "bg-slate-100 text-slate-700",
];

function toneForName(name) {
  const sum = name.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return avatarTones[sum % avatarTones.length];
}

function initialsForName(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function Avatar({ name, size = "md" }) {
  const dims = size === "lg" ? "h-12 w-12 text-sm" : "h-10 w-10 text-xs";
  return (
    <div className={`flex ${dims} shrink-0 items-center justify-center rounded-full font-bold ${toneForName(name)}`}>
      {initialsForName(name)}
    </div>
  );
}

export default function SimpleTanstackTable() {
  const [users, setUsers] = useState([]);
  const [isLoading, setLoading] = useState(true);

  useEffect(() => {
    let ignore = false;

    async function loadUsers() {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!res.ok) {
          throw new Error("Failed to fetch users");
        }

        const data = await res.json();

        if (!ignore) {
          setUsers(data);
        }
      } catch (error) {
        console.error(error);
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadUsers();

    return () => {
      ignore = true;
    };
  }, []);

  const columns = useMemo(
    () => [
      columnHelper.accessor("name", {
        header: "Name",
        cell: (info) => {
          const row = info.row.original;
          return (
            <div className="flex items-center gap-3">
              <Avatar name={row.name} />
              <div>
                <div className="text-sm font-semibold text-slate-900">{row.name}</div>
                <div className="text-xs text-slate-400">@{row.username}</div>
              </div>
            </div>
          );
        },
      }),

      columnHelper.accessor("email", {
        header: "Email",
        cell: (info) => (
          <div className="flex items-center gap-1.5 text-sm text-slate-700">
            <Mail size={12} className="shrink-0 text-teal-500" />
            {info.getValue()}
          </div>
        ),
      }),

      columnHelper.accessor("phone", {
        header: "Phone",
        cell: (info) => (
          <div className="flex items-center gap-1.5 text-sm text-slate-600">
            <Phone size={12} className="shrink-0 text-teal-400" />
            {info.getValue()}
          </div>
        ),
      }),

      columnHelper.accessor("company.name", {
        header: "Company",
        cell: (info) => (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-200 bg-violet-50 px-2.5 py-1 text-xs font-semibold text-violet-700">
            <Building2 size={11} />
            {info.getValue()}
          </span>
        ),
      }),
    ],
    []
  );

  const table = useReactTable({
    data: users,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <main className="min-h-screen w-full bg-slate-50">
      <div className="mx-auto w-full max-w-7xl p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-900 text-teal-400 shadow-lg shadow-slate-900/10">
              <Users size={22} />
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">Contact Book</h1>
              <p className="text-sm text-slate-500">Users loaded from JSONPlaceholder</p>
            </div>
          </div>
          {!isLoading && (
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-700">
              <span className="h-2 w-2 animate-pulse rounded-full bg-teal-500" />
              {users.length} contacts
            </span>
          )}
        </div>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-slate-200 bg-white py-24 shadow-sm">
            <div className="relative h-12 w-12">
              <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-100 border-t-teal-600" />
              <Users size={16} className="absolute inset-0 m-auto text-teal-600" />
            </div>
            <p className="text-sm font-medium text-slate-500">Loading contacts…</p>
          </div>
        ) : table.getRowModel().rows.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white py-20 shadow-sm">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
              <UserX size={24} />
            </div>
            <p className="text-sm font-medium text-slate-500">No contacts found</p>
          </div>
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm md:block">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="bg-slate-50">
                  {table.getHeaderGroups().map((headerGroup) => (
                    <tr key={headerGroup.id}>
                      {headerGroup.headers.map((header) => (
                        <th key={header.id} className="whitespace-nowrap border-b border-slate-200 px-4 py-3.5 text-xs font-bold uppercase tracking-wide text-slate-500">
                          {flexRender(header.column.columnDef.header, header.getContext())}
                        </th>
                      ))}
                    </tr>
                  ))}
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {table.getRowModel().rows.map((row) => (
                    <tr key={row.id} className="transition-colors hover:bg-teal-50/40">
                      {row.getVisibleCells().map((cell) => (
                        <td key={cell.id} className="whitespace-nowrap px-4 py-3.5 align-top">
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:hidden">
              {table.getRowModel().rows.map((row) => {
                const u = row.original;
                return (
                  <div key={row.id} className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm">
                    <div className="flex items-center gap-2.5">
                      <Avatar name={u.name} size="md" />
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-sm font-semibold text-slate-900">{u.name}</div>
                        <div className="text-xs text-slate-400">@{u.username}</div>
                      </div>
                    </div>
                    <div className="mt-2.5 flex flex-col gap-1 border-t border-slate-100 pt-2.5">
                      <div className="flex items-center gap-1.5 text-xs text-slate-600">
                        <Mail size={11} className="shrink-0 text-teal-500" />
                        <span className="truncate">{u.email}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-slate-500">
                        <Phone size={11} className="shrink-0 text-teal-400" />
                        <span className="truncate">{u.phone}</span>
                      </div>
                    </div>
                    <div className="mt-2">
                      <span className="inline-flex items-center gap-1 rounded-full border border-violet-200 bg-violet-50 px-2 py-0.5 text-[11px] font-semibold text-violet-700">
                        <Building2 size={10} />
                        <span className="truncate max-w-[140px]">{u.company.name}</span>
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </main>
  );
}