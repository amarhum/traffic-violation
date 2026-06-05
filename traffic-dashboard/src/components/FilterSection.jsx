export function FilterSection() {
return (
<div className="bg-white border rounded-xl p-4 mb-6">
<div className="grid grid-cols-1 md:grid-cols-4 gap-4">
<select className="border rounded px-3 py-2">
<option>Lokasi Kamera</option>
</select>
<input type="date" className="border rounded px-3 py-2" />
<input type="date" className="border rounded px-3 py-2" />
<select className="border rounded px-3 py-2">
<option>Jenis Pelanggaran</option>
</select>
</div>
</div>
);
}