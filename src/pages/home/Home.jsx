import "./Home.css";
import {useState, useEffect} from "react";
import Hero from "../../components/hero/Hero";
import MovieCard from "../../components/movie-card/MovieCard";
import GenreCard from "../../components/genre-card/GenreCard";
import action from "./images/action.png";
import comedy from "./images/comedy.png";
import scifi from "./images/sci-fi.png";

// movies and images come from render server
const server_url = "https://moviebuzz-backend-fsd2.onrender.com/";

const Home = () => {
    const [movies, setMovies] = useState([]);

    useEffect(() => {
        const getMovies = async () => {
            const response = await fetch(server_url + "api/movies");
            setMovies(await response.json());
        };
        getMovies();
    }, []);

    // the first 5 movies from the server
    const buzzingMovies = movies.slice(0, 5);

    // the hero's details button needs jurassic park's id from the database
    let jparkLink = "/browse";
    const jpark = movies.find((movie) => movie.title === "Jurassic Park");

    if (jpark) {
        jparkLink = "/movie/" + jpark._id;
    }

    return (
        <div className="home">
            <Hero jparkLink={jparkLink} />
            <section className="buzzing">
                <h2 className="section-title">Buzzing Right Now</h2>
                {movies.length === 0 && <p className="loading">Loading movies...</p>}
                <div className="movie-row">
                    {buzzingMovies.map((movie) => (
                        <MovieCard
                            key={movie._id}
                            image={server_url + movie.img_name}
                            title={movie.title}
                            rating={movie.rating.toFixed(1)}
                            link={"/movie/" + movie._id}
                        />
                    ))}
                    <button className="row-arrow" aria-label="See more movies">&#8250;</button>
                </div>
            </section>
            <section className="genres">
                <h2 className="section-title">Famous Genres</h2>
                <div className="genre-row">
                    <GenreCard image={action} name="Action" tagline="Lots of Thrills" />
                    <GenreCard image={comedy} name="Comedy" tagline="Lots of Laughter" />
                    <GenreCard image={scifi} name="Sci-Fi" tagline="Lots of Woah" />
                    <button className="row-arrow" aria-label="See more genres">&#8250;</button>
                </div>
            </section>
        </div>
    );
};

export default Home;
