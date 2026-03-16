const API_KEY = "67a4e523"

export async function searchMovies(search) {
  const response = await fetch(
    `https://www.omdbapi.com/?apikey=${API_KEY}&s=${search}`
  )

  const data = await response.json()
  return data.Search
}