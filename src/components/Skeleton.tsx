export function SkeletonCard() {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 animate-pulse">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-8 h-8 bg-gray-200 rounded-lg" />
        <div className="w-16 h-3 bg-gray-200 rounded" />
      </div>
      <div className="w-3/4 h-4 bg-gray-200 rounded mb-3" />
      <div className="grid grid-cols-2 gap-2">
        <div className="h-3 bg-gray-200 rounded" />
        <div className="h-3 bg-gray-200 rounded" />
      </div>
    </div>
  );
}

export function SkeletonStatCard() {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 animate-pulse">
      <div className="flex items-center justify-between mb-2">
        <div className="w-24 h-3 bg-gray-200 rounded" />
        <div className="w-5 h-5 bg-gray-200 rounded" />
      </div>
      <div className="w-16 h-8 bg-gray-200 rounded mt-2" />
    </div>
  );
}

export function SkeletonGalleryItem() {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 animate-pulse">
      <div className="aspect-[4/3] bg-gray-200" />
      <div className="p-4">
        <div className="w-3/4 h-4 bg-gray-200 rounded mb-2" />
        <div className="w-1/2 h-3 bg-gray-200 rounded" />
      </div>
    </div>
  );
}

export function SkeletonActivityRow() {
  return (
    <div className="p-5 animate-pulse">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 bg-gray-200 rounded-xl flex-shrink-0" />
        <div className="flex-1">
          <div className="w-48 h-4 bg-gray-200 rounded mb-2" />
          <div className="w-32 h-3 bg-gray-200 rounded" />
        </div>
        <div className="hidden sm:flex items-center gap-6">
          <div className="w-16 h-4 bg-gray-200 rounded" />
          <div className="w-16 h-4 bg-gray-200 rounded" />
          <div className="w-16 h-4 bg-gray-200 rounded" />
        </div>
      </div>
    </div>
  );
}
