import Link from "next/link";
import Image from "next/image";
import MovieCard from "@/components/MovieCard";
import { getPopularMovies } from "@/lib/tmdb";

export default async function Home() {
  const data = await getPopularMovies();
  const movies = data.results;

  return (
    <main className="space-y-32 pb-24">
      <section className="relative h-[70vh] w-full flex items-center justify-center">
        <Image
          src="/hero.jpg"
          alt="Hero Image"
          fill
          className="object-cover opacity-40"
        />

        <div className="relative z-10 text-center max-w-2xl px-6">
          <h1 className="text-5xl font-extrabold text-white drop-shadow-xl">
            Redécouvrez le cinéma
          </h1>
          <p className="text-xl text-gray-200 mt-4">
            Plongez dans un catalogue riche, immersif et mis à jour en continu.
          </p>

          <Link
            href="/movies"
            className="inline-block mt-8 bg-red-600 hover:bg-red-700 px-6 py-3 rounded-xl text-lg font-semibold shadow-lg transition"
          >
            Voir le catalogue
          </Link>
        </div>
      </section>

      <section className="px-6 max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">
          Pourquoi <span className="text-red-500">CinéNova</span> ?
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gray-900 p-6 rounded-xl text-center shadow-lg">
            <h3 className="text-2xl font-bold mb-2">Rapidité</h3>
            <p className="text-gray-300">
              Une navigation ultra-fluide pour explorer les films sans attente.
            </p>
          </div>

          <div className="bg-gray-900 p-6 rounded-xl text-center shadow-lg">
            <h3 className="text-2xl font-bold mb-2">Catalogue riche</h3>
            <p className="text-gray-300">
              Des milliers de films issus d’une base de données toujours à jour.
            </p>
          </div>

          <div className="bg-gray-900 p-6 rounded-xl text-center shadow-lg">
            <h3 className="text-2xl font-bold mb-2">Immersion totale</h3>
            <p className="text-gray-300">
              Un design pensé pour mettre le cinéma au cœur de l’expérience.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">
          Films populaires
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {movies.map((movie: any) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>

      <section className="text-center mt-20">
        <h3 className="text-3xl font-bold">
          Découvrez les films les plus tendances du moment
        </h3>

        <Link
          href="/movies"
          className="inline-block mt-6 bg-red-600 hover:bg-red-700 px-6 py-3 rounded-xl text-lg font-semibold shadow-lg transition"
        >
          Voir tout le catalogue
        </Link>
      </section>
    </main>
  );
}