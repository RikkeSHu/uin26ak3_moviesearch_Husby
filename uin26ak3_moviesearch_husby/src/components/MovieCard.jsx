import { Link } from "react-router-dom"

export default function MovieCard({ movie }) {
  return (
    <article>
      <Link to={`/${movie.Title}`}>
        <img
          src={movie.Poster !== "N/A" ? movie.Poster : "https://placehold.co/300x450?text=No+Image"}
          alt={movie.Title}
          onError={(e) => {
            e.target.src = "https://placehold.co/300x450?text=No+Image"
          }}
        />

        <h2>{movie.Title}</h2>
        <p>{movie.Year}</p>
      </Link>
    </article>
  )
}