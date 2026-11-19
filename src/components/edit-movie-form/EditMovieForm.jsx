import "./EditMovieForm.css";
import {useState} from "react";

const EditMovieForm = (props) => {
    const [result, setResult] = useState("");
    const [status, setStatus] = useState("");
    // starts as the movie's current poster
    const [preview, setPreview] = useState(props.serverUrl + props.movie.img_name);

    const onImageChange = (e) => {
        if (e.target.files.length > 0) {
            setPreview(URL.createObjectURL(e.target.files[0]));
        }
    };

    const onSubmit = async (e) => {
        e.preventDefault();

        const form = e.target;
        const formData = new FormData(form);

        setStatus("");
        setResult("Saving changes...");

        try {
            const response = await fetch(props.serverUrl + "api/movies/" + props.movie._id, {
                method: "PUT",
                body: formData
            });

            if (response.status === 200) {
                const movie = await response.json();
                setResult("Changes saved!");
                setStatus("success");
                props.onEdit(movie);
            } else {
                setResult("Error: " + await response.text());
                setStatus("error");
            }
        } catch (error) {
            setResult("Sorry, we couldn't reach the server. Please try again.");
            setStatus("error");
        }
    };

    return (
        <section className="edit-movie">
            <h2 className="section-title">Edit Movie</h2>
            <form className="edit-movie-form" onSubmit={onSubmit}>
                <div className="edit-movie-fields">
                    <p className="full">
                        <label htmlFor="edit-title">Title</label>
                        <input type="text" id="edit-title" name="title" defaultValue={props.movie.title} minLength="1" maxLength="50" required />
                    </p>
                    <p>
                        <label htmlFor="edit-year">Year</label>
                        <input type="number" id="edit-year" name="year" defaultValue={props.movie.year} min="1900" max={new Date().getFullYear()} step="1" required />
                    </p>
                    <p>
                        <label htmlFor="edit-rating">Rating (0 - 10)</label>
                        <input type="number" id="edit-rating" name="rating" defaultValue={props.movie.rating} min="0" max="10" step="0.1" required />
                    </p>
                    <p className="full">
                        <label htmlFor="edit-genre">Genre</label>
                        <select id="edit-genre" name="genre" defaultValue={props.movie.genre} required>
                            <option value="">Pick a genre</option>
                            <option value="Action">Action</option>
                            <option value="Comedy">Comedy</option>
                            <option value="Drama">Drama</option>
                            <option value="Sci-Fi">Sci-Fi</option>
                            <option value="Horror">Horror</option>
                            <option value="Thriller">Thriller</option>
                            <option value="Romance">Romance</option>
                            <option value="Animation">Animation</option>
                        </select>
                    </p>
                    <p className="full">
                        <label htmlFor="edit-description">Description (optional)</label>
                        <textarea id="edit-description" name="description" rows="4" maxLength="500" defaultValue={props.movie.description}></textarea>
                    </p>
                </div>
                <div className="edit-movie-poster">
                    <label htmlFor="edit-img">Poster (optional)</label>
                    <p className="poster-box">
                        <img src={preview} alt="Poster preview" />
                    </p>
                    <input type="file" id="edit-img" name="img" accept="image/*" onChange={onImageChange} />
                </div>
                <div className="edit-movie-bottom">
                    <button type="submit">Save Changes</button>
                    <button type="button" className="cancel" onClick={props.onClose}>Cancel</button>
                    <p className={"result " + status}>{result}</p>
                </div>
            </form>
        </section>
    );
};

export default EditMovieForm;
