
fetch("/.env")
  .then(response => response.text())
  .then(response => response.split("=").pop())
  .then(getMoviesPopulars)

const API_URL = new URL("https://api.themoviedb.org/3/movie")
const IMG_PATH = "https://image.tmdb.org/t/p/w200"

const HOME = document.querySelector("#home")
const MOVIEPAGE = document.querySelector("#movie-page")


async function getMoviesPopulars(api_key) {

  const response = await fetch(API_URL + '/popular?api_key=' + api_key)
  const data = await response.json();

  const movies = data.results;

  if (!movies) {
    console.error("Aucun film trouvé, réponse API :", data);
    return;
  }

  const main = document.querySelector('main');

  for (const movie of movies) {
    const linkMovieCard = document.createElement("a");
    const movieCard = document.createElement('article');
    const movieTitle = document.createElement('h2');
    const movieImg = document.createElement("img")
    const movieDate = document.createElement("p")
    const movieTime = document.createElement("p")
    const movieCategory = document.createElement("p")

    const movieId = `/${movie.id}`
    const response = await fetch(API_URL + movieId + '?api_key=' + api_key)
    const dataDetails = await response.json();

    console.log(dataDetails);
    const moviesDetails = dataDetails;

    movieImg.src = IMG_PATH + movie.poster_path
    movieImg.alt = "Affiche du film"
    movieTitle.textContent = movie.title;
    movieDate.textContent = movie.release_date;
    movieTime.textContent = moviesDetails.runtime;


    const genres = moviesDetails.genres
    movieCategory.textContent = genres.map(genre => genre.name).join(', ')

    linkMovieCard.appendChild(movieCard)
    movieCard.appendChild(movieTitle);
    main.appendChild(movieCard);
    movieCard.appendChild(movieImg)
    movieCard.appendChild(movieTime)
    movieCard.appendChild(movieDate)
    movieCard.appendChild(movieCategory)


    movieCard.id = `${movie.id}`

  }

}


getMoviesPopulars();





