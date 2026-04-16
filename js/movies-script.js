"use strict";

const movies = [
  {
    id: 1,
    titel: "Inception",
    genre: "Science-fiction",
    year: 2010,
    duration: 2.28,
    img: "img/inception.webp",
    url: "https://www.imdb.com/title/tt1375666/",
    alt: "Her ses filmplakaten for Inception",
    placeholder: "Inception, 2010",
  },

  {
    id: 2,
    titel: "The Dark Knight",
    genre: "Action",
    year: 2008,
    duration: 2.32,
    img: "img/the-dark-knight.webp",
    url: "https://www.imdb.com/title/tt0468569/",
    alt: "Her ses filmplakaten for The Dark Knight",
    placeholder: "The Dark Knight, 2008",
  },
  {
    id: 3,
    titel: "Forrest Gump",
    genre: "Drama",
    year: 1994,
    duration: 2.22,
    img: "img/forrest-gump.webp",
    url: "https://www.imdb.com/title/tt0109830/",
    alt: "Her ses filmplakaten for Forrest Gump",
    placeholder: "Forrest Gump, 1994",
  },
  {
    id: 4,
    titel: "Superbad",
    genre: "Comedy",
    year: 2007,
    duration: 1.53,
    img: "img/superbad.webp",
    url: "https://www.imdb.com/title/tt0829482/",
    alt: "Her ses filmplakaten for Superbad",
    placeholder: "Superbad, 2007",
  },
  {
    id: 5,
    titel: "It",
    genre: "Horror",
    year: 2017,
    duration: 2.15,
    img: "img/it.webp",
    url: "https://www.imdb.com/title/tt1396484/",
    alt: "Her ses filmplakaten for It",
    placeholder: "It, 2017",
  },
  {
    id: 6,
    titel: "The Hangover",
    genre: "Comedy",
    year: 2009,
    duration: 1.4,
    img: "img/the-hangover.webp",
    url: "https://www.imdb.com/title/tt1119646/",
    alt: "Her ses filmplakaten for The Hangover",
    placeholder: "The Hangover, 2009",
  },
  {
    id: 7,
    titel: "The Conjuring",
    genre: "Horror",
    year: 2013,
    duration: 1.52,
    img: "img/the-conjuring.webp",
    url: "https://www.imdb.com/title/tt1457767/",
    alt: "Her ses filmplakaten for The Conjuring",
    placeholder: "The Conjuring, 2013",
  },
  {
    id: 8,
    titel: "Interstellar",
    genre: "Science-fiction",
    year: 2014,
    duration: 2.55,
    img: "img/interstellar.jpg",
    url: "https://www.imdb.com/title/tt0816692/",
    alt: "Her ses filmplakaten for Interstellar",
    placeholder: "Interstellar, 2014",
  },
  {
    id: 9,
    titel: "The Matrix",
    genre: "Science-fiction",
    year: 1999,
    duration: 3.02,
    img: "img/the-matrix.webp",
    url: "https://www.imdb.com/title/tt0133093/",
    alt: "Her ses filmplakaten for The Matrix",
    placeholder: "The Matrix, 1999",
  },
  {
    id: 10,
    titel: "Pulp Fiction",
    genre: "Drama",
    year: 1994,
    duration: 1.39,
    img: "img/pulp-fiction.webp",
    url: "https://www.imdb.com/title/tt0110912/",
    alt: "Her ses filmplakaten for Pulp Fiction",
    placeholder: "Pulp Fiction, 1994",
  },
];

const moviesContainer = document.querySelector("#movies-container");

function displayMovies(movieList) {
  moviesContainer.innerHTML = "";

  movies.forEach((movie) => {
    moviesContainer.innerHTML += `
    <article>
            <h2>${movie.titel}</h2>
            <p>${movie.genre}</p>
            <p>${movie.year}</p>
            <p>${movie.duration}</p>
        <figure>
            <a 
            href="${movie.url}" 
            target="_blank" 
            rel="noopener noreferrer">
            <img src="${movie.img}" alt="${movie.alt}">
            </a>
        <figcaption>
            ${movie.placeholder}
        </figcaption>
        </figure>
    </article>

        `;
  });
}

displayMovies(movies);
