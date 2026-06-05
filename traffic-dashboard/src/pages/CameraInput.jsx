import { useEffect, useState } from "react";
import { Sidebar } from "../components/Sidebar";

const initialForm = {
  key: "",
  name: "",
  stream_url: "",
  location: "",
};

export default function CameraInput() {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

  const [form, setForm] = useState(initialForm);
  const [cameras, setCameras] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const fetchCameras = async () => {
    try {
      setLoading(true);

      const response = await fetch(`${API_BASE_URL}/camera`);
      const result = await response.json();

      if (result.success) {
        setCameras(result.data || []);
      }
    } catch (error) {
      console.error("Failed to fetch cameras:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCameras();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setSaving(true);

      const response = await fetch(`${API_BASE_URL}/camera`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (!result.success) {
        alert(result.message || "Gagal menyimpan kamera");
        return;
      }

      setForm(initialForm);
      fetchCameras();
    } catch (error) {
      console.error("Failed to save camera:", error);
      alert("Gagal menyimpan kamera");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = confirm("Nonaktifkan kamera ini?");

    if (!confirmDelete) return;

    try {
      const response = await fetch(`${API_BASE_URL}/camera/${id}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (result.success) {
        fetchCameras();
      }
    } catch (error) {
      console.error("Failed to delete camera:", error);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-100 text-slate-900">
      <Sidebar />

      <main className="flex-1 p-8 ml-64">
        <div className="mx-auto max-w-6xl space-y-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Input Kamera</h1>
            <p className="mt-1 text-sm text-slate-500">
              Tambahkan link CCTV atau IP camera untuk digunakan pada live monitoring.
            </p>
          </div>

          <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <form onSubmit={handleSubmit} className="grid gap-4 lg:grid-cols-2">
              <Input
                label="Camera Key"
                name="key"
                value={form.key}
                onChange={handleChange}
                placeholder="kadudampit"
              />

              <Input
                label="Nama Kamera"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Kadudampit"
              />

              <Input
                label="Lokasi"
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="Kadudampit, Sukabumi"
              />

              <Input
                label="Stream URL / IP CCTV"
                name="stream_url"
                value={form.stream_url}
                onChange={handleChange}
                placeholder="https://example.com/stream.m3u8"
              />

              <div className="lg:col-span-2">
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 disabled:opacity-60"
                >
                  {saving ? "Menyimpan..." : "Simpan Kamera"}
                </button>
              </div>
            </form>
          </section>

          <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold">Daftar Kamera</h2>
                <p className="text-sm text-slate-500">
                  Kamera aktif yang tersedia di live monitoring.
                </p>
              </div>

              <button
                onClick={fetchCameras}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold hover:bg-slate-50"
              >
                Refresh
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-190 text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-left text-xs uppercase text-slate-500">
                    <th className="py-3 pr-4">Key</th>
                    <th className="py-3 pr-4">Nama</th>
                    <th className="py-3 pr-4">Lokasi</th>
                    <th className="py-3 pr-4">Stream URL</th>
                    <th className="py-3 pr-4">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="5" className="py-8 text-center text-slate-500">
                        Memuat kamera...
                      </td>
                    </tr>
                  ) : cameras.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="py-8 text-center text-slate-500">
                        Belum ada kamera.
                      </td>
                    </tr>
                  ) : (
                    cameras.map((camera) => (
                      <tr
                        key={camera.id}
                        className="border-b border-slate-100 last:border-0"
                      >
                        <td className="py-4 pr-4 font-semibold">{camera.key}</td>
                        <td className="py-4 pr-4">{camera.name}</td>
                        <td className="py-4 pr-4">{camera.location || "-"}</td>
                        <td className="max-w-90 truncate py-4 pr-4 text-slate-500">
                          {camera.stream_url}
                        </td>
                        <td className="py-4 pr-4">
                          <button
                            onClick={() => handleDelete(camera.id)}
                            className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-100"
                          >
                            Nonaktifkan
                          </button>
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

function Input({ label, name, value, onChange, placeholder }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-slate-700">{label}</span>
      <input
        name={name}
        value={value}
        onChange={onChange}
        required={name !== "location"}
        placeholder={placeholder}
        className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      />
    </label>
  );
}