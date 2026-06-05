import { useEffect, useState } from "react";
import { Sidebar } from "../components/Sidebar";

export default function Gallery() {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const AI_IMAGE_BASE_URL = import.meta.env.VITE_AI_IMAGE_BASE_URL;

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchGallery = async () => {
    try {
      setLoading(true);

      const response = await fetch(`${API_BASE_URL}/violation?limit=100`);
      const result = await response.json();

      if (result.success) {
        const withImages = (result.data || []).filter((item) => item.image_url);
        setItems(withImages);
      }
    } catch (error) {
      console.error("Failed to fetch gallery:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGallery();
  }, []);

  const getImageUrl = (imageUrl) => {
    if (!imageUrl) return null;
    return `${AI_IMAGE_BASE_URL}/${imageUrl}`;
  };

  const formatDate = (value) => {
    if (!value) return "-";

    return new Intl.DateTimeFormat("id-ID", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(value));
  };

  return (
    <div className="flex min-h-screen bg-slate-100 text-slate-900">
      <Sidebar />

      <main className="flex-1 p-8 ml-64">
        <div className="mx-auto max-w-7xl space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Gallery</h1>
              <p className="mt-1 text-sm text-slate-500">
                Capture gambar hanya dari event no helmet.
              </p>
            </div>

            <button
              onClick={fetchGallery}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
            >
              Refresh
            </button>
          </div>

          {loading ? (
            <div className="rounded-lg border border-slate-200 bg-white p-6 text-sm text-slate-500">
              Memuat gallery...
            </div>
          ) : items.length === 0 ? (
            <div className="rounded-lg border border-slate-200 bg-white p-6 text-sm text-slate-500">
              Belum ada gambar pelanggaran.
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm"
                >
                  <img
                    src={getImageUrl(item.image_url)}
                    alt="Violation capture"
                    className="aspect-video w-full object-cover"
                  />

                  <div className="space-y-3 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-bold capitalize">{item.camera}</h3>
                        <p className="text-xs text-slate-500">
                          {formatDate(item.timestamp)}
                        </p>
                      </div>

                      <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-700">
                        NO HELMET
                      </span>
                    </div>

                    <div className="text-sm text-slate-600">
                      {item.detections?.length || 0} object detected
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}