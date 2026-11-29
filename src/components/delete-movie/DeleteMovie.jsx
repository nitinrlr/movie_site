import "./DeleteMovie.css";
import {useState} from "react";

const DeleteMovie = (props) => {
    const [result, setResult] = useState("");
    const [status, setStatus] = useState("");

    const deleteMovie = async () => {
        setStatus("");
        setResult("Deleting movie...");

        try {
            const response = await fetch(props.serverUrl + "api/movies/" + props.movie._id, {
                method: "DELETE"
            });

            if (response.status === 200) {
                props.onDelete(props.movie);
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
        <section className="delete-movie">
            <h2>Delete {props.movie.title}?</h2>
            <p className="delete-warning">This removes the movie from MovieBuzz for everyone. This can't be undone.</p>
            <div className="delete-movie-bottom">
                <button type="button" className="confirm" onClick={deleteMovie}>Yes, Delete</button>
                <button type="button" className="cancel" onClick={props.onClose}>Cancel</button>
                <p className={"result " + status}>{result}</p>
            </div>
        </section>
    );
};

export default DeleteMovie;
