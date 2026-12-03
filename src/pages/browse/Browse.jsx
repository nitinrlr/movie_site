import "./Browse.css";
import {useState, useEffect} from "react";
import {Tooltip} from "react-tooltip";
import Pill from "../../components/pill/Pill";
import MovieCard from "../../components/movie-card/MovieCard";
import AddMovieForm from "../../components/add-movie-form/AddMovieForm";

// movies and images come from render server
const server_url = "https://moviebuzz-backend-fsd2.onrender.com/";

// one pill for each genre, the tip shows when you hover
const genres = [
    {name: "All", tip: "Every movie in our catalog"},
    {name: "Action", tip: "Explosions, chases, and big fights"},
    {name: "Comedy", tip: "Movies made to make you laugh"},
    {name: "Drama", tip: "Serious, character driven stories"},
    {name: "Sci-Fi", tip: "Space, science, and the future"},
    {name: "Horror", tip: "Scary movies best watched with the lights on"},
    {name: "Thriller", tip: "Suspense that keeps you on the edge of your seat"},
    {name: "Romance", tip: "Love stories and happy endings"},
    {name: "Animation", tip: "Animated films for all ages"}
];

const Browse = () => {
    const [movies, setMovies] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [genre, setGenre] = useState("All");
    const [sort, setSort] = useState("newest");

    useEffect(() => {
        const getMovies = async () => {
            const response = await fetch(server_url + "api/movies");
            setMovies(await response.json());
        };
        getMovies();
    }, []);

    const toggleForm = () => {
        setShowForm(!showForm);
    };

    // list updates right away
    const addMovie = (movie) => {
        setMovies([...movies, movie]);
    };

    let formButtonText = "+ Add a Movie";

    if (showForm) {
        formButtonText = "Close Form";
    }

    // only show the movies in the picked genre
    let shownMovies = movies;

    if (genre !== "All") {
        shownMovies = movies.filter((movie) => movie.genre === genre);
    }

    if (sort === "newest") {
        shownMovies = [...shownMovies].sort((a, b) => b.year - a.year);
    } else if (sort === "rating") {
        shownMovies = [...shownMovies].sort((a, b) => b.rating - a.rating);
    } else {
        shownMovies = [...shownMovies].sort((a, b) => a.title.localeCompare(b.title));
    }

    return (
        <div className="browse">
            <section className="browse-top">
                <h1 className="page-title">Explore Movies</h1>
                <div className="browse-actions">
                    <button type="button" className="add-button" onClick={toggleForm}>{formButtonText}</button>
                    <select id="sort" value={sort} onChange={(e) => setSort(e.target.value)}>
                        <option value="newest">Sort: Newest</option>
                        <option value="rating">Sort: Rating</option>
                        <option value="title">Sort: A-Z</option>
                    </select>
                </div>
            </section>
            {showForm && <AddMovieForm serverUrl={server_url} onAdd={addMovie} />}
            <nav className="genre-filter">
                <ul>
                    {genres.map((item) => (
                        <Pill
                            key={item.name}
                            name={item.name}
                            tip={item.tip}
                            active={genre === item.name}
                            onClick={() => setGenre(item.name)}
                        />
                    ))}
                </ul>
                <Tooltip id="pill-tip" />
            </nav>
            {movies.length === 0 && <p className="loading">Loading movies...</p>}
            {movies.length > 0 && shownMovies.length === 0 && <p className="no-movies">No {genre} movies yet. Add one with the button above!</p>}
            <section className="movie-grid">
                {shownMovies.map((movie) => (
                    <MovieCard
                        key={movie._id}
                        image={server_url + movie.img_name}
                        title={movie.title}
                        year={movie.year}
                        genre={movie.genre}
                        rating={movie.rating.toFixed(1)}
                        link={"/movie/" + movie._id}
                    />
                ))}
            </section>
            <nav className="pagination">
                <button type="button">Previous</button>
                <button type="button" className="active">1</button>
                <button type="button">2</button>
                <button type="button">3</button>
                <button type="button">Next</button>
            </nav>
        </div>
    );
};

export default Browse;
