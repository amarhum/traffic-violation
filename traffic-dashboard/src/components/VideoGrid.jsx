export function VideoGrid() {
const videos = [
{ id: 1, label: "Menggunakan Helm" },
{ id: 2, label: "Tidak Menggunakan Helm" },
{ id: 3, label: "Melebihi Kapasitas" },
];


return (
<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
{videos.map((v) => (
<div key={v.id} className="border rounded-xl overflow-hidden">
<div className="bg-black h-40 flex items-center justify-center text-white">
Video Stream
</div>
<div className="p-3 font-semibold text-sm">{v.label}</div>
</div>
))}
</div>
);
}