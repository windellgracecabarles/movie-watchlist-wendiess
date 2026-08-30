import { useState } from "react";

const AddMovieForm = ({ onAddMovie }) => {
  const [title, setTitle] = useState("");
  const [poster, setPoster] = useState("");
  const [genre, setGenre] = useState("");
  const [year, setYear] = useState("");
  const [rating, setRating] = useState(5);

  const handleSubmit = (e) => {
    e.preventDefault();

    onAddMovie({
      id: Date.now(),
      title,
      poster,
      genre,
      year: Number(year),
      rating: Number(rating),
      watched: false,
    });

    // Reset inputs
    setTitle("");
    setPoster("");
    setGenre("");
    setYear("");
    setRating(5);
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <h2 className="text-2xl font-bold mb-4">Add a Movie</h2>

      <input
        type="text"
        placeholder="Movie Title"
        className="input input-bordered w-full mb-3"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <input
        type="url"
        placeholder="Poster URL"
        className="input input-bordered w-full mb-3"
        value={poster}
        onChange={(e) => setPoster(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Genre"
        className="input input-bordered w-full mb-3"
        value={genre}
        onChange={(e) => setGenre(e.target.value)}
        required
      />

      <input
        type="number"
        placeholder="Year"
        className="input input-bordered w-full mb-3"
        value={year}
        onChange={(e) => setYear(e.target.value)}
        required
      />

      <div className="mb-4">
        <label className="block mb-2">
          Rating: {rating}
        </label>

        <input
          type="range"
          min="1"
          max="10"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          className="range"
        />
      </div>

      <button type="submit" className="btn btn-primary">
        Add Movie
      </button>
    </form>
  );
};

export default AddMovieForm;