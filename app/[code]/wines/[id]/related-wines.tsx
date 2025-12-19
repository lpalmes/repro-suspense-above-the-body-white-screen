import Image from "next/image";
import Link from "next/link";
import { getAllWines } from "@/lib/wines";

export default async function RelatedWines() {
  const wines = await getAllWines();
  // Filter out the current wine and take a subset for related wines
  const relatedWines = wines.slice(0, 8);

  return (
    <div className="mt-16">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-black dark:text-zinc-50 mb-2">
          Related Wines
        </h2>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Discover more wines from our collection
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {relatedWines.map((wine) => (
          <Link
            key={wine.id}
            href={`/wines/${wine.id}`}
            className="group relative overflow-hidden rounded-lg bg-white dark:bg-zinc-900 shadow-sm transition-all hover:shadow-lg dark:hover:shadow-zinc-800"
          >
            <div className="aspect-[3/4] relative overflow-hidden bg-zinc-100 dark:bg-zinc-800">
              <Image
                src={wine.image}
                alt={`${wine.winery} ${wine.wine}`}
                fill
                className="object-cover transition-transform group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
              />
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-lg text-black dark:text-zinc-50 mb-1 line-clamp-1">
                {wine.wine}
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-2">
                {wine.winery}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <span className="text-yellow-500">★</span>
                  <span className="text-sm font-medium text-black dark:text-zinc-50">
                    {wine.rating.average}
                  </span>
                  <span className="text-xs text-zinc-500 dark:text-zinc-400">
                    ({wine.rating.reviews})
                  </span>
                </div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 text-right max-w-[120px] truncate">
                  {wine.location}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

