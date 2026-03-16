import { useState, useEffect } from "react"
import MovieList from "../components/MovieList"

const API_KEY = "67a4e523"

export default function Home() {
  const [movies, setMovies] = useState([])
  const [search, setSearch] = useState("")

  // IMDb IDer for 10 James Bond filmer
  // Fikk hjelp fra ChatGPT til å få til denne delen.
  const bondIDs = [
    "tt0055928", // Dr. No
    "tt0057076", // From Russia with Love
    "tt0058150", // Goldfinger
    "tt0062512", // You Only Live Twice
    "tt0066995", // Diamonds Are Forever
    "tt0070328", // Live and Let Die
    "tt0076752", // The Spy Who Loved Me
    "tt0082398", // For Your Eyes Only
    "tt0246460", // Die Another Day
    "tt0381061"  // Casino Royale
  ]

  useEffect(() => {
    async function getBondMovies() {
      const requests = bondIDs.map(id =>
        fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`)
      )

      const responses = await Promise.all(requests)
      const data = await Promise.all(responses.map(r => r.json()))

      setMovies(data)
    }

    getBondMovies()
  }, [])

  useEffect(() => {
    async function searchMovies() {
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&s=${search}`
      )
      const data = await res.json()

      if (data.Search) {
        setMovies(data.Search)
      }
    }

    if (search.length >= 3) {
      searchMovies()
    }

  }, [search])

  return (
    <main>
      <header>
        <h1>Movie Search</h1>

        <input
          type="search"
          placeholder="Search movies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </header>

      <MovieList movies={movies} />
    </main>
  )
}