const API_KEY = "b8409c67";
const BASE_URL = "https://www.omdbapi.com/";

export const searchMovies = async (query, page = 1) => {
  const response = await fetch(
    `${BASE_URL}?s=${query}&page=${page}&apikey=${API_KEY}`
  );
  return response.json();
};

export const getMovieDetails = async (id) => {
  const response = await fetch(
    `${BASE_URL}?i=${id}&plot=full&apikey=${API_KEY}`
  );
  return response.json();
};
