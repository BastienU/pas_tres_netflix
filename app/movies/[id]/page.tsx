"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";

const BASE_URL = "https://api.themoviedb.org/3";

export default function MovieDetailsPage() {
    const { id } = useParams();
    const router = useRouter();

    const [movie, setMovie] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        async function fetchMovie() {
            try {
                const res = await fetch(
                    `${BASE_URL}/movie/${id}?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}&language=fr-FR`
                );

                if (!res.ok) throw new Error();

                const data = await res.json();
                setMovie(data);
            } catch {
                setError(true);
            } finally {
                setLoading(false);
            }
        }

        fetchMovie();
    }, [id]);

    if (loading) {
        return (
            <div className="p-12 text-center text-xl animate-pulse">
                Chargement du film...
            </div>
        );
    }

    if (error || !movie) {
        return (
            <div className="p-12 text-center text-red-500 text-xl">
                Impossible de charger le film.
            </div>
        );
    }

    return (
        <main className="px-6 py-12 max-w-5xl mx-auto">

            <button
                onClick={() => router.push("/movies")}
                className="mb-8 text-red-500 hover:underline"
            >
                ← Retour au catalogue
            </button>

            <div className="grid md:grid-cols-2 gap-10 items-start">
                <Image
                    src={`https://image.tmdb.org/t/p/original${movie.poster_path}`}
                    alt={movie.title}
                    width={500}
                    height={750}
                    className="rounded-xl shadow-lg"
                />

                <div className="space-y-6">
                    <h1 className="text-4xl font-extrabold">{movie.title}</h1>

                    <p className="text-gray-300 leading-relaxed">
                        {movie.overview || "Aucun résumé disponible."}
                    </p>

                    <div className="flex flex-wrap gap-4 text-sm text-gray-300">
                        <span>⭐ {movie.vote_average}</span>
                        <span>📅 {movie.release_date?.split("-")[0]}</span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {movie.genres.map((genre: any) => (
                            <span
                                key={genre.id}
                                className="px-3 py-1 rounded-full bg-gray-800 text-sm"
                            >
                                {genre.name}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </main>
    );
}