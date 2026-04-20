const shows = [
  {
    title: "Breaking Bad",
    year: 2008,
    genre: "Crime",
    rating: 9.5,
    seasons: 5,
    duration: 47,
    finished: true,
    actors: ["Bryan Cranston", "Aaron Paul"],
    country: "USA"
  },
  {
    title: "Game of Thrones",
    year: 2011,
    genre: "Fantasy",
    rating: 9.2,
    seasons: 8,
    duration: 55,
    finished: true,
    actors: ["Emilia Clarke", "Kit Harington"],
    country: "USA"
  },
  {
    title: "Stranger Things",
    year: 2016,
    genre: "Sci-Fi",
    rating: 8.7,
    seasons: 4,
    duration: 50,
    finished: false,
    actors: ["Millie Bobby Brown", "Finn Wolfhard"],
    country: "USA"
  },
  {
    title: "The Witcher",
    year: 2019,
    genre: "Fantasy",
    rating: 8.2,
    seasons: 3,
    duration: 60,
    finished: false,
    actors: ["Henry Cavill"],
    country: "USA"
  },
  {
    title: "Friends",
    year: 1994,
    genre: "Comedy",
    rating: 8.9,
    seasons: 10,
    duration: 22,
    finished: true,
    actors: ["Jennifer Aniston"],
    country: "USA"
  },
  {
    title: "Sherlock",
    year: 2010,
    genre: "Crime",
    rating: 9.1,
    seasons: 4,
    duration: 90,
    finished: true,
    actors: ["Benedict Cumberbatch"],
    country: "UK"
  },
  {
    title: "Dark",
    year: 2017,
    genre: "Sci-Fi",
    rating: 8.8,
    seasons: 3,
    duration: 60,
    finished: true,
    actors: ["Louis Hofmann"],
    country: "Germany"
  },
  {
    title: "Money Heist",
    year: 2017,
    genre: "Crime",
    rating: 8.2,
    seasons: 5,
    duration: 50,
    finished: true,
    actors: ["Alvaro Morte"],
    country: "Spain"
  },
  {
    title: "The Boys",
    year: 2019,
    genre: "Action",
    rating: 8.7,
    seasons: 4,
    duration: 60,
    finished: false,
    actors: ["Karl Urban"],
    country: "USA"
  },
  {
    title: "House of the Dragon",
    year: 2022,
    genre: "Fantasy",
    rating: 8.5,
    seasons: 2,
    duration: 60,
    finished: false,
    actors: ["Emma D'Arcy"],
    country: "USA"
  }
];

shows.forEach(show => {
  console.log(`${show.title} — рейтинг: ${show.rating}`);
});

const formatted = shows.map(show => {
  return `${show.title} (${show.year}) — ${show.seasons} сезонов`;
});
console.log(formatted);

const unfinished = shows.filter(show => !show.finished);
console.log(unfinished);


const moreThan5 = shows.find(show => show.seasons > 5);
console.log(moreThan5);

const hasHighRating = shows.some(show => show.rating > 9);
console.log(hasHighRating);

const allAfter2000 = shows.every(show => show.year > 2000);
console.log(allAfter2000);

const avgRating = shows.reduce((sum, show) => sum + show.rating, 0) / shows.length;
console.log(avgRating);;

const sorted = [...shows].sort((a, b) => b.rating - a.rating);
console.log(sorted);