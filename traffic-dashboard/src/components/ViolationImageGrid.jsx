export function ViolationImageGrid({ images }) {
  if (!images.length) {
    return (
      <p className="text-gray-500 text-sm">
        Belum ada pelanggaran terekam
      </p>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {images.map((img) => (
        <div
          key={img.id}
          className="border rounded-lg overflow-hidden shadow-sm"
        >
          <img
            src={img.url}
            alt="Pelanggaran"
            className="w-full h-40 object-cover"
          />
        </div>
      ))}
    </div>
  );
}
