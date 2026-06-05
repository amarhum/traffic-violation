import { useEffect, useMemo, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Sidebar } from "../components/Sidebar";
import { apiFetch } from "../utils/apiFetch";

export default function Dashboard() {
  const [violations, setViolations] = useState([]);
  const [dashboard, setDashboard] = useState({
    totals: {
      helmet: 0,
      noHelmet: 0,
    },
    hourly: [],
  });
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      const [violationResult, dashboardResult] = await Promise.all([
        apiFetch("/violation?limit=10"),
        apiFetch("/violation/dashboard"),
      ]);

      if (violationResult.success) {
        setViolations(violationResult.data || []);
      }

      if (dashboardResult.success) {
        setDashboard({
          totals: dashboardResult.totals || {
            helmet: 0,
            noHelmet: 0,
          },
          hourly: dashboardResult.hourly || [],
        });
      }
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();

    const interval = setInterval(fetchDashboardData, 60 * 60 * 1000);

    return () => clearInterval(interval);
  }, []);

  const stats = useMemo(() => {
    const helmet = dashboard.totals.helmet || 0;
    const noHelmet = dashboard.totals.noHelmet || 0;

    return {
      helmet,
      noHelmet,
      totalDetections: helmet + noHelmet,
    };
  }, [dashboard]);

  const formatDate = (value) => {
    if (!value) return "-";

    return new Intl.DateTimeFormat("id-ID", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(value));
  };

  const formatTypes = (types = []) => {
    if (!Array.isArray(types) || types.length === 0) return "Unknown";

    return types.join(", ");
  };

  return (
    <div className="flex min-h-screen bg-slate-100 text-slate-900">
      <Sidebar />

      <main className="flex-1 p-8 ml-64">
        <div className="mx-auto max-w-7xl space-y-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">
                Statistics Overview
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Ringkasan total deteksi helmet dan no helmet dari database.
              </p>
            </div>

            <button
              onClick={fetchDashboardData}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
            >
              Refresh Data
            </button>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <Card
              title="Helmet Detection"
              value={loading ? "..." : stats.helmet}
              description="Total semua deteksi helmet"
            />

            <Card
              title="No Helmet"
              value={loading ? "..." : stats.noHelmet}
              description="Total semua deteksi nohelmet"
              danger
            />

            <Card
              title="Total Deteksi"
              value={loading ? "..." : stats.totalDetections}
              description="Total helmet dan nohelmet"
            />
          </div>

          <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6 flex flex-col gap-2 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <h2 className="text-lg font-bold">
                  Detection Trend 24 Jam
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Grafik jumlah deteksi helmet dan no helmet per jam.
                </p>
              </div>

              <span className="w-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
                UPDATE PER JAM
              </span>
            </div>

            <div className="h-85">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={dashboard.hourly}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis
                    dataKey="label"
                    tick={{ fontSize: 12 }}
                    stroke="#64748b"
                  />
                  <YAxis
                    allowDecimals={false}
                    tick={{ fontSize: 12 }}
                    stroke="#64748b"
                  />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="helmet"
                    name="Helmet"
                    stroke="#16a34a"
                    strokeWidth={3}
                    dot={false}
                    activeDot={{ r: 5 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="noHelmet"
                    name="No Helmet"
                    stroke="#dc2626"
                    strokeWidth={3}
                    dot={false}
                    activeDot={{ r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </section>

          <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold">Recent Violation Logs</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Data terbaru yang tersimpan di database.
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-190 text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-left text-xs uppercase text-slate-500">
                    <th className="py-3 pr-4">ID</th>
                    <th className="py-3 pr-4">Violation Type</th>
                    <th className="py-3 pr-4">Camera</th>
                    <th className="py-3 pr-4">Detection</th>
                    <th className="py-3 pr-4">Time</th>
                    <th className="py-3 pr-4">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {violations.length === 0 ? (
                    <tr>
                      <td
                        colSpan="6"
                        className="py-8 text-center text-slate-500"
                      >
                        Belum ada data pelanggaran.
                      </td>
                    </tr>
                  ) : (
                    violations.map((item) => (
                      <tr
                        key={item.id}
                        className="border-b border-slate-100 last:border-0"
                      >
                        <td className="py-4 pr-4 font-semibold">
                          #{item.id}
                        </td>

                        <td className="py-4 pr-4">
                          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold capitalize text-blue-700">
                            {formatTypes(item.types)}
                          </span>
                        </td>

                        <td className="py-4 pr-4 font-medium capitalize">
                          {item.camera}
                        </td>

                        <td className="py-4 pr-4">
                          {item.detections?.length || 0} object
                        </td>

                        <td className="py-4 pr-4 text-slate-500">
                          {formatDate(item.timestamp)}
                        </td>

                        <td className="py-4 pr-4">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-bold ${
                              item.has_nohelmet
                                ? "bg-red-50 text-red-700"
                                : "bg-emerald-50 text-emerald-700"
                            }`}
                          >
                            {item.has_nohelmet ? "NO HELMET" : "DETECTED"}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

function Card({ title, value, description, danger }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-sm font-medium text-slate-500">{title}</p>
      <h2
        className={`mt-3 text-3xl font-bold ${
          danger ? "text-red-600" : "text-slate-900"
        }`}
      >
        {value}
      </h2>
      <p className="mt-2 text-sm text-slate-500">{description}</p>
    </div>
  );
}