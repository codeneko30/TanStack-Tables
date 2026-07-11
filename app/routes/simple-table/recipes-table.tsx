

import { useEffect, useMemo, useState } from "react";
import { createColumnHelper, flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { Loader2, ChefHat, Star, Flame, UtensilsCrossed, Sparkles } from "lucide-react";

export function meta() {
  return [{ title: "Simple Recipes Table" }];
}

const columnHelper = createColumnHelper();

const difficultyTheme = {
  easy: { flames: 1, chip: "bg-emerald-50 text-emerald-700 border border-emerald-200" },
  medium: { flames: 2, chip: "bg-amber-50 text-amber-700 border border-amber-200" },
  hard: { flames: 3, chip: "bg-rose-50 text-rose-700 border border-rose-200" },
};

function DifficultyChip({ value }) {
  const key = value.toLowerCase();
  const theme = difficultyTheme[key] || { flames: 1, chip: "bg-stone-100 text-stone-700 border border-stone-200" };
  return (
    <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${theme.chip}`}>
      {Array.from({ length: theme.flames }).map((_, i) => (
        <Flame key={i} size={11} className="fill-current" />
      ))}
      {value}
    </span>
  );
}

function StarRating({ rating }) {
  const full = Math.round(rating);
  return (
    <div className="flex items-center gap-1.5 whitespace-nowrap">
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} size={13} className={i < full ? "fill-amber-400 text-amber-400" : "fill-stone-200 text-stone-200"} />
        ))}
      </div>
      <span className="font-serif text-sm font-semibold text-emerald-950">{rating}</span>
    </div>
  );
}

export default function SimpleRecipesTable() {
  const [recipes, setRecipes] = useState([]);
  const [isLoading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function loadRecipes() {
      try {
        const res = await fetch("https://dummyjson.com/recipes");

        if (!res.ok) {
          throw new Error("Failed to fetch recipes");
        }

        const data = await res.json();

        if (!ignore) {
          setRecipes(data.recipes);
        }
      } catch (err) {
        if (!ignore) {
          setError("Something went wrong while loading recipes.");
          console.error(err);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadRecipes();

    return () => {
      ignore = true;
    };
  }, []);

  const columns = useMemo(
    () => [
      columnHelper.accessor("id", {
        header: "ID",
        cell: (info) => <span className="font-mono text-xs text-stone-400">#{info.getValue()}</span>,
      }),

      columnHelper.accessor("name", {
        header: "Recipe",
        cell: (info) => (
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-amber-200 bg-gradient-to-br from-emerald-700 to-emerald-900 text-amber-300 shadow-sm">
              <ChefHat size={15} />
            </div>
            <span className="font-serif text-[15px] font-semibold text-emerald-950">{info.getValue()}</span>
          </div>
        ),
      }),

      columnHelper.accessor("cuisine", {
        header: "Cuisine",
        cell: (info) => (
          <div className="flex items-center gap-2 text-stone-600">
            <UtensilsCrossed size={13} className="shrink-0 text-amber-500" />
            <span>{info.getValue()}</span>
          </div>
        ),
      }),

      columnHelper.accessor("difficulty", {
        header: "Difficulty",
        cell: (info) => <DifficultyChip value={info.getValue()} />,
      }),

      columnHelper.accessor("rating", {
        header: "Rating",
        cell: (info) => <StarRating rating={info.getValue()} />,
      }),
    ],
    []
  );

  const table = useReactTable({
    data: recipes,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <main className="min-h-screen w-full bg-stone-50">
      <div className="mx-auto max-w-6xl p-4 sm:p-6 lg:p-8">
        {/* Header — arched banner */}
        <div className="relative mb-8 overflow-hidden rounded-t-[3rem] rounded-b-2xl border border-emerald-900/10 bg-gradient-to-br from-emerald-800 via-emerald-900 to-emerald-950 px-6 py-8 shadow-lg shadow-emerald-900/20 sm:px-10">
          <div className="pointer-events-none absolute inset-0 opacity-10">
            <div className="absolute -left-6 -top-10 h-40 w-40 rounded-full border-4 border-amber-200" />
            <div className="absolute -right-10 -bottom-16 h-52 w-52 rounded-full border-4 border-amber-200" />
          </div>
          <div className="relative flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-amber-300/60 bg-emerald-950 text-amber-300 shadow-inner">
              <ChefHat size={24} />
            </div>
            <div>
              <div className="mb-1 flex items-center gap-2 text-amber-300">
                <Sparkles size={13} />
                <span className="text-xs font-semibold uppercase tracking-[0.2em]">Recipe Diwan</span>
              </div>
              <h1 className="font-serif text-2xl font-bold tracking-tight text-amber-50 sm:text-3xl">A Curated Table of Recipes</h1>
              <p className="mt-1 text-sm text-emerald-200/80">Gathered from kitchens around the world, via DummyJSON.</p>
            </div>
          </div>
        </div>

        {/* Loading state */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-amber-200/60 bg-white py-20 shadow-sm">
            <Loader2 className="h-8 w-8 animate-spin text-emerald-700" />
            <p className="text-sm text-stone-400">Gathering recipes…</p>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-rose-200 bg-rose-50 py-20">
            <p className="font-medium text-rose-600">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="text-sm text-stone-500 underline underline-offset-4 hover:text-stone-800"
            >
              Try again
            </button>
          </div>
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden overflow-hidden rounded-2xl border border-amber-200/60 bg-white shadow-sm md:block">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead className="bg-emerald-50/70">
                    {table.getHeaderGroups().map((headerGroup) => (
                      <tr key={headerGroup.id}>
                        {headerGroup.headers.map((header) => (
                          <th
                            key={header.id}
                            className="h-12 whitespace-nowrap border-b border-amber-200/60 px-4 text-left text-xs font-bold uppercase tracking-wider text-emerald-800"
                          >
                            {flexRender(header.column.columnDef.header, header.getContext())}
                          </th>
                        ))}
                      </tr>
                    ))}
                  </thead>

                  <tbody className="divide-y divide-amber-100">
                    {table.getRowModel().rows.length > 0 ? (
                      table.getRowModel().rows.map((row) => (
                        <tr key={row.id} className="transition-colors hover:bg-amber-50/50">
                          {row.getVisibleCells().map((cell) => (
                            <td key={cell.id} className="whitespace-nowrap px-4 py-3.5 text-sm">
                              {flexRender(cell.column.columnDef.cell, cell.getContext())}
                            </td>
                          ))}
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={columns.length} className="h-32 text-center text-sm text-stone-400">
                          No recipes found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="flex items-center justify-between border-t border-amber-200/60 bg-emerald-50/40 px-4 py-3 text-xs text-emerald-800">
                <span>
                  Total recipes: <span className="font-semibold text-emerald-900">{recipes.length}</span>
                </span>
                <span>Showing all {recipes.length} entries</span>
              </div>
            </div>

            {/* Mobile cards */}
            <div className="flex flex-col gap-3 md:hidden">
              {table.getRowModel().rows.length > 0 ? (
                table.getRowModel().rows.map((row) => {
                  const r = row.original;
                  return (
                    <div key={row.id} className="overflow-hidden rounded-2xl border border-amber-200/60 bg-white shadow-sm">
                      <div className="h-1.5 bg-gradient-to-r from-emerald-700 via-amber-400 to-emerald-700" />
                      <div className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-amber-200 bg-gradient-to-br from-emerald-700 to-emerald-900 text-amber-300 shadow-sm">
                            <ChefHat size={16} />
                          </div>
                          <div className="min-w-0">
                            <p className="truncate font-serif text-[15px] font-semibold text-emerald-950">{r.name}</p>
                            <div className="flex items-center gap-1.5 text-xs text-stone-500">
                              <UtensilsCrossed size={11} className="text-amber-500" />
                              {r.cuisine}
                            </div>
                          </div>
                          <span className="ml-auto font-mono text-xs text-stone-300">#{r.id}</span>
                        </div>
                        <div className="mt-3 flex items-center justify-between border-t border-amber-100 pt-3">
                          <DifficultyChip value={r.difficulty} />
                          <StarRating rating={r.rating} />
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="rounded-2xl border border-amber-200/60 bg-white py-16 text-center text-sm text-stone-400 shadow-sm">
                  No recipes found.
                </div>
              )}
              <div className="rounded-xl bg-emerald-50/60 px-4 py-2.5 text-center text-xs text-emerald-800">
                Total recipes: <span className="font-semibold text-emerald-900">{recipes.length}</span>
              </div>
            </div>
          </>
        )}
      </div>
    </main>
  );
}



