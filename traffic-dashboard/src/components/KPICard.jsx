export function KPICard({ title, value }) {
return (
<div className="bg-white border rounded-xl p-5 shadow-sm hover:shadow-md transition">
<p className="text-sm text-gray-500">{title}</p>
<h2 className="text-3xl font-bold mt-2">{value}</h2>
</div>
);
}