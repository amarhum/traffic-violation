// import { useEffect, useMemo, useState } from "react";
// import { Sidebar } from "../components/Sidebar";

// export default function LiveMonitoring() {
//   const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
//   const AI_STREAM_URL = import.meta.env.VITE_AI_STREAM_URL;
//   // const AI_IMAGE_BASE_URL = import.meta.env.VITE_AI_IMAGE_BASE_URL;

//   const cctvList = [
//     { key: "kadudampit", name: "Kadudampit" },
//     { key: "cisaat", name: "Cisaat" },
//     { key: "pelabuhanratu", name: "Pelabuhan Ratu" },
//     { key: "webcam", name: "Webcam" },
//   ];

//   const [selectedCamera, setSelectedCamera] = useState(cctvList[0]);
//   const [streamUrl, setStreamUrl] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [violations, setViolations] = useState([]);
//   const [violationLoading, setViolationLoading] = useState(false);
//   const [totalEvents, setTotalEvents] = useState(0);

// const stats = useMemo(() => {
//   const noHelmet = violations.filter((item) => item.has_nohelmet).length;

//   const detections = violations.reduce(
//     (sum, item) => sum + (item.detections?.length || 0),
//     0
//   );

//   return {
//     total: totalEvents,
//     noHelmet,
//     detections,
//   };
// }, [violations, totalEvents]);
// const fetchViolations = async () => {
//   try {
//     setViolationLoading(true);

//     const response = await fetch(
//       `${API_BASE_URL}/violation?camera=${selectedCamera.key}&limit=20`
//     );

//     const result = await response.json();

//     if (result.success) {
//       setViolations(result.data || []);
//       setTotalEvents(result.total || 0);
//     }
//   } catch (err) {
//     console.error("Failed to fetch violations:", err);
//   } finally {
//     setViolationLoading(false);
//   }
// };

//   useEffect(() => {
//     let isActive = true;

//     const startStream = async () => {
//       try {
//         setLoading(true);

//         await fetch(`${API_BASE_URL}/camera/start`, {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({
//             camera: selectedCamera.key,
//           }),
//         });

//         if (isActive) {
//           setStreamUrl(`${AI_STREAM_URL}?t=${Date.now()}`);
//         }
//       } catch (err) {
//         console.error("Failed to start stream:", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     startStream();
//     fetchViolations();

//     const interval = setInterval(fetchViolations, 5000);

//     return () => {
//       isActive = false;
//       clearInterval(interval);

//       fetch(`${API_BASE_URL}/camera/stop`, {
//         method: "POST",
//       }).catch(() => {});
//     };
//   }, [selectedCamera]);

//   const formatDate = (value) => {
//     if (!value) return "-";

//     return new Intl.DateTimeFormat("id-ID", {
//       dateStyle: "medium",
//       timeStyle: "medium",
//     }).format(new Date(value));
//   };

//   const formatTypes = (types = []) => {
//     if (!Array.isArray(types) || types.length === 0) return "Unknown";

//     return types.join(", ");
//   };

//   // const getImageUrl = (imageUrl) => {
//   //   if (!imageUrl || !AI_IMAGE_BASE_URL) return null;

//   //   return `${AI_IMAGE_BASE_URL}/${imageUrl}`;
//   // };

//   return (
//     <div className="flex min-h-screen bg-slate-100 text-slate-900">
//       <Sidebar />

//       <main className="flex-1 p-6">
//         <div className="mx-auto max-w-7xl space-y-6">
//           <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
//             <div>
//               <h1 className="text-2xl font-bold tracking-tight">
//                 Live Traffic Monitoring
//               </h1>
//               <p className="mt-1 text-sm text-slate-500">
//                 Monitoring CCTV aktif untuk kamera {selectedCamera.name}
//               </p>
//             </div>

//             <button
//               onClick={fetchViolations}
//               className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-slate-800"
//             >
//               Refresh Data
//             </button>
//           </div>

//           <div className="grid gap-4 md:grid-cols-3">
//             <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
//               <p className="text-sm text-slate-500">Total Event</p>
//               <p className="mt-2 text-3xl font-bold">{stats.total}</p>
//             </div>

//             <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
//               <p className="text-sm text-slate-500">No Helmet</p>
//               <p className="mt-2 text-3xl font-bold text-red-600">
//                 {stats.noHelmet}
//               </p>
//             </div>

//             <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
//               <p className="text-sm text-slate-500">Total Deteksi</p>
//               <p className="mt-2 text-3xl font-bold">{stats.detections}</p>
//             </div>
//           </div>

//           <div className="flex flex-wrap gap-2">
//             {cctvList.map((camera) => (
//               <button
//                 key={camera.key}
//                 onClick={() => setSelectedCamera(camera)}
//                 className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
//                   selectedCamera.key === camera.key
//                     ? "bg-blue-600 text-white shadow-sm"
//                     : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
//                 }`}
//               >
//                 {camera.name}
//               </button>
//             ))}
//           </div>

//           <div className="grid gap-6 xl:grid-cols-[1fr_380px]">
//             <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
//               <div className="relative overflow-hidden rounded-lg bg-black">
//                 {loading && (
//                   <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/60 text-sm font-medium text-white">
//                     Loading AI Stream...
//                   </div>
//                 )}

//                 {streamUrl ? (
//                   <img
//                     src={streamUrl}
//                     alt="AI Stream"
//                     className="aspect-video w-full object-contain"
//                   />
//                 ) : (
//                   <div className="flex aspect-video items-center justify-center text-white">
//                     No stream available
//                   </div>
//                 )}

//                 <div className="absolute left-3 top-3 rounded-md bg-black/70 px-3 py-1 text-xs font-semibold text-white">
//                   LIVE - {selectedCamera.name}
//                 </div>

//                 <div className="absolute bottom-3 right-3 rounded-md bg-red-600 px-2 py-1 text-xs font-bold text-white">
//                   REC
//                 </div>
//               </div>
//             </section>

//             <aside className="space-y-4">
//               <div className="flex items-center justify-between">
//                 <div>
//                   <h2 className="text-lg font-bold">Real-time Violations</h2>
//                   <p className="text-sm text-slate-500">
//                     Data terbaru dari database
//                   </p>
//                 </div>

//                 <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
//                   AUTO
//                 </span>
//               </div>

//               <div className="max-h-170 space-y-3 overflow-y-auto pr-1">
//                 {violationLoading && violations.length === 0 ? (
//                   <div className="rounded-lg border border-slate-200 bg-white p-4 text-sm text-slate-500">
//                     Memuat data pelanggaran...
//                   </div>
//                 ) : violations.length === 0 ? (
//                   <div className="rounded-lg border border-slate-200 bg-white p-4 text-sm text-slate-500">
//                     Belum ada data pelanggaran.
//                   </div>
//                 ) : (
//                   violations.map((item) => {
//                     // const imageUrl = getImageUrl(item.image_url);

//                     return (
//                       <div
//                         key={item.id}
//                         className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
//                       >
//                         <div className="flex items-start justify-between gap-3">
//                           <div>
//                             <h3 className="font-semibold capitalize">
//                               {formatTypes(item.types)}
//                             </h3>
//                             <p className="mt-1 text-xs text-slate-500">
//                               {formatDate(item.timestamp)}
//                             </p>
//                           </div>

//                           <span
//                             className={`rounded-full px-2 py-1 text-xs font-bold ${
//                               item.has_nohelmet
//                                 ? "bg-red-50 text-red-700"
//                                 : "bg-emerald-50 text-emerald-700"
//                             }`}
//                           >
//                             {item.has_nohelmet ? "NO HELMET" : "DETECTED"}
//                           </span>
//                         </div>
// {/* 
//                         {imageUrl && (
//                           <img
//                             src={imageUrl}
//                             alt="Violation capture"
//                             className="mt-3 aspect-video w-full rounded-md object-cover"
//                           />
//                         )} */}

//                         <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
//                           <div>
//                             <p className="text-xs text-slate-500">Camera</p>
//                             <p className="font-semibold">{item.camera}</p>
//                           </div>

//                           <div>
//                             <p className="text-xs text-slate-500">Detection</p>
//                             <p className="font-semibold">
//                               {item.detections?.length || 0} object
//                             </p>
//                           </div>
//                         </div>

//                         <div className="mt-3 space-y-2">
//                           {item.detections?.map((det, index) => (
//                             <div
//                               key={`${item.id}-${index}`}
//                               className="flex items-center justify-between rounded-md bg-slate-50 px-3 py-2 text-xs"
//                             >
//                               <span className="font-semibold capitalize">
//                                 {det.type}
//                               </span>
//                               <span className="text-slate-500">
//                                 {(Number(det.confidence) * 100).toFixed(1)}%
//                               </span>
//                             </div>
//                           ))}
//                         </div>
//                       </div>
//                     );
//                   })
//                 )}
//               </div>
//             </aside>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// }

import { useEffect, useMemo, useState } from "react";
import { Sidebar } from "../components/Sidebar";

export default function LiveMonitoring() {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

  const [cctvList, setCctvList] = useState([]);
  const [selectedCamera, setSelectedCamera] = useState(null);
  const [streamUrl, setStreamUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [violations, setViolations] = useState([]);
  const [violationLoading, setViolationLoading] = useState(false);
  const [totalEvents, setTotalEvents] = useState(0);

  const stats = useMemo(() => {
    const noHelmet = violations.filter((item) => item.has_nohelmet).length;

    const detections = violations.reduce(
      (sum, item) => sum + (item.detections?.length || 0),
      0
    );

    return {
      total: totalEvents,
      noHelmet,
      detections,
    };
  }, [violations, totalEvents]);

  const fetchCameras = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/camera`);
      const result = await response.json();

      if (result.success) {
        const cameras = result.data || [];

        setCctvList(cameras);

        if (!selectedCamera && cameras.length > 0) {
          setSelectedCamera(cameras[0]);
        }
      }
    } catch (err) {
      console.error("Failed to fetch cameras:", err);
    }
  };

  const fetchViolations = async (camera = selectedCamera) => {
    if (!camera) return;

    try {
      setViolationLoading(true);

      const response = await fetch(
        `${API_BASE_URL}/violation?camera=${camera.key}&limit=20`
      );

      const result = await response.json();

      if (result.success) {
        setViolations(result.data || []);
        setTotalEvents(result.total || 0);
      }
    } catch (err) {
      console.error("Failed to fetch violations:", err);
    } finally {
      setViolationLoading(false);
    }
  };

  useEffect(() => {
    fetchCameras();
  }, []);

  useEffect(() => {
    if (!selectedCamera) return;

    let isActive = true;

    const startStream = async () => {
      try {
        setLoading(true);
        setStreamUrl(null);

        const response = await fetch(`${API_BASE_URL}/camera/start`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            camera_id: selectedCamera.id,
          }),
        });

        const result = await response.json();

        if (result.success && isActive) {
          setStreamUrl(result.stream_url);
        }
      } catch (err) {
        console.error("Failed to start stream:", err);
      } finally {
        setLoading(false);
      }
    };

    startStream();
    fetchViolations(selectedCamera);

    const interval = setInterval(() => {
      fetchViolations(selectedCamera);
    }, 5000);

    return () => {
      isActive = false;
      clearInterval(interval);

      fetch(`${API_BASE_URL}/camera/stop`, {
        method: "POST",
      }).catch(() => {});
    };
  }, [selectedCamera]);

  const formatDate = (value) => {
    if (!value) return "-";

    return new Intl.DateTimeFormat("id-ID", {
      dateStyle: "medium",
      timeStyle: "medium",
    }).format(new Date(value));
  };

  const formatTypes = (types = []) => {
    if (!Array.isArray(types) || types.length === 0) return "Unknown";
    return types.join(", ");
  };

  return (
    <div className="flex min-h-screen bg-slate-100 text-slate-900">
      <Sidebar />

      <main className="flex-1 p-6 ml-64">
        <div className="mx-auto max-w-7xl space-y-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                Live Traffic Monitoring
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Monitoring CCTV aktif untuk kamera {selectedCamera?.name || "-"}
              </p>
            </div>

            <button
              onClick={() => fetchViolations()}
              className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-slate-800"
            >
              Refresh Data
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <Kpi title="Total Event" value={stats.total} />
            <Kpi title="No Helmet" value={stats.noHelmet} danger />
            <Kpi title="Total Deteksi" value={stats.detections} />
          </div>

          <div className="flex flex-wrap gap-2">
            {cctvList.length === 0 ? (
              <div className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-500">
                Belum ada kamera. Tambahkan lewat menu Input Kamera.
              </div>
            ) : (
              cctvList.map((camera) => (
                <button
                  key={camera.id}
                  onClick={() => setSelectedCamera(camera)}
                  className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                    selectedCamera?.id === camera.id
                      ? "bg-blue-600 text-white shadow-sm"
                      : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {camera.name}
                </button>
              ))
            )}
          </div>

          <div className="grid gap-6 xl:grid-cols-[1fr_380px]">
            <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
              <div className="relative overflow-hidden rounded-lg bg-black">
                {loading && (
                  <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/60 text-sm font-medium text-white">
                    Loading AI Stream...
                  </div>
                )}

                {streamUrl ? (
                  <img
                    src={streamUrl}
                    alt="AI Stream"
                    className="aspect-video w-full object-contain"
                  />
                ) : (
                  <div className="flex aspect-video items-center justify-center text-white">
                    No stream available
                  </div>
                )}

                <div className="absolute left-3 top-3 rounded-md bg-black/70 px-3 py-1 text-xs font-semibold text-white">
                  LIVE - {selectedCamera?.name || "-"}
                </div>

                <div className="absolute bottom-3 right-3 rounded-md bg-red-600 px-2 py-1 text-xs font-bold text-white">
                  REC
                </div>
              </div>
            </section>

            <aside className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold">Real-time Violations</h2>
                  <p className="text-sm text-slate-500">
                    Data terbaru dari database
                  </p>
                </div>

                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  AUTO
                </span>
              </div>

              <div className="max-h-170 space-y-3 overflow-y-auto pr-1">
                {violationLoading && violations.length === 0 ? (
                  <EmptyCard text="Memuat data pelanggaran..." />
                ) : violations.length === 0 ? (
                  <EmptyCard text="Belum ada data pelanggaran." />
                ) : (
                  violations.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="font-semibold capitalize">
                            {formatTypes(item.types)}
                          </h3>
                          <p className="mt-1 text-xs text-slate-500">
                            {formatDate(item.timestamp)}
                          </p>
                        </div>

                        <span
                          className={`rounded-full px-2 py-1 text-xs font-bold ${
                            item.has_nohelmet
                              ? "bg-red-50 text-red-700"
                              : "bg-emerald-50 text-emerald-700"
                          }`}
                        >
                          {item.has_nohelmet ? "NO HELMET" : "DETECTED"}
                        </span>
                      </div>

                      <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
                        <div>
                          <p className="text-xs text-slate-500">Camera</p>
                          <p className="font-semibold">{item.camera}</p>
                        </div>

                        <div>
                          <p className="text-xs text-slate-500">Detection</p>
                          <p className="font-semibold">
                            {item.detections?.length || 0} object
                          </p>
                        </div>
                      </div>

                      <div className="mt-3 space-y-2">
                        {item.detections?.map((det, index) => (
                          <div
                            key={`${item.id}-${index}`}
                            className="flex items-center justify-between rounded-md bg-slate-50 px-3 py-2 text-xs"
                          >
                            <span className="font-semibold capitalize">
                              {det.type}
                            </span>
                            <span className="text-slate-500">
                              {(Number(det.confidence) * 100).toFixed(1)}%
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
}

function Kpi({ title, value, danger }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-sm text-slate-500">{title}</p>
      <p className={`mt-2 text-3xl font-bold ${danger ? "text-red-600" : ""}`}>
        {value}
      </p>
    </div>
  );
}

function EmptyCard({ text }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 text-sm text-slate-500">
      {text}
    </div>
  );
}