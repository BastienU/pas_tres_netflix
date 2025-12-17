"use client";

import { useEffect, useMemo, useState, useCallback } from "react";
import MovieCard from "@/components/MovieCard";
import { useParams, useRouter } from "next/navigation";

const API_URL = "https://api.themoviedb.org/3/movie/popular";

export default function MoviesPage() {
    const router = useRouter();
    const [movies, setMovies] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    const [search, setSearch] = useState("");
    const [minRating, setMinRating] = useState(0);
    const [sortByPopularity, setSortByPopularity] = useState(false);

    useEffect(() => {
        async function fetchMovies() {
            try {
                const res = await fetch(
                    `${API_URL}?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}&language=fr-FR`
                );

                if (!res.ok) throw new Error();

                const data = await res.json();
                setMovies(data.results);
            } catch {
                setError(true);
            } finally {
                setLoading(false);
            }
        }

        fetchMovies();
    }, []);

    const handleSearch = useCallback(
        (e: React.ChangeEvent<HTMLInputElement>) => {
            setSearch(e.target.value);
        },
        []
    );

    const filteredMovies = useMemo(() => {
        let filtered = movies.filter((movie) =>
            movie.title.toLowerCase().includes(search.toLowerCase())
        );

        filtered = filtered.filter(
            (movie) => movie.vote_average >= minRating
        );

        if (sortByPopularity) {
            filtered = [...filtered].sort(
                (a, b) => b.popularity - a.popularity
            );
        }

        return filtered;
    }, [movies, search, minRating, sortByPopularity]);

    if (loading) {
        return (
            <div className="p-12 text-center text-xl animate-pulse">
                Chargement des films...
            </div>
        );
    }

    if (error) {
        return (
            <div className="p-12 text-center text-red-500 text-xl">
                Impossible de charger les films.
            </div>
        );
    }

    return (
        <main className="px-6 py-12 max-w-7xl mx-auto space-y-12">

            <button
                onClick={() => router.push("/")}
                className="mb-8 text-red-500 hover:underline"
            >
                ← Retour à l'accueil
            </button>

            <section className="text-center max-w-3xl mx-auto">
                <h1 className="text-5xl font-extrabold mb-4">
                    Catalogue de films
                </h1>
                <p className="text-gray-400 text-lg">
                    Découvrez les films les plus populaires du moment.
                </p>
            </section>

            <section className="flex flex-col md:flex-row gap-4 justify-between items-center">
                <input
                    type="text"
                    placeholder="Rechercher un film..."
                    value={search}
                    onChange={handleSearch}
                    className="w-full md:w-1/2 px-4 py-2 rounded-lg bg-gray-900 border border-gray-700"
                />

                <div className="flex gap-4 items-center">
                    <select
                        value={minRating}
                        onChange={(e) => setMinRating(Number(e.target.value))}
                        className="px-4 py-2 rounded-lg bg-gray-900 border border-gray-700"
                    >
                        <option value={0}>Toutes les notes</option>
                        <option value={5}>⭐️ 5+</option>
                        <option value={7}>⭐ 7+</option>
                        <option value={8}>⭐ 8+</option>
                    </select>

                    <label className="flex items-center gap-2 cursor-pointer">
                        <input
                            type="checkbox"
                            checked={sortByPopularity}
                            onChange={() => setSortByPopularity(!sortByPopularity)}
                        />
                        Popularité
                    </label>
                </div>
            </section>

            <section className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {filteredMovies.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </section>

            {filteredMovies.length === 0 && (
                <p className="text-center text-gray-400">
                    Aucun film ne correspond à votre recherche.
                </p>
            )}
        </main>
    );
}