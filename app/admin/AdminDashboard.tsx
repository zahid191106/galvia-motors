"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Activity,
  ArrowRight,
  Bell,
  CarFront,
  Check,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  FileText,
  ImagePlus,
  LayoutDashboard,
  LogOut,
  Menu,
  Pencil,
  Plus,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Star,
  Trash2,
  WifiOff,
  X,
} from "lucide-react";

export type AdminCar = {
  _id: string;
  _createdAt?: string;
  title: string;
  make?: string;
  model?: string;
  year?: number;
  price?: number;
  availability?: string;
  fuelType?: string;
  gearbox?: string;
  mileage?: number;
  doors?: number;
  bodyType?: string;
  color?: string;
  engine?: string;
  description?: string;
  features?: string[];
  isFeatured?: boolean;
  images?: { _key?: string; asset?: { url?: string } }[];
};
type Car = AdminCar;

const money = (value = 0) =>
  new Intl.NumberFormat("en-IE", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(value);

const panelClass =
  "min-w-0 rounded-lg border border-slate-200 bg-white shadow-sm shadow-slate-900/[0.03]";
const mutedClass = "text-sm text-slate-500";
const fieldClass =
  "mt-1.5 min-h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-rose-700 focus:ring-2 focus:ring-rose-800/10";

export default function AdminDashboard({
  initialCars,
  inventoryUnavailable = false,
}: {
  initialCars: Car[];
  inventoryUnavailable?: boolean;
}) {
  const router = useRouter();
  const cars = initialCars;
  const [section, setSection] = useState<"Dashboard" | "Cars">("Dashboard");
  const [menuOpen, setMenuOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [editingCar, setEditingCar] = useState<Car | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [notice, setNotice] = useState("");
  const [noticeError, setNoticeError] = useState(false);
  const [busy, setBusy] = useState(false);
  const [files, setFiles] = useState<FileList | null>(null);

  const filteredCars = useMemo(() => {
    const query = search.trim().toLowerCase();
    return cars.filter((car) => {
      const matchesSearch = `${car.title} ${car.make || ""} ${car.model || ""}`
        .toLowerCase()
        .includes(query);
      const matchesStatus =
        statusFilter === "all" ||
        (car.availability || "available") === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [cars, search, statusFilter]);

  const availableCars = cars.filter((car) => car.availability !== "sold");
  const soldCars = cars.filter((car) => car.availability === "sold");
  const featuredCars = cars.filter((car) => car.isFeatured);
  const missingPhotos = cars.filter((car) => !car.images?.length).length;
  const missingDescriptions = cars.filter(
    (car) => !car.description?.trim(),
  ).length;
  const inventoryMonths = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(1);
    date.setMonth(date.getMonth() - 6 + index);
    const count = cars.filter((car) => {
      if (!car._createdAt) return false;
      const created = new Date(car._createdAt);
      return (
        created.getFullYear() === date.getFullYear() &&
        created.getMonth() === date.getMonth()
      );
    }).length;
    return {
      label: date.toLocaleDateString("en-IE", { month: "short" }),
      count,
    };
  });
  const maxMonthlyAdds = Math.max(
    1,
    ...inventoryMonths.map((month) => month.count),
  );
  const chartPoints = inventoryMonths.map((month, index) => ({
    x: index * (700 / (inventoryMonths.length - 1)),
    y: 163 - (month.count / maxMonthlyAdds) * 145,
  }));
  const chartLine = chartPoints
    .map((point) => `${point.x},${point.y}`)
    .join(" ");
  const chartArea = `M${chartPoints[0].x} ${chartPoints[0].y} ${chartPoints
    .slice(1)
    .map((point) => `L${point.x} ${point.y}`)
    .join(" ")} L700 180 L0 180Z`;
  const availableValue = availableCars.reduce(
    (total, car) => total + (car.price || 0),
    0,
  );
  const soldValue = soldCars.reduce(
    (total, car) => total + (car.price || 0),
    0,
  );
  const inventoryValue = cars.reduce(
    (total, car) => total + (car.price || 0),
    0,
  );
  const availabilityGradient = cars.length
    ? `conic-gradient(#a30c34 0deg ${(availableCars.length / cars.length) * 360}deg, #348de0 ${(availableCars.length / cars.length) * 360}deg 360deg)`
    : "conic-gradient(#e9edf3 0deg 360deg)";

  function openForm(car?: Car) {
    if (inventoryUnavailable) {
      setNoticeError(true);
      setNotice("Reconnect to Sanity before adding or editing vehicles.");
      return;
    }
    setEditingCar(car || null);
    setFiles(null);
    setFormOpen(true);
  }

  function closeForm() {
    if (busy) return;
    setFormOpen(false);
    setEditingCar(null);
    setFiles(null);
  }

  async function saveCar(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setNotice("");
    const data = new FormData(event.currentTarget);
    for (const file of Array.from(files || [])) data.append("images", file);
    try {
      const response = await fetch("/api/admin/cars", {
        method: editingCar ? "PATCH" : "POST",
        body: data,
      });
      const result = await response.json();
      if (!response.ok)
        throw new Error(result.error || "Unable to save vehicle.");
      setFormOpen(false);
      setEditingCar(null);
      setFiles(null);
      setNoticeError(false);
      setNotice(
        editingCar
          ? "Vehicle changes saved."
          : "Vehicle added to your inventory.",
      );
      router.refresh();
    } catch (error) {
      setNoticeError(true);
      setNotice(
        error instanceof Error ? error.message : "Could not save vehicle.",
      );
    } finally {
      setBusy(false);
    }
  }

  async function deleteCar(car: Car) {
    if (inventoryUnavailable) {
      setNoticeError(true);
      setNotice("Reconnect to Sanity before changing vehicle inventory.");
      return;
    }
    if (
      !window.confirm(
        `Delete ${car.title} from your inventory? This cannot be undone.`,
      )
    )
      return;
    setBusy(true);
    setNotice("");
    try {
      const response = await fetch("/api/admin/cars", {
        method: "DELETE",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ id: car._id }),
      });
      const result = await response.json();
      if (!response.ok)
        throw new Error(result.error || "Unable to delete vehicle.");
      setNoticeError(false);
      setNotice(`${car.title} was removed from your inventory.`);
      router.refresh();
    } catch (error) {
      setNoticeError(true);
      setNotice(
        error instanceof Error ? error.message : "Could not delete vehicle.",
      );
    } finally {
      setBusy(false);
    }
  }

  async function signOut() {
    await fetch("/api/admin/login", { method: "DELETE" });
    router.refresh();
  }

  function changeSection(next: "Dashboard" | "Cars") {
    setSection(next);
    setMenuOpen(false);
  }

  return (
    <div className="min-h-screen bg-[#f6f7fb] text-slate-900 md:pl-64">
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-[#17171c] px-4 text-white shadow-xl transition-transform duration-200 md:translate-x-0 ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex items-center justify-center border-b border-white/10">
          <img
            src="/images/gm-logo2.webp"
            alt="Galvia Motors"
            className="h-full w-full object-contain"
          />
        </div>
        <div className="px-2 pb-7 pt-6 text-sm font-bold tracking-[0.14em] text-slate-400">
          SHOWROOM ADMIN
        </div>
        <p className="px-2 pb-2 text-sm font-bold tracking-[0.15em] text-slate-500">
          WORKSPACE
        </p>
        <nav className="grid gap-1" aria-label="Admin sections">
          {[
            { name: "Dashboard" as const, icon: LayoutDashboard },
            { name: "Cars" as const, icon: CarFront },
          ].map(({ name, icon: Icon }) => (
            <button
              key={name}
              onClick={() => changeSection(name)}
              className={`flex h-11 items-center gap-3 rounded-lg px-3 text-left text-sm font-medium transition cursor-pointer ${section === name ? "bg-[#a30c34] text-white shadow-lg shadow-rose-950/20" : "text-slate-300 hover:bg-white/10 hover:text-white"}`}
            >
              <Icon size={18} strokeWidth={1.8} />
              <span className="flex-1">{name}</span>
              {section === name && (
                <ChevronRight size={15} className="opacity-70" />
              )}
            </button>
          ))}
        </nav>
        <div className="mt-auto pb-2">
          {/* <div className="mb-3 grid gap-2 rounded-lg border border-white/10 bg-white/4 p-3">
            <CircleHelp size={18} className="text-rose-300" />
            <b className="text-sm">Need a hand?</b>
            <span className="text-[11px] text-slate-400">
              Visit the help centre
            </span>
            <a
              href="mailto:hello@galviamotors.ie"
              className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-white hover:text-rose-200"
            >
              Get support <ArrowRight size={13} />
            </a>
          </div> */}
          <button
            onClick={signOut}
            className="flex h-12 w-full items-center gap-3 border-t border-white/10 px-2 text-sm text-slate-300 hover:text-white"
          >
            <LogOut size={17} /> Sign out
          </button>
        </div>
      </aside>

      {menuOpen && (
        <button
          className="fixed inset-0 z-30 bg-slate-950/50 md:hidden"
          aria-label="Close navigation"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <div className="min-h-screen min-w-0">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-slate-200 bg-white/95 px-3 backdrop-blur md:px-8">
          <button
            className="grid size-9 shrink-0 place-items-center rounded-md text-slate-600 hover:bg-slate-100 md:hidden"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation"
          >
            <Menu size={21} />
          </button>
          <label className="flex h-9 min-w-0 max-w-md flex-1 items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-3 text-slate-400 focus-within:border-rose-700">
            <Search size={16} />
            <input
              placeholder="Search your inventory..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="min-w-0 flex-1 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
            />
          </label>
          <div className="ml-auto flex items-center gap-3">
            <button
              aria-label="Notifications"
              title="Notifications"
              onClick={() => {
                setNoticeError(false);
                setNotice("You’re all caught up.");
              }}
              className="relative grid size-9 place-items-center rounded-md border border-slate-200 text-slate-600 hover:bg-slate-50"
            >
              <Bell size={17} />
              <span className="absolute right-2 top-2 size-1.5 rounded-full bg-rose-700" />
            </button>
            <span className="hidden h-8 border-l border-slate-200 sm:block" />
            <div className="flex items-center gap-2">
              <span className="grid size-9 place-items-center rounded-full bg-rose-50 text-sm font-bold text-rose-800">
                MZ
              </span>
              <span className="hidden leading-tight sm:block">
                <b className="block text-sm">Muhammad Zahid</b>
                <small className="text-sm text-slate-500">
                  Administrator
                </small>
              </span>
              <ChevronDown
                size={14}
                className="hidden text-slate-500 sm:block"
              />
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1560px] px-3 py-5 sm:px-5 md:px-8 md:py-7">
          <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-2 flex items-center gap-2 text-sm font-bold tracking-[0.12em] text-slate-400">
                <span className="size-1.5 rounded-sm bg-rose-700" /> OVERVIEW{" "}
                <span>/</span> {section.toUpperCase()}
              </p>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                {section === "Dashboard" ? "Good morning, Muhammad" : "Cars"}
                <span className="ml-1.5 text-sm text-rose-700">✦</span>
              </h1>
              <p className="mt-1.5 text-sm text-slate-500">
                {section === "Dashboard"
                  ? "Here’s what’s happening with your dealership today."
                  : "Manage your vehicle listings and showroom stock."}
              </p>
            </div>
            <button
              onClick={() => openForm()}
              disabled={inventoryUnavailable}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-[#a30c34] px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-[#850b2b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Plus size={16} /> Add a vehicle
            </button>
          </div>

          {inventoryUnavailable && (
            <div
              role="alert"
              className="mb-4 flex flex-wrap items-center gap-3 rounded-md border border-amber-300 bg-amber-50 px-3 py-3 text-sm text-amber-950"
            >
              <WifiOff size={17} className="shrink-0" />
              <p className="min-w-0 flex-1">
                Sanity is unreachable. Inventory could not be loaded, and
                vehicle changes are disabled until you reconnect.
              </p>
              <button
                onClick={() => router.refresh()}
                className="rounded border border-amber-400 px-3 py-1.5 font-semibold hover:bg-amber-100"
              >
                Retry
              </button>
            </div>
          )}

          {notice && (
            <div
              role="status"
              className={`mb-4 flex items-center gap-2 rounded-md border px-3 py-2.5 text-sm ${noticeError ? "border-red-200 bg-red-50 text-red-800" : "border-emerald-200 bg-emerald-50 text-emerald-800"}`}
            >
              {noticeError ? <X size={15} /> : <Check size={15} />}
              <span>{notice}</span>
              <button
                className="ml-auto rounded p-1 hover:bg-black/5"
                aria-label="Dismiss message"
                onClick={() => setNotice("")}
              >
                <X size={14} />
              </button>
            </div>
          )}

          {section === "Dashboard" ? (
            <DashboardView
              cars={cars}
              availableCars={availableCars}
              soldCars={soldCars}
              featuredCars={featuredCars}
              inventoryMonths={inventoryMonths}
              chartPoints={chartPoints}
              chartLine={chartLine}
              chartArea={chartArea}
              maxMonthlyAdds={maxMonthlyAdds}
              availabilityGradient={availabilityGradient}
              availableValue={availableValue}
              soldValue={soldValue}
              inventoryValue={inventoryValue}
              missingPhotos={missingPhotos}
              missingDescriptions={missingDescriptions}
              onAdd={() => openForm()}
              onCars={() => changeSection("Cars")}
              onEdit={openForm}
              search={search}
              inventoryUnavailable={inventoryUnavailable}
            />
          ) : (
            <InventoryView
              cars={filteredCars}
              totalCount={cars.length}
              availableCount={availableCars.length}
              soldCount={soldCars.length}
              featuredCount={featuredCars.length}
              statusFilter={statusFilter}
              onStatusChange={setStatusFilter}
              onAdd={() => openForm()}
              onEdit={openForm}
              onDelete={deleteCar}
              busy={busy}
              inventoryUnavailable={inventoryUnavailable}
            />
          )}

          <footer className="mt-6 flex flex-col gap-2 border-t border-slate-200 pt-3 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
            <span>
              © {new Date().getFullYear()} Galvia Motors · Galway, Ireland
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck size={13} /> Secure admin portal · v1.0.0
            </span>
          </footer>
        </main>
      </div>

      {formOpen && (
        <VehicleDialog
          car={editingCar}
          files={files}
          busy={busy}
          onFilesChange={setFiles}
          onClose={closeForm}
          onSubmit={saveCar}
        />
      )}
    </div>
  );
}

function DashboardView({
  cars,
  availableCars,
  soldCars,
  featuredCars,
  inventoryMonths,
  chartPoints,
  chartLine,
  chartArea,
  maxMonthlyAdds,
  availabilityGradient,
  availableValue,
  soldValue,
  inventoryValue,
  missingPhotos,
  missingDescriptions,
  onAdd,
  onCars,
  onEdit,
  search,
  inventoryUnavailable,
}: {
  cars: Car[];
  availableCars: Car[];
  soldCars: Car[];
  featuredCars: Car[];
  inventoryMonths: { label: string; count: number }[];
  chartPoints: { x: number; y: number }[];
  chartLine: string;
  chartArea: string;
  maxMonthlyAdds: number;
  availabilityGradient: string;
  availableValue: number;
  soldValue: number;
  inventoryValue: number;
  missingPhotos: number;
  missingDescriptions: number;
  onAdd: () => void;
  onCars: () => void;
  onEdit: (car: Car) => void;
  search: string;
  inventoryUnavailable: boolean;
}) {
  const recentCars = cars
    .filter((car) =>
      `${car.title} ${car.make || ""} ${car.model || ""}`
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
    )
    .slice(0, 5);
  const additionsInPeriod = inventoryMonths.reduce(
    (total, month) => total + month.count,
    0,
  );

  return (
    <>
      <section className="mb-4 grid grid-cols-2 gap-3 xl:grid-cols-4">
        <StatCard
          icon={CarFront}
          label="Total vehicles"
          value={cars.length}
          note="In your inventory"
          tone="rose"
        />
        <StatCard
          icon={CarFront}
          label="Available"
          value={availableCars.length}
          note="Ready for viewing"
          tone="blue"
        />
        <StatCard
          icon={CarFront}
          label="Sold"
          value={soldCars.length}
          note="Completed listings"
          tone="green"
        />
        <StatCard
          icon={Star}
          label="Featured"
          value={featuredCars.length}
          note="Homepage listings"
          tone="violet"
        />
      </section>

      <section className="mb-4 grid gap-4 xl:grid-cols-[minmax(0,1.55fr)_minmax(310px,0.9fr)]">
        <article className={`${panelClass} overflow-hidden`}>
          <PanelHeading
            icon={Activity}
            title="Inventory additions"
            subtitle="New vehicle listings over the last 7 months"
          />
          <div className="flex items-center justify-end gap-2 px-4 text-sm text-slate-500">
            <span className="size-2 rounded-full bg-[#a30c34]" /> Vehicles
          </div>
          <div className="flex h-48 gap-2 px-3 pb-2 pt-3 sm:px-5">
            <div className="flex flex-col justify-between pb-6 text-xs text-slate-400">
              <span>{maxMonthlyAdds}</span>
              <span>{Math.round(maxMonthlyAdds * 0.75)}</span>
              <span>{Math.round(maxMonthlyAdds * 0.5)}</span>
              <span>{Math.round(maxMonthlyAdds * 0.25)}</span>
              <span>0</span>
            </div>
            <div className="relative min-w-0 flex-1 bg-[repeating-linear-gradient(90deg,transparent_0,transparent_calc(14.28%-1px),#f1f3f6_calc(14.28%-1px),#f1f3f6_14.28%)]">
              <svg
                viewBox="0 0 700 180"
                preserveAspectRatio="none"
                className="h-37.5 w-full overflow-visible"
                aria-label="Monthly vehicle additions"
              >
                {[15, 52, 89, 126, 163].map((y) => (
                  <line
                    key={y}
                    x1="0"
                    x2="700"
                    y1={y}
                    y2={y}
                    stroke="#edf0f5"
                    strokeDasharray="4 5"
                  />
                ))}
                <defs>
                  <linearGradient
                    id="inventory-fill"
                    x1="0"
                    x2="0"
                    y1="0"
                    y2="1"
                  >
                    <stop stopColor="#a20c34" stopOpacity=".12" />
                    <stop offset="1" stopColor="#a20c34" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d={chartArea} fill="url(#inventory-fill)" />
                <polyline
                  points={chartLine}
                  fill="none"
                  stroke="#a20c34"
                  strokeWidth="3"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
                {chartPoints.map((point) => (
                  <circle
                    key={point.x}
                    cx={point.x}
                    cy={point.y}
                    r="4"
                    fill="white"
                    stroke="#a20c34"
                    strokeWidth="2.5"
                  />
                ))}
              </svg>
              <div className="flex justify-between pt-1 text-xs text-slate-500">
                {inventoryMonths.map((month) => (
                  <span key={month.label}>{month.label}</span>
                ))}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 px-4 py-3 text-sm text-slate-500">
            <span>
              <span className="mr-1.5 inline-block size-1.5 rounded-full bg-emerald-500" />
              {additionsInPeriod} vehicles listed in this period
            </span>
            <button
              onClick={onCars}
              className="inline-flex items-center gap-1 font-semibold text-rose-800 hover:text-rose-950"
            >
              View inventory <ArrowRight size={13} />
            </button>
          </div>
        </article>

        <article className={panelClass}>
          <PanelHeading
            icon={CarFront}
            title="Inventory status"
            subtitle="Snapshot of your current stock"
          />
          <div className="flex flex-wrap items-center justify-center gap-6 px-4 py-3 sm:gap-8">
            <div
              className="grid size-32 shrink-0 place-items-center rounded-full"
              style={{ background: availabilityGradient }}
            >
              <div className="relative grid size-26 place-items-center rounded-full bg-white text-center">
                <div>
                  <CarFront size={21} className="mx-auto" />
                  <b className="mt-1 block text-base">{cars.length}</b>
                  <span className="text-sm text-slate-500">
                    Total stock
                  </span>
                </div>
              </div>
            </div>
            <div className="grid min-w-40 gap-4">
              <InventoryKey
                color="bg-[#a30c34]"
                label="Available"
                count={availableCars.length}
                value={availableValue}
              />
              <InventoryKey
                color="bg-blue-500"
                label="Sold"
                count={soldCars.length}
                value={soldValue}
              />
            </div>
          </div>
          <div className="flex justify-between border-t border-slate-100 px-4 py-3 text-sm text-slate-500">
            <span>{money(inventoryValue)} total asking price</span>
            <span>{cars.length} listings</span>
          </div>
        </article>
      </section>

      <section className="mb-5 grid gap-4 xl:grid-cols-[minmax(0,1.4fr)_minmax(290px,0.9fr)]">
        <article className={`${panelClass} overflow-hidden`}>
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-3">
            <div className="flex min-w-0 items-center gap-3">
              <IconTile icon={CarFront} tone="rose" />
              <div>
                <h2 className="text-sm font-bold">Recent vehicles</h2>
                <p className={mutedClass}>Your latest inventory additions</p>
              </div>
            </div>
            <button
              onClick={onCars}
              className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-rose-800 hover:text-rose-950"
            >
              View all <ArrowRight size={13} />
            </button>
          </div>
          <VehicleTable
            cars={recentCars}
            onEdit={onEdit}
            emptyText="No vehicles found. Add your first car to get started."
          />
          <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3 text-sm text-slate-500">
            <span>
              Showing {recentCars.length} of {cars.length} vehicles
            </span>
            <button
              onClick={onCars}
              className="font-semibold text-rose-800 hover:text-rose-950"
            >
              See inventory
            </button>
          </div>
        </article>

        <article className={panelClass}>
          <PanelHeading
            icon={Activity}
            title="Listing quality"
            subtitle="Details to review in your inventory"
          />
          <div className="divide-y divide-slate-100 px-4">
            <QualityRow
              icon={ImagePlus}
              label="Missing photos"
              count={missingPhotos}
            />
            <QualityRow
              icon={FileText}
              label="Missing descriptions"
              count={missingDescriptions}
            />
            <QualityRow
              icon={Star}
              label="Featured listings"
              count={featuredCars.length}
            />
          </div>
          <button
            onClick={onCars}
            className="flex w-full items-center justify-center gap-1 border-t border-slate-100 px-4 py-3 text-sm font-semibold text-rose-800 hover:bg-rose-50/60"
          >
            Manage inventory <ArrowRight size={13} />
          </button>
        </article>
      </section>

      <section>
        <div className="mb-2 flex items-center gap-2">
          <span className="grid size-7 place-items-center rounded-md bg-rose-50 text-rose-800">
            ✦
          </span>
          <div>
            <h2 className="text-sm font-bold">Quick actions</h2>
            <p className="text-sm text-slate-500">
              Shortcuts to your daily tasks
            </p>
          </div>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          <QuickAction
            icon={Plus}
            title="Add a vehicle"
            subtitle="List a new car for sale"
            primary
            onClick={onAdd}
            disabled={inventoryUnavailable}
          />
          <QuickAction
            icon={CarFront}
            title="Browse inventory"
            subtitle="Search, edit or remove listings"
            onClick={onCars}
          />
        </div>
      </section>
    </>
  );
}

function InventoryView({
  cars,
  totalCount,
  availableCount,
  soldCount,
  featuredCount,
  statusFilter,
  onStatusChange,
  onAdd,
  onEdit,
  onDelete,
  busy,
  inventoryUnavailable,
}: {
  cars: Car[];
  totalCount: number;
  availableCount: number;
  soldCount: number;
  featuredCount: number;
  statusFilter: string;
  onStatusChange: (status: string) => void;
  onAdd: () => void;
  onEdit: (car: Car) => void;
  onDelete: (car: Car) => void;
  busy: boolean;
  inventoryUnavailable: boolean;
}) {
  return (
    <section>
      <div className="mb-4 grid grid-cols-2 gap-3 xl:grid-cols-4">
        <StatCard
          icon={CarFront}
          label="Total vehicles"
          value={totalCount}
          note="In your inventory"
          tone="rose"
        />
        <StatCard
          icon={Check}
          label="Available"
          value={availableCount}
          note="Ready for viewing"
          tone="green"
        />
        <StatCard
          icon={CarFront}
          label="Sold"
          value={soldCount}
          note="Completed listings"
          tone="blue"
        />
        <StatCard
          icon={Star}
          label="Featured"
          value={featuredCount}
          note="Homepage listings"
          tone="violet"
        />
      </div>
      <article className={`${panelClass} overflow-hidden`}>
        <div className="flex flex-col gap-3 border-b border-slate-100 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <IconTile icon={CarFront} tone="rose" />
            <div>
              <h2 className="text-sm font-bold">Vehicle inventory</h2>
              <p className={mutedClass}>
                {totalCount} {totalCount === 1 ? "listing" : "listings"} in your
                showroom
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <label className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-md border border-slate-200 bg-white px-2.5 text-slate-500 sm:flex-none">
              <SlidersHorizontal size={14} />
              <select
                value={statusFilter}
                onChange={(event) => onStatusChange(event.target.value)}
                aria-label="Filter by availability"
                className="w-full bg-transparent text-sm text-slate-700 outline-none sm:w-28"
              >
                <option value="all">All statuses</option>
                <option value="available">Available</option>
                <option value="sold">Sold</option>
              </select>
            </label>
            <button
              onClick={onAdd}
              disabled={inventoryUnavailable}
              className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-md bg-[#a30c34] px-3 text-sm font-semibold text-white hover:bg-[#850b2b] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Plus size={15} /> Add vehicle
            </button>
          </div>
        </div>
        <VehicleTable
          cars={cars}
          onEdit={onEdit}
          onDelete={onDelete}
          busy={busy}
          emptyText={
            totalCount
              ? "No vehicles match this status or search."
              : "Your inventory is empty. Add your first vehicle to get started."
          }
        />
        <div className="border-t border-slate-100 px-4 py-3 text-sm text-slate-500">
          Showing {cars.length} {cars.length === 1 ? "vehicle" : "vehicles"}
        </div>
      </article>
    </section>
  );
}

function VehicleTable({
  cars,
  onEdit,
  onDelete,
  busy = false,
  emptyText,
}: {
  cars: Car[];
  onEdit: (car: Car) => void;
  onDelete?: (car: Car) => void;
  busy?: boolean;
  emptyText: string;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-165 border-collapse text-left">
        <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-400">
          <tr>
            <th className="px-4 py-3">Vehicle</th>
            <th className="px-3 py-3">Price</th>
            <th className="px-3 py-3">Status</th>
            <th className="px-3 py-3">Added</th>
            <th className="px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {cars.map((car) => (
            <tr
              key={car._id}
              className="border-t border-slate-100 text-sm hover:bg-slate-50/60"
            >
              <td className="px-4 py-2.5">
                <div className="flex min-w-48 items-center gap-2.5">
                  <div className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-md bg-slate-100 text-rose-800">
                    {car.images?.[0]?.asset?.url ? (
                      <img
                        src={car.images[0].asset.url}
                        alt={car.title}
                        className="size-full object-cover"
                      />
                    ) : (
                      <CarFront size={20} />
                    )}
                  </div>
                  <span className="min-w-0">
                    <b className="block truncate font-semibold text-slate-800">
                      {car.title}
                    </b>
                    <small className="mt-1 block text-sm text-slate-500">
                      {[car.year, car.make, car.model]
                        .filter(Boolean)
                        .join(" · ") || "Vehicle details"}
                    </small>
                  </span>
                </div>
              </td>
              <td className="whitespace-nowrap px-3 py-2.5 font-semibold text-slate-700">
                {money(car.price)}
              </td>
              <td className="px-3 py-2.5">
                <span
                  className={`inline-flex rounded px-2 py-1 text-sm font-semibold capitalize ${car.availability === "sold" ? "bg-slate-100 text-slate-600" : "bg-emerald-50 text-emerald-700"}`}
                >
                  {car.availability || "Available"}
                </span>
              </td>
              <td className="whitespace-nowrap px-3 py-2.5 text-slate-500">
                {car._createdAt
                  ? new Date(car._createdAt).toLocaleDateString("en-IE", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })
                  : "Just added"}
              </td>
              <td className="px-4 py-2.5">
                <div className="flex justify-end gap-1">
                  <button
                    onClick={() => onEdit(car)}
                    aria-label={`Edit ${car.title}`}
                    title="Edit vehicle"
                    className="grid size-8 place-items-center rounded-md text-slate-500 hover:bg-rose-50 hover:text-rose-800"
                  >
                    <Pencil size={15} />
                  </button>
                  {onDelete && (
                    <button
                      onClick={() => onDelete(car)}
                      aria-label={`Delete ${car.title}`}
                      title="Delete vehicle"
                      disabled={busy}
                      className="grid size-8 place-items-center rounded-md text-slate-500 hover:bg-red-50 hover:text-red-700 disabled:cursor-wait disabled:opacity-40"
                    >
                      <Trash2 size={15} />
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
          {cars.length === 0 && (
            <tr>
              <td
                colSpan={5}
                className="px-4 py-12 text-center text-sm text-slate-500"
              >
                {emptyText}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

function VehicleDialog({
  car,
  files,
  busy,
  onFilesChange,
  onClose,
  onSubmit,
}: {
  car: Car | null;
  files: FileList | null;
  busy: boolean;
  onFilesChange: (files: FileList | null) => void;
  onClose: () => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-slate-950/55 p-2 backdrop-blur-sm sm:p-5"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="vehicle-dialog-title"
        className="my-auto max-h-[96dvh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white shadow-2xl"
      >
        <header className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-lg bg-rose-50 text-rose-800">
              <CarFront size={19} />
            </span>
            <div>
              <h2 id="vehicle-dialog-title" className="text-sm font-bold">
                {car ? "Edit vehicle" : "Add a vehicle"}
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {car
                  ? "Update the details for this listing."
                  : "Enter the details for your new listing."}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            disabled={busy}
            aria-label="Close"
            className="grid size-8 place-items-center rounded-md bg-slate-100 text-slate-600 hover:bg-slate-200 disabled:opacity-50"
          >
            <X size={17} />
          </button>
        </header>
        <form
          key={car?._id || "new"}
          onSubmit={onSubmit}
          className="p-4 sm:p-6"
        >
          {car && <input type="hidden" name="id" value={car._id} />}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <FormField
              label="Listing title *"
              name="title"
              required
              wide
              defaultValue={car?.title}
              placeholder="e.g. BMW 330e M Sport"
            />
            <FormField
              label="Make *"
              name="make"
              required
              defaultValue={car?.make}
              placeholder="BMW"
            />
            <FormField
              label="Model *"
              name="model"
              required
              defaultValue={car?.model}
              placeholder="330e M Sport"
            />
            <FormField
              label="Year *"
              name="year"
              required
              type="number"
              min="1900"
              max="2035"
              defaultValue={car?.year}
              placeholder="2022"
            />
            <FormField
              label="Price (€) *"
              name="price"
              required
              type="number"
              min="1"
              step="100"
              defaultValue={car?.price}
              placeholder="45000"
            />
            <FormSelect
              label="Fuel type"
              name="fuelType"
              defaultValue={car?.fuelType}
            >
              <option value="">Select fuel</option>
              <option>Petrol</option>
              <option>Diesel</option>
              <option>Electric</option>
              <option>Hybrid</option>
            </FormSelect>
            <FormSelect
              label="Gearbox"
              name="gearbox"
              defaultValue={car?.gearbox}
            >
              <option value="">Select gearbox</option>
              <option>Automatic</option>
              <option>Manual</option>
            </FormSelect>
            <FormField
              label="Mileage (km)"
              name="mileage"
              type="number"
              min="0"
              defaultValue={car?.mileage}
              placeholder="45000"
            />
            <FormSelect label="Doors" name="doors" defaultValue={car?.doors}>
              <option value="">Select doors</option>
              <option value="2">2 doors</option>
              <option value="3">3 doors</option>
              <option value="4">4 doors</option>
              <option value="5">5 doors</option>
            </FormSelect>
            <FormSelect
              label="Body type"
              name="bodyType"
              defaultValue={car?.bodyType}
            >
              <option value="">Select type</option>
              <option>Hatchback</option>
              <option>Sedan</option>
              <option>SUV</option>
              <option>Coupe</option>
              <option>Convertible</option>
            </FormSelect>
            <FormField
              label="Colour"
              name="color"
              defaultValue={car?.color}
              placeholder="Black"
            />
            <FormSelect
              label="Status"
              name="availability"
              defaultValue={car?.availability || "available"}
            >
              <option value="available">Available</option>
              <option value="sold">Sold</option>
            </FormSelect>
            <FormField
              label="Engine"
              name="engine"
              defaultValue={car?.engine}
              placeholder="2.0L Hybrid"
            />
            <FormField
              label="Description"
              name="description"
              wide
              as="textarea"
              rows={3}
              defaultValue={car?.description}
              placeholder="Tell buyers about this car..."
            />
            <FormField
              label="Features"
              name="features"
              wide
              defaultValue={car?.features?.join(", ")}
              placeholder="Heated seats, parking sensors, CarPlay"
            />
            <label className="grid gap-1.5 text-sm font-medium text-slate-700 sm:col-span-2">
              Photos
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={(event) => onFilesChange(event.target.files)}
                className="block w-full cursor-pointer rounded-md border border-slate-200 text-sm text-slate-600 file:mr-3 file:border-0 file:bg-slate-100 file:px-3 file:py-2.5 file:text-sm file:font-semibold file:text-slate-700 hover:file:bg-slate-200"
              />
              <span className="text-sm font-normal text-slate-500">
                {files?.length
                  ? `${files.length} photo${files.length === 1 ? "" : "s"} selected`
                  : car?.images?.length
                    ? `${car.images.length} existing photos · choose new photos to replace`
                    : "Up to 12 images · 10 MB maximum each"}
              </span>
            </label>
            <label className="flex items-center gap-2 text-sm text-slate-700 sm:col-span-2">
              <input
                type="checkbox"
                name="isFeatured"
                value="true"
                defaultChecked={car?.isFeatured}
                className="size-4 accent-rose-800"
              />{" "}
              Feature this vehicle on the homepage
            </label>
          </div>
          <footer className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
            <span className="mr-auto text-sm text-slate-500">
              * Required field
            </span>
            <button
              type="button"
              onClick={onClose}
              disabled={busy}
              className="h-9 rounded-md border border-slate-200 px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              disabled={busy}
              className="inline-flex h-9 items-center gap-1.5 rounded-md bg-[#a30c34] px-3.5 text-sm font-semibold text-white hover:bg-[#850b2b] disabled:cursor-wait disabled:opacity-60"
            >
              {busy ? (
                "Saving…"
              ) : (
                <>
                  <Plus size={15} />
                  {car ? "Save changes" : "Publish vehicle"}
                </>
              )}
            </button>
          </footer>
        </form>
      </section>
    </div>
  );
}

function FormField({
  label,
  name,
  wide,
  as = "input",
  ...props
}: {
  label: string;
  name: string;
  wide?: boolean;
  as?: "input" | "textarea";
  [key: string]: unknown;
}) {
  const Component = as;
  return (
    <label
      className={`grid gap-0.5 text-sm font-medium text-slate-700 ${wide ? "sm:col-span-2" : ""}`}
    >
      {label}
      <Component name={name} className={fieldClass} {...props} />
    </label>
  );
}

function FormSelect({
  label,
  name,
  defaultValue,
  children,
}: {
  label: string;
  name: string;
  defaultValue?: string | number;
  children: React.ReactNode;
}) {
  return (
    <label className="grid gap-0.5 text-sm font-medium text-slate-700">
      {label}
      <select name={name} defaultValue={defaultValue} className={fieldClass}>
        {children}
      </select>
    </label>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  note,
  tone,
}: {
  icon: typeof CarFront;
  label: string;
  value: number;
  note: string;
  tone: "rose" | "blue" | "green" | "violet";
}) {
  const tones = {
    rose: "bg-rose-50 text-rose-800",
    blue: "bg-blue-50 text-blue-700",
    green: "bg-emerald-50 text-emerald-700",
    violet: "bg-violet-50 text-violet-700",
  };
  return (
    <article className={`${panelClass} min-w-0 p-3.5 sm:p-4`}>
      <span
        className={`grid size-9 place-items-center rounded-lg ${tones[tone]}`}
      >
        <Icon size={18} />
      </span>
      <p className="mt-3 text-2xl font-bold tracking-tight text-slate-900">
        {value}
      </p>
      <p className="mt-0.5 text-sm text-slate-600">{label}</p>
      <p className="mt-3 border-t border-slate-100 pt-2 text-sm text-slate-400">
        {note}
      </p>
    </article>
  );
}

function PanelHeading({
  icon: Icon,
  title,
  subtitle,
}: {
  icon: typeof Activity;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="flex items-center gap-2.5 px-4 pb-3 pt-4">
      <IconTile icon={Icon} tone="rose" />
      <div className="min-w-0">
        <h2 className="text-sm font-bold text-slate-900">{title}</h2>
        <p className={mutedClass}>{subtitle}</p>
      </div>
    </div>
  );
}

function IconTile({
  icon: Icon,
  tone,
}: {
  icon: typeof CarFront;
  tone: "rose";
}) {
  const tones = { rose: "bg-rose-50 text-rose-800" };
  return (
    <span
      className={`grid size-8 shrink-0 place-items-center rounded-md ${tones[tone]}`}
    >
      <Icon size={16} />
    </span>
  );
}

function InventoryKey({
  color,
  label,
  count,
  value,
}: {
  color: string;
  label: string;
  count: number;
  value: number;
}) {
  return (
    <div className="flex items-center justify-between gap-4 text-sm">
      <span className="flex items-center gap-2 text-slate-600">
        <i className={`size-2 rounded-full ${color}`} />
        {label}
        <small className="text-sm text-slate-400">{money(value)}</small>
      </span>
      <b className="text-slate-800">{count}</b>
    </div>
  );
}

function QualityRow({
  icon: Icon,
  label,
  count,
}: {
  icon: typeof ImagePlus;
  label: string;
  count: number;
}) {
  return (
    <div className="flex items-center gap-2.5 py-3">
      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-violet-50 text-violet-700">
        <Icon size={15} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-slate-800">
          {count} {label.toLowerCase()}
        </p>
        <span className="text-sm text-slate-400">
          {count === 0 ? "All listings covered" : "Current inventory"}
        </span>
      </div>
      <ChevronRight size={15} className="text-slate-400" />
    </div>
  );
}

function QuickAction({
  icon: Icon,
  title,
  subtitle,
  primary,
  disabled = false,
  onClick,
}: {
  icon: typeof Plus;
  title: string;
  subtitle: string;
  primary?: boolean;
  disabled?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`flex min-w-0 items-center gap-3 rounded-lg border p-3 text-left shadow-sm shadow-slate-900/2 transition disabled:cursor-not-allowed disabled:opacity-50 ${primary ? "border-[#a30c34] bg-[#a30c34] text-white hover:bg-[#850b2b]" : "border-slate-200 bg-white text-slate-900 hover:border-rose-200 hover:bg-rose-50/40"}`}
    >
      <span
        className={`grid size-9 shrink-0 place-items-center rounded-md ${primary ? "bg-white/15" : "bg-rose-50 text-rose-800"}`}
      >
        <Icon size={18} />
      </span>
      <span className="min-w-0 flex-1">
        <b className="block text-sm">{title}</b>
        <small
          className={`mt-1 block truncate text-sm ${primary ? "text-rose-100" : "text-slate-500"}`}
        >
          {subtitle}
        </small>
      </span>
      <ArrowRight
        size={15}
        className={primary ? "text-rose-100" : "text-slate-400"}
      />
    </button>
  );
}
