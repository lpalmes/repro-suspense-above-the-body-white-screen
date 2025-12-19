import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getAllWines, getWineById } from "@/lib/wines";
import { marketingFlags, showPromoBanner } from "@/flags";
import { WineDetails } from "./wine-details";
import RelatedWines from "./related-wines";

interface WinePageProps {
  params: Promise<{ code: string; id: string }>;
}

export default async function WinePage({ params }: WinePageProps) {

  return (
    <div className="min-h-screen bg-zinc-50 font-sans dark:bg-black">
      <main className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">

        <Link
          href="/"
          className="inline-flex items-center gap-2 text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-zinc-50 mb-8 transition-colors"
        >
          <span>←</span>
          <span>Back to all wines</span>
        </Link>

        <WineDetails params={params} />

        <Suspense
          fallback={
            <div className="mt-16">
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-black dark:text-zinc-50 mb-2">
                  Related Wines
                </h2>
                <p className="text-lg text-zinc-600 dark:text-zinc-400">
                  Loading related wines...
                </p>
              </div>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={i}
                    className="rounded-lg bg-white dark:bg-zinc-900 shadow-sm animate-pulse"
                  >
                    <div className="aspect-[3/4] bg-zinc-200 dark:bg-zinc-800" />
                    <div className="p-4 space-y-2">
                      <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-3/4" />
                      <div className="h-3 bg-zinc-200 dark:bg-zinc-800 rounded w-1/2" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          }
        >
          <RelatedWines />
        </Suspense>
      </main>
    </div>
  );
}

export async function generateStaticParams() {
  const wines = await getAllWines();
  return wines.slice(0, 10).map((wine) => ({
    id: wine.id.toString(),
  }));
}

export async function generateMetadata({ params }: WinePageProps) {
  const { id } = await params;
  const wine = await getWineById(Number(id));

  if (!wine) {
    return {
      title: "Wine Not Found",
    };
  }

  return {
    title: `${wine.wine} - ${wine.winery}`,
    description: `${wine.wine} from ${wine.winery}. Rated ${wine.rating.average} stars with ${wine.rating.reviews}.`,
  };
}

