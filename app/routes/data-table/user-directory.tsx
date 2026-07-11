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
  Search, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, SlidersHorizontal,
  UserCheck, UserX, Users, ShieldCheck, ShieldAlert, Crown, User, Briefcase, MapPin,
  Phone, Mail, Calendar, Ruler, Weight, Eye, Droplets, GraduationCap, Building2,
  CreditCard, Bitcoin, ArrowUpDown, ArrowUp, ArrowDown, Copy, CheckCircle2, EyeOff,
  BadgeCheck, X,
} from "lucide-react";

export function meta() {
  return [{ title: "Users Directory" }];
}

const columnHelper = createColumnHelper();

const roleTheme = {
  admin: { badge: "bg-violet-50 text-violet-700 border-violet-200", ring: "ring-violet-400", dot: "bg-violet-500", icon: Crown },
  moderator: { badge: "bg-sky-50 text-sky-700 border-sky-200", ring: "ring-sky-400", dot: "bg-sky-500", icon: ShieldCheck },
  user: { badge: "bg-slate-100 text-slate-600 border-slate-200", ring: "ring-slate-300", dot: "bg-slate-400", icon: User },
};

const genderTheme = {
  female: "bg-rose-50 text-rose-700 border-rose-100",
  male: "bg-teal-50 text-teal-700 border-teal-100",
};

const bloodTheme = {
  "O+": "bg-rose-100 text-rose-700", "O-": "bg-rose-50 text-rose-600",
  "A+": "bg-emerald-100 text-emerald-700", "A-": "bg-emerald-50 text-emerald-600",
  "B+": "bg-amber-100 text-amber-700", "B-": "bg-amber-50 text-amber-600",
  "AB+": "bg-violet-100 text-violet-700", "AB-": "bg-violet-50 text-violet-600",
};

// Real human photo URLs from search results - mapped by user index for variety
const realPhotos = [
    
        
        "https://media.gettyimages.com/id/2236404681/photo/liverpool-england-mohamed-salah-of-liverpool-applauds-the-fans-during-the-premier-league.jpg?s=612x612&w=0&k=20&c=XQXBWWM6iOCF7bkUxLo4j9E8VdPuvXpw6ZT5OqUz5Ac=",
        "https://media.gettyimages.com/id/2216991808/photo/liverpool-england-mohamed-salah-of-liverpool-celebrates-scoring-his-teams-first-goal-during.jpg?s=612x612&w=0&k=20&c=M9_-MENTdB-b3MeV5T2eQvdCyTGFhleAf4wpQgnJ_UQ=",
        "https://media.gettyimages.com/id/2218824893/photo/stuttgart-germany-lamine-yamal-of-spain-poses-for-a-photo-with-his-carlsberg-player-of-the.jpg?s=612x612&w=0&k=20&c=Um4sj08aPejsWXtHWExkGNHOJhoRiDxGHvnZtqIEevE=",
        "https://media.gettyimages.com/id/2162032012/photo/berlin-germany-lamine-yamal-of-spain-poses-for-a-photo-with-the-best-young-player-trophy-and.jpg?s=612x612&w=0&k=20&c=XiGsHZFR6HjhylM3A2v8-oK1L9xSiHo8ZSqD1AnJn5w=",
        "https://upload.wikimedia.org/wikipedia/commons/4/46/Ousmane_Demb%C3%A9l%C3%A9_World_Cup_Trophy.jpg",
        "https://media.gettyimages.com/id/2236323626/photo/paris-saint-germains-french-forward-ousmane-dembele-kisses-the-ballon-dor-award-during-the.jpg?s=612x612&w=0&k=20&c=LkGZlOhLQsPvG9BQFHPV8Lhu-rIzwsdAcDgMN3vnC2A=",
        "https://digitalhub.fifa.com/transform/72f44693-b3ff-4b92-82aa-067f85e54a7b/Mesut-Ozil-retires-FWC-2014?&io=transform:fill,width:768&quality=75",
        "https://ichef.bbci.co.uk/ace/standard/1024/cpsprodpb/1807C/production/_129082489_gettyimages-452120864.jpg",
        "https://media.gettyimages.com/id/2236404681/photo/liverpool-england-mohamed-salah-of-liverpool-applauds-the-fans-during-the-premier-league.jpg?s=612x612&w=0&k=20&c=XQXBWWM6iOCF7bkUxLo4j9E8VdPuvXpw6ZT5OqUz5Ac=",
        "https://media.gettyimages.com/id/2216991808/photo/liverpool-england-mohamed-salah-of-liverpool-celebrates-scoring-his-teams-first-goal-during.jpg?s=612x612&w=0&k=20&c=M9_-MENTdB-b3MeV5T2eQvdCyTGFhleAf4wpQgnJ_UQ=",
        "https://media.gettyimages.com/id/2218824893/photo/stuttgart-germany-lamine-yamal-of-spain-poses-for-a-photo-with-his-carlsberg-player-of-the.jpg?s=612x612&w=0&k=20&c=Um4sj08aPejsWXtHWExkGNHOJhoRiDxGHvnZtqIEevE=",
        "https://media.gettyimages.com/id/2162032012/photo/berlin-germany-lamine-yamal-of-spain-poses-for-a-photo-with-the-best-young-player-trophy-and.jpg?s=612x612&w=0&k=20&c=XiGsHZFR6HjhylM3A2v8-oK1L9xSiHo8ZSqD1AnJn5w=",
        "https://upload.wikimedia.org/wikipedia/commons/4/46/Ousmane_Demb%C3%A9l%C3%A9_World_Cup_Trophy.jpg",
        "https://media.gettyimages.com/id/2236323626/photo/paris-saint-germains-french-forward-ousmane-dembele-kisses-the-ballon-dor-award-during-the.jpg?s=612x612&w=0&k=20&c=LkGZlOhLQsPvG9BQFHPV8Lhu-rIzwsdAcDgMN3vnC2A=",
        "https://digitalhub.fifa.com/transform/72f44693-b3ff-4b92-82aa-067f85e54a7b/Mesut-Ozil-retires-FWC-2014?&io=transform:fill,width:768&quality=75",
        "https://wallpaperaccess.com/full/9472216.jpg",
        "https://i.pinimg.com/originals/25/81/d3/2581d3f835de744ec39e13ce091930b9.jpg",
        "https://wallpaperaccess.com/full/9472216.jpg",
        "https://i.pinimg.com/originals/25/81/d3/2581d3f835de744ec39e13ce091930b9.jpg",
        "https://wallpaperaccess.com/full/9472216.jpg",
        "https://i.pinimg.com/originals/25/81/d3/2581d3f835de744ec39e13ce091930b9.jpg",
        "https://wallpaperaccess.com/full/9472216.jpg",
        "https://i.pinimg.com/originals/25/81/d3/2581d3f835de744ec39e13ce091930b9.jpg",
        "https://wallpaperaccess.com/full/9472216.jpg",
        "https://i.pinimg.com/originals/25/81/d3/2581d3f835de744ec39e13ce091930b9.jpg",
        "https://wallpaperaccess.com/full/9472216.jpg",
        "https://i.pinimg.com/originals/25/81/d3/2581d3f835de744ec39e13ce091930b9.jpg",
        "https://wallpaperaccess.com/full/9472216.jpg",
        "https://i.pinimg.com/originals/25/81/d3/2581d3f835de744ec39e13ce091930b9.jpg",
        "https://wallpaperaccess.com/full/9472216.jpg"
      
];

function getUserPhoto(userId) {
  return realPhotos[(userId - 1) % realPhotos.length];
}

function RoleTag({ role }) {
  const theme = roleTheme[role] || roleTheme.user;
  const Icon = theme.icon;
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold ${theme.badge}`}>
      <Icon size={11} />
      {role.charAt(0).toUpperCase() + role.slice(1)}
    </span>
  );
}

function UserAvatar({ userId, firstName, role, size = "md" }) {
  const theme = roleTheme[role] || roleTheme.user;
  const dims = size === "lg" ? "h-14 w-14" : "h-10 w-10";
  return (
    <img
      src={getUserPhoto(userId)}
      alt={firstName}
      loading="lazy"
      className={`${dims} rounded-full object-cover ring-2 ${theme.ring} ring-offset-2 shadow-sm`}
    />
  );
}

export default function UsersDirectory() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [copiedField, setCopiedField] = useState(null);
  const [visiblePasswords, setVisiblePasswords] = useState(new Set());
  const [sorting, setSorting] = useState([]);
  const [columnFilters, setColumnFilters] = useState([]);
  const [globalFilter, setGlobalFilter] = useState("");
  const [columnVisibility, setColumnVisibility] = useState({});
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });
  const [showColumnsPanel, setShowColumnsPanel] = useState(false);

  useEffect(() => {
    let ignore = false;
    async function loadUsers() {
      try {
        const res = await fetch("https://dummyjson.com/users");
        if (!res.ok) throw new Error("Failed to fetch users");
        const data = await res.json();
        if (!ignore) setUsers(data.users);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }
    loadUsers();
    return () => { ignore = true; };
  }, []);

  const copyToClipboard = async (text, field) => {
    await navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 1500);
  };

  const togglePassword = (id) => {
    setVisiblePasswords((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const maskPassword = (pass) => "•".repeat(pass.length);

  const stats = useMemo(
    () => ({
      total: users.length,
      admins: users.filter((u) => u.role === "admin").length,
      moderators: users.filter((u) => u.role === "moderator").length,
      regular: users.filter((u) => u.role === "user").length,
      female: users.filter((u) => u.gender === "female").length,
      male: users.filter((u) => u.gender === "male").length,
      avgAge: users.length ? Math.round(users.reduce((s, u) => s + u.age, 0) / users.length) : 0,
    }),
    [users]
  );

  const columns = useMemo(
    () => [
      columnHelper.accessor("id", {
        header: "ID",
        cell: (info) => <span className="font-mono text-xs text-slate-400">#{info.getValue()}</span>,
        enableColumnFilter: false,
      }),
      columnHelper.accessor((row) => `${row.firstName} ${row.lastName}`, {
        id: "fullName",
        header: "User",
        cell: (info) => {
          const row = info.row.original;
          return (
            <div className="flex items-center gap-3">
              <UserAvatar userId={row.id} firstName={row.firstName} role={row.role} />
              <div>
                <div className="text-sm font-semibold text-slate-900">{info.getValue()}</div>
                <div className="flex items-center gap-1 text-xs text-slate-400">
                  <User size={10} />@{row.username}
                </div>
              </div>
            </div>
          );
        },
      }),
      columnHelper.accessor("email", {
        header: "Contact",
        cell: (info) => {
          const row = info.row.original;
          return (
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-1.5 text-sm text-slate-700">
                <Mail size={12} className="shrink-0 text-teal-500" />
                {info.getValue()}
              </div>
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <Phone size={11} className="shrink-0 text-teal-400" />
                {row.phone}
              </div>
            </div>
          );
        },
      }),
      columnHelper.accessor("age", {
        header: "Age",
        cell: (info) => (
          <div className="flex items-center gap-1.5">
            <Calendar size={12} className="text-amber-500" />
            <span className="text-sm font-medium text-slate-700">{info.getValue()} yrs</span>
          </div>
        ),
      }),
      columnHelper.accessor("gender", {
        header: "Gender",
        cell: (info) => {
          const g = info.getValue();
          return (
            <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold ${genderTheme[g] || "bg-slate-100 text-slate-700"}`}>
              {g === "female" ? <User size={11} /> : <UserCheck size={11} />}
              {g.charAt(0).toUpperCase() + g.slice(1)}
            </span>
          );
        },
      }),
      columnHelper.accessor("role", {
        header: "Role",
        cell: (info) => <RoleTag role={info.getValue()} />,
      }),
      columnHelper.accessor((row) => row.company, {
        id: "company",
        header: "Company",
        cell: (info) => {
          const c = info.getValue();
          return (
            <div className="flex flex-col gap-0.5">
              <div className="flex items-center gap-1.5 text-sm font-medium text-slate-800">
                <Building2 size={12} className="shrink-0 text-violet-400" />
                {c.name}
              </div>
              <div className="flex items-center gap-1 text-xs text-slate-500">
                <Briefcase size={10} className="shrink-0 text-slate-400" />
                {c.title}
              </div>
              <div className="flex items-center gap-1 text-xs text-slate-400">
                <MapPin size={10} className="shrink-0 text-slate-400" />
                {c.department}
              </div>
            </div>
          );
        },
      }),
      columnHelper.accessor("address", {
        header: "Location",
        cell: (info) => {
          const a = info.getValue();
          return (
            <div className="text-sm text-slate-600">
              <div className="flex items-center gap-1">
                <MapPin size={12} className="shrink-0 text-rose-400" />
                {a.city}, {a.stateCode}
              </div>
              <div className="ml-4 text-xs text-slate-400">{a.country}</div>
            </div>
          );
        },
      }),
      columnHelper.accessor("bloodGroup", {
        header: "Health",
        cell: (info) => {
          const row = info.row.original;
          return (
            <div className="flex flex-col gap-1">
              <span className={`inline-flex w-fit items-center gap-1 rounded-md px-2 py-0.5 text-xs font-bold ${bloodTheme[row.bloodGroup] || "bg-slate-100 text-slate-700"}`}>
                <Droplets size={10} />
                {row.bloodGroup}
              </span>
              <div className="flex items-center gap-1 text-xs text-slate-500">
                <Eye size={10} className="text-slate-400" />
                {row.eyeColor}
              </div>
              <div className="flex items-center gap-1 text-xs text-slate-500">
                <Ruler size={10} className="text-slate-400" />
                {row.height}cm
                <Weight size={10} className="ml-1 text-slate-400" />
                {row.weight}kg
              </div>
            </div>
          );
        },
      }),
      columnHelper.accessor("university", {
        header: "Education",
        cell: (info) => (
          <div className="flex items-center gap-1.5 text-sm text-slate-700">
            <GraduationCap size={13} className="shrink-0 text-teal-500" />
            <span className="max-w-40 truncate">{info.getValue()}</span>
          </div>
        ),
      }),
      columnHelper.accessor("bank", {
        header: "Banking",
        cell: (info) => {
          const b = info.getValue();
          return (
            <div className="flex flex-col gap-0.5">
              <div className="flex items-center gap-1 font-mono text-xs text-slate-600">
                <CreditCard size={10} className="shrink-0 text-slate-400" />
                {b.cardNumber.slice(-4).padStart(b.cardNumber.length, "•")}
              </div>
              <div className="text-xs text-slate-500">
                {b.cardType} • {b.currency}
              </div>
              <div className="text-xs text-slate-400">Exp: {b.cardExpire}</div>
            </div>
          );
        },
      }),
      columnHelper.accessor("crypto", {
        header: "Crypto",
        cell: (info) => {
          const c = info.getValue();
          return (
            <div className="flex flex-col gap-0.5">
              <div className="flex items-center gap-1 text-xs font-medium text-slate-700">
                <Bitcoin size={11} className="text-amber-500" />
                {c.coin}
              </div>
              <div className="text-xs text-slate-500">{c.network}</div>
              <div className="max-w-32 truncate font-mono text-xs text-slate-400">
                {c.wallet.slice(0, 10)}...{c.wallet.slice(-8)}
              </div>
            </div>
          );
        },
      }),
      columnHelper.accessor("password", {
        header: "Password",
        cell: (info) => {
          const row = info.row.original;
          const isVisible = visiblePasswords.has(row.id);
          return (
            <div className="flex items-center gap-2">
              <code className="rounded bg-slate-50 px-1.5 py-0.5 font-mono text-xs text-slate-600">
                {isVisible ? row.password : maskPassword(row.password)}
              </code>
              <button onClick={() => togglePassword(row.id)} className="text-slate-400 transition-colors hover:text-teal-600">
                {isVisible ? <EyeOff size={12} /> : <Eye size={12} />}
              </button>
              <button onClick={() => copyToClipboard(row.password, `pass-${row.id}`)} className="text-slate-400 transition-colors hover:text-teal-600">
                {copiedField === `pass-${row.id}` ? <CheckCircle2 size={12} className="text-teal-500" /> : <Copy size={12} />}
              </button>
            </div>
          );
        },
      }),
    ],
    [visiblePasswords, copiedField]
  );

  const table = useReactTable({
    data: users,
    columns,
    state: { sorting, columnFilters, globalFilter, columnVisibility, pagination },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onGlobalFilterChange: setGlobalFilter,
    onColumnVisibilityChange: setColumnVisibility,
    onPaginationChange: setPagination,
    globalFilterFn: "includesString",
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  const statCards = [
    { label: "Total", value: stats.total, icon: Users, tone: "text-teal-600 bg-teal-50" },
    { label: "Admins", value: stats.admins, icon: Crown, tone: "text-violet-600 bg-violet-50" },
    { label: "Moderators", value: stats.moderators, icon: ShieldCheck, tone: "text-sky-600 bg-sky-50" },
    { label: "Users", value: stats.regular, icon: User, tone: "text-slate-600 bg-slate-100" },
    { label: "Female", value: stats.female, icon: User, tone: "text-rose-600 bg-rose-50" },
    { label: "Male", value: stats.male, icon: UserCheck, tone: "text-teal-600 bg-teal-50" },
    { label: "Avg age", value: stats.avgAge, icon: Calendar, tone: "text-amber-600 bg-amber-50" },
  ];

  return (
    <main className="min-h-screen w-full bg-slate-50">
      <div className="mx-auto w-full max-w-7xl p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-teal-400 shadow-lg shadow-slate-900/10">
              <Users size={22} />
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">Users Directory</h1>
              <p className="text-sm text-slate-500">Live registry, synced from DummyJSON</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-700">
              <span className="h-2 w-2 animate-pulse rounded-full bg-teal-500" />
              {stats.total} synced
            </div>
            <div className="flex items-center gap-1.5 rounded-full border border-violet-200 bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700">
              <Crown size={11} />
              {stats.admins} admins
            </div>
          </div>
        </div>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-slate-200 bg-white py-24 shadow-sm">
            <div className="relative h-12 w-12">
              <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-100 border-t-teal-600" />
              <Users size={16} className="absolute inset-0 m-auto text-teal-600" />
            </div>
            <p className="text-sm font-medium text-slate-500">Loading the directory…</p>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-rose-200 bg-rose-50/50 py-20">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-rose-100 text-rose-600">
              <ShieldAlert size={26} />
            </div>
            <div className="text-center">
              <p className="font-semibold text-rose-700">Couldn't load the directory</p>
              <p className="mt-1 text-sm text-rose-500">{error}</p>
            </div>
            <button
              onClick={() => window.location.reload()}
              className="rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-rose-700"
            >
              Try again
            </button>
          </div>
        ) : (
          <>
            {/* Stats */}
            <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-7">
              {statCards.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm transition-shadow hover:shadow-md">
                  <div className={`mb-2 flex h-9 w-9 items-center justify-center rounded-xl ${stat.tone}`}>
                    <stat.icon size={16} />
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{stat.label}</p>
                  <p className="text-lg font-bold text-slate-900">{stat.value}</p>
                </div>
              ))}
            </div>

            {/* Toolbar */}
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1 sm:max-w-md">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  value={globalFilter}
                  onChange={(e) => setGlobalFilter(e.target.value)}
                  placeholder="Search name, email, company, city…"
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
              <div className="relative hidden sm:block">
                <button
                  type="button"
                  onClick={() => setShowColumnsPanel((v) => !v)}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50"
                >
                  <SlidersHorizontal size={15} />
                  Columns
                  <span className="rounded-full bg-teal-50 px-2 py-0.5 text-xs font-semibold text-teal-700">
                    {table.getVisibleLeafColumns().length}
                  </span>
                </button>
                {showColumnsPanel && (
                  <div className="absolute right-0 z-30 mt-2 w-56 rounded-xl border border-slate-200 bg-white p-2 shadow-2xl">
                    <div className="mb-2 flex items-center justify-between px-2 py-1">
                      <span className="text-xs font-bold uppercase tracking-wide text-slate-400">Toggle columns</span>
                      <button onClick={() => setShowColumnsPanel(false)} className="text-slate-400 hover:text-slate-600">
                        <X size={13} />
                      </button>
                    </div>
                    {table
                      .getAllLeafColumns()
                      .filter((c) => c.getCanHide())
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
                      <td colSpan={table.getAllLeafColumns().length} className="py-20 text-center">
                        <div className="flex flex-col items-center gap-3">
                          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                            <UserX size={24} />
                          </div>
                          <p className="text-sm font-medium text-slate-500">No one matches that search</p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    table.getRowModel().rows.map((row) => (
                      <tr key={row.id} className="group transition-colors hover:bg-teal-50/40">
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
            <div className="flex flex-col gap-3 md:hidden">
              {table.getRowModel().rows.length === 0 ? (
                <div className="flex flex-col items-center gap-3 rounded-2xl border border-slate-200 bg-white py-16 shadow-sm">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                    <UserX size={24} />
                  </div>
                  <p className="text-sm font-medium text-slate-500">No one matches that search</p>
                </div>
              ) : (
                table.getRowModel().rows.map((row) => {
                  const u = row.original;
                  const isVisible = visiblePasswords.has(u.id);
                  return (
                    <div key={row.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <UserAvatar userId={u.id} firstName={u.firstName} role={u.role} size="lg" />
                          <div>
                            <div className="text-sm font-semibold text-slate-900">
                              {u.firstName} {u.lastName}
                            </div>
                            <div className="text-xs text-slate-400">@{u.username}</div>
                          </div>
                        </div>
                        <RoleTag role={u.role} />
                      </div>

                      <div className="mt-3 flex flex-col gap-1.5 border-t border-slate-100 pt-3">
                        <div className="flex items-center gap-1.5 text-sm text-slate-700">
                          <Mail size={12} className="shrink-0 text-teal-500" />
                          <span className="truncate">{u.email}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-slate-500">
                          <Phone size={11} className="shrink-0 text-teal-400" />
                          {u.phone}
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-slate-500">
                          <MapPin size={11} className="shrink-0 text-rose-400" />
                          {u.address.city}, {u.address.stateCode} • {u.address.country}
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-slate-500">
                          <Building2 size={11} className="shrink-0 text-violet-400" />
                          {u.company.title} at {u.company.name}
                        </div>
                      </div>

                      <div className="mt-3 grid grid-cols-3 gap-2 border-t border-slate-100 pt-3 text-center">
                        <div className="rounded-lg bg-slate-50 py-1.5">
                          <p className="text-xs text-slate-400">Age</p>
                          <p className="text-sm font-semibold text-slate-700">{u.age}</p>
                        </div>
                        <div className="rounded-lg bg-slate-50 py-1.5">
                          <p className="text-xs text-slate-400">Blood</p>
                          <span className={`inline-flex items-center gap-0.5 rounded-md px-1.5 text-xs font-bold ${bloodTheme[u.bloodGroup] || "bg-slate-100 text-slate-700"}`}>
                            <Droplets size={9} />
                            {u.bloodGroup}
                          </span>
                        </div>
                        <div className="rounded-lg bg-slate-50 py-1.5">
                          <p className="text-xs text-slate-400">Gender</p>
                          <p className="text-sm font-semibold capitalize text-slate-700">{u.gender}</p>
                        </div>
                      </div>

                      <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
                        <div className="flex items-center gap-1.5 font-mono text-xs text-slate-500">
                          <code className="rounded bg-slate-50 px-1.5 py-0.5">{isVisible ? u.password : maskPassword(u.password)}</code>
                        </div>
                        <div className="flex items-center gap-2">
                          <button onClick={() => togglePassword(u.id)} className="text-slate-400 transition-colors hover:text-teal-600">
                            {isVisible ? <EyeOff size={14} /> : <Eye size={14} />}
                          </button>
                          <button onClick={() => copyToClipboard(u.password, `pass-${u.id}`)} className="text-slate-400 transition-colors hover:text-teal-600">
                            {copiedField === `pass-${u.id}` ? <CheckCircle2 size={14} className="text-teal-500" /> : <Copy size={14} />}
                          </button>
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
                  onClick={() => table.firstPage()}
                  disabled={!table.getCanPreviousPage()}
                  className="inline-flex items-center rounded-xl border border-slate-200 bg-white p-2.5 text-slate-600 shadow-sm transition-all hover:border-teal-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronsLeft size={16} />
                </button>
                <button
                  onClick={() => table.previousPage()}
                  disabled={!table.getCanPreviousPage()}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition-all hover:border-teal-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft size={14} />
                  Prev
                </button>
                <div className="hidden items-center gap-1 px-2 sm:flex">
                  {Array.from({ length: Math.min(5, table.getPageCount()) }, (_, i) => {
                    const pageIndex = i;
                    const isActive = table.getState().pagination.pageIndex === pageIndex;
                    return (
                      <button
                        key={pageIndex}
                        onClick={() => table.setPageIndex(pageIndex)}
                        className={`h-9 w-9 rounded-xl text-sm font-semibold transition-all ${
                          isActive
                            ? "bg-teal-600 text-white shadow-lg shadow-teal-500/30"
                            : "border border-slate-200 bg-white text-slate-600 hover:border-teal-300 hover:bg-teal-50"
                        }`}
                      >
                        {pageIndex + 1}
                      </button>
                    );
                  })}
                </div>
                <button
                  onClick={() => table.nextPage()}
                  disabled={!table.getCanNextPage()}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition-all hover:border-teal-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                  <ChevronRight size={14} />
                </button>
                <button
                  onClick={() => table.lastPage()}
                  disabled={!table.getCanNextPage()}
                  className="inline-flex items-center rounded-xl border border-slate-200 bg-white p-2.5 text-slate-600 shadow-sm transition-all hover:border-teal-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronsRight size={16} />
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
                <span className="flex items-center gap-1">
                  <BadgeCheck size={14} className="text-teal-500" />
                  Page <strong className="text-slate-900">{table.getState().pagination.pageIndex + 1}</strong> of{" "}
                  <strong className="text-slate-900">{table.getPageCount()}</strong>
                </span>
                <span className="text-slate-300">|</span>
                <span>
                  <strong className="text-slate-900">{table.getRowModel().rows.length}</strong> of{" "}
                  <strong className="text-slate-900">{users.length}</strong> rows
                </span>
                <select
                  value={table.getState().pagination.pageSize}
                  onChange={(e) => table.setPageSize(Number(e.target.value))}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm outline-none focus:border-teal-500"
                >
                  {[5, 10, 20, 50].map((size) => (
                    <option key={size} value={size}>
                      Show {size}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </>
        )}
      </div>
    </main>
  );
}