import Image from "next/image";
import { getWineById } from "@/lib/wines";
import { notFound } from "next/navigation";

interface WineDetailsProps {
  params: Promise<{ code: string; id: string }>;
}

export async function WineDetails({ params }: WineDetailsProps) {
  "use cache";
  const { id } = await params;
  const wine = await getWineById(Number(id));

  if (!wine) {
    notFound();
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Image */}
        <div className="aspect-[3/4] relative overflow-hidden rounded-lg bg-zinc-100 dark:bg-zinc-800">
          <Image
            src={wine.image}
            alt={`${wine.winery} ${wine.wine}`}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

        {/* Details */}
        <div className="flex flex-col justify-center">
          <div className="mb-4">
            <h1 className="text-4xl font-bold text-black dark:text-zinc-50 mb-2">
              {wine.wine}
            </h1>
            <p className="text-2xl text-zinc-600 dark:text-zinc-400 mb-6">
              {wine.winery}
            </p>
          </div>

          <div className="space-y-6">
            {/* Rating */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="text-3xl text-yellow-500">★</span>
                <span className="text-2xl font-bold text-black dark:text-zinc-50">
                  {wine.rating.average}
                </span>
              </div>
              <span className="text-zinc-600 dark:text-zinc-400">
                {wine.rating.reviews}
              </span>
            </div>

            {/* Location */}
            {wine.location && (
              <div>
                <h2 className="text-sm font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wide mb-2">
                  Location
                </h2>
                <p className="text-lg text-black dark:text-zinc-50">
                  {wine.location}
                </p>
              </div>
            )}

            {/* Wine ID */}
            <div>
              <h2 className="text-sm font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wide mb-2">
                Wine ID
              </h2>
              <p className="text-lg text-black dark:text-zinc-50">
                #{wine.id}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

