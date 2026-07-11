


import { Link } from "react-router";
import {
  Circle, Terminal, Rows3, SlidersHorizontal, Users, ChefHat, Database,
  UserCog, LayoutGrid, ArrowRight, Search, ArrowUpDown, ListFilter,
  CheckSquare, Eye, ChevronRight, FolderGit2,
} from "lucide-react";

const simpleRoutes = [
  {
    to: "/users-table",
    title: "Users Table",
    description: "Basic rendering from JSONPlaceholder API",
    icon: Users,
    tone: "text-sky-600 bg-sky-50",
    source: "jsonplaceholder.typicode.com",
  },
  {
    to: "/recipes-table",
    title: "Recipes Table",
    description: "Basic rendering from DummyJSON API",
    icon: ChefHat,
    tone: "text-amber-600 bg-amber-50",
    source: "dummyjson.com",
  },
];

const dataRoutes = [
  {
    to: "/user-data",
    title: "User Data",
    description: "Sorting, search, filters, pagination, selection, visibility",
    icon: SlidersHorizontal,
    tone: "text-violet-600 bg-violet-50",
    tags: [
      { label: "sorting", icon: ArrowUpDown },
      { label: "search", icon: Search },
      { label: "filters", icon: ListFilter },
      { label: "pagination", icon: ChevronRight },
      { label: "selection", icon: CheckSquare },
      { label: "visibility", icon: Eye },
    ],
  },
  {
    to: "/user-directory",
    title: "User Directory",
    description: "Full user management with DummyJSON API",
    icon: UserCog,
    tone: "text-emerald-600 bg-emerald-50",
    tags: [
      { label: "sorting", icon: ArrowUpDown },
      { label: "search", icon: Search },
      { label: "pagination", icon: ChevronRight },
      { label: "columns", icon: Eye },
    ],
  },
];

function RouteCard({ route }) {
  const Icon = route.icon;
  return (
    <Link
      to={route.to}
      className="group flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 transition-all hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 sm:p-4"
    >
      <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${route.tone}`}>
        <Icon size={18} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-semibold text-slate-900">{route.title}</span>
          <code className="rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] text-slate-500">
            {route.to}
          </code>
        </div>
        <p className="mt-1 text-sm text-slate-500">{route.description}</p>
        {route.source && (
          <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Database size={11} />
            <span className="font-mono">{route.source}</span>
          </div>
        )}
        {route.tags && (
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {route.tags.map((tag) => (
              <span
                key={tag.label}
                className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-500"
              >
                <tag.icon size={10} />
                {tag.label}
              </span>
            ))}
          </div>
        )}
      </div>
      <ArrowRight
        size={16}
        className="mt-2.5 shrink-0 text-slate-300 transition-all group-hover:translate-x-0.5 group-hover:text-indigo-500"
      />
    </Link>
  );
}

function SectionHeader({ icon: Icon, title, tag }) {
  return (
    <div className="mb-3 flex items-center gap-2">
      <Icon size={15} className="text-indigo-500" />
      <h2 className="text-sm font-bold uppercase tracking-wide text-slate-700">{title}</h2>
      <span className="rounded-full bg-indigo-50 px-2 py-0.5 font-mono text-[11px] font-medium text-indigo-600">
        {tag}
      </span>
      <div className="h-px flex-1 bg-slate-200" />
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen w-full bg-slate-50">
      <div className="mx-auto w-full max-w-3xl p-4 sm:p-6 lg:p-10">
        <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
          {/* Terminal chrome */}
          <div className="flex items-center gap-2 bg-slate-900 px-4 py-2.5">
            <div className="flex items-center gap-1.5">
              <Circle size={9} className="fill-rose-500 text-rose-500" />
              <Circle size={9} className="fill-amber-400 text-amber-400" />
              <Circle size={9} className="fill-emerald-500 text-emerald-500" />
            </div>
            <div className="ml-2 flex items-center gap-1.5 font-mono text-xs text-slate-400">
              <Terminal size={12} />
              ~/tanstack-table-examples
            </div>
          </div>

          {/* Content pane */}
          <div className="bg-white p-5 sm:p-8">
            <div className="mb-8">
              <div className="mb-2 flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-sm shadow-indigo-500/30">
                  <LayoutGrid size={17} />
                </div>
                <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                  TanStack Table Examples
                </h1>
              </div>
              <p className="flex items-start gap-1.5 pl-11 text-sm text-slate-500">
               
                
              </p>
            </div>

            <div className="mb-8">
              <SectionHeader icon={Rows3} title="Simple Table" tag="basic" />
              <div className="flex flex-col gap-2.5">
                {simpleRoutes.map((route) => (
                  <RouteCard key={route.to} route={route} />
                ))}
              </div>
            </div>

            <div>
              <SectionHeader icon={SlidersHorizontal} title="Data Table" tag="advanced" />
              <div className="flex flex-col gap-2.5">
                {dataRoutes.map((route) => (
                  <RouteCard key={route.to} route={route} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}