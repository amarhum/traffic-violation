import { Bell, RefreshCw } from "lucide-react";


export function Topbar() {
return (
<header className="flex items-center justify-between px-6 py-4 border-b bg-white">
<input
className="border rounded-lg px-4 py-2 w-64"
placeholder="Cari lokasi / kamera..."
/>
<div className="flex items-center gap-4">
<span className="text-sm text-gray-600">{new Date().toLocaleString()}</span>
<button className="p-2 rounded hover:bg-gray-100">
<RefreshCw size={18} />
</button>
<div className="relative">
<Bell size={18} />
<span className="absolute -top-1 -right-1 text-xs bg-red-500 text-white rounded-full px-1">3</span>
</div>
</div>
</header>
);
}