const STORAGE_KEY = "movies-app-list";

const defaultMovies = [
  { id: 1, title: "El padrino", year: 1972 },
  { id: 2, title: "Parasite", year: 2019 },
];

function loadMovies() {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (!saved) {
    return defaultMovies.slice();
  }

  try {
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) {
      return defaultMovies.slice();
    }
    return parsed;
  } catch (error) {
    return defaultMovies.slice();
  }
}

function saveMovies() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(movies));
}

function getNextId() {
  let maxId = 0;

  movies.forEach(function (movie) {
    if (movie.id > maxId) {
      maxId = movie.id;
    }
  });

  return maxId + 1;
}

let movies = loadMovies();
let nextId = getNextId();

const moviesContainer = document.getElementById("movies-container");
const emptyMessage = document.getElementById("empty-message");
const addMovieForm = document.getElementById("add-movie-form");
const titleInput = document.getElementById("movie-title");
const yearInput = document.getElementById("movie-year");

function deleteMovie(id) {
  const index = movies.findIndex(function (movie) {
    return movie.id === id;
  });

  if (index === -1) return;

  movies.splice(index, 1);
  saveMovies();
  renderMovies();
}

function renderMovies() {
  moviesContainer.innerHTML = "";

  if (movies.length === 0) {
    emptyMessage.hidden = false;
    moviesContainer.hidden = true;
    return;
  }

  emptyMessage.hidden = true;
  moviesContainer.hidden = false;

  movies.forEach(function (movie) {
    const item = document.createElement("li");
    item.className = "movie-card";

    const info = document.createElement("div");
    info.className = "movie-card__info";

    const title = document.createElement("h3");
    title.textContent = movie.title;
    info.appendChild(title);

    if (movie.year) {
      const year = document.createElement("p");
      year.textContent = movie.year;
      info.appendChild(year);
    }

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Borrar";
    deleteButton.addEventListener("click", function () {
      deleteMovie(movie.id);
    });

    item.appendChild(info);
    item.appendChild(deleteButton);
    moviesContainer.appendChild(item);
  });
}

renderMovies();

addMovieForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const title = titleInput.value.trim();
  const yearValue = yearInput.value.trim();
  const year = yearValue ? Number(yearValue) : null;

  movies.push({
    id: nextId,
    title: title,
    year: year,
  });

  nextId = nextId + 1;
  saveMovies();

  addMovieForm.reset();
  titleInput.focus();
  renderMovies();
});
