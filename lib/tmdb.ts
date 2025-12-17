const BASE_URL = "https://api.themoviedb.org/3";

export async function getPopularMovies() {
    const res = await fetch(
        `${BASE_URL}/movie/popular?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}&language=fr-FR`,
        { cache: "no-store" }
    );

    if (!res.ok) {
        throw new Error("Erreur API TMDb");
    }

    return res.json();
}