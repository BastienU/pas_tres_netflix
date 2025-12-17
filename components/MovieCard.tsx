import Image from "next/image";
import Link from "next/link";

export default function MovieCard({ movie }: { movie: any }) {
    return (
        <Link href={`/movies/${movie.id}`}>
            <div className="bg-gray-900 rounded-xl p-3 hover:scale-[1.03] transition shadow-lg cursor-pointer">
                <Image
                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                    alt={movie.title}
                    width={500}
                    height={750}
                    className="rounded-lg object-cover"
                />
                <h3 className="mt-3 text-lg font-semibold">{movie.title}</h3>
                <p className="text-sm text-gray-400">⭐ {movie.vote_average}</p>
            </div>
        </Link>
    );
}