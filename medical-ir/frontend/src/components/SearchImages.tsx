import { useState } from "react";
import { api } from "../APIs/customAPI";

const SearchImages = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!query) return;
    setLoading(true);
    try {
      const res = await api.post("/search", { query });
      setResults(res.data.results);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  return (
    <div className="p-6 bg-gray-900 text-white rounded-xl shadow-md w-full max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Semantic Search</h2>
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Search medical images..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 p-2 bg-gray-800 rounded"
        />
        <button
          onClick={handleSearch}
          className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded"
        >
          Search
        </button>
      </div>

      {loading ? (
        <p>Searching...</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {results.map((img) => (
            <div
              key={img._id}
              className="bg-gray-800 rounded-lg p-2 text-center shadow"
            >
              <img src={img.url} alt={img.description} className="rounded mb-2" />
              <p className="text-sm">{img.description}</p>
              <p className="text-xs text-gray-400">{img.tags?.join(", ")}</p>
              <p className="text-xs text-green-400">Score: {img.score}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SearchImages
