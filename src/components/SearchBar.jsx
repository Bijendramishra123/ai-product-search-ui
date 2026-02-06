// Search input component
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setLoading, setResults, setError } from "../redux/searchSlice";
import { searchProducts } from "../services/api";
import ResultCard from "./ResultCard";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const dispatch = useDispatch();

  const { results, loading, error } = useSelector(
    (state) => state.search
  );

  // Handle search button click
  const handleSearch = async () => {
    if (!query.trim()) return;

    try {
      dispatch(setLoading(true));

      // timeout protection (15 sec)
      const data = await Promise.race([
        searchProducts(query),
        new Promise((_, reject) =>
          setTimeout(() => reject(new Error("Timeout")), 15000)
        ),
      ]);

      dispatch(setResults(data));
      dispatch(setLoading(false));
    } catch (err) {
      dispatch(setError("Server waking up... try again"));
      dispatch(setLoading(false));
    }
  };

  return (
    <div>

      {/* Search input */}
      <div className="input-group mb-4">
        <input
          type="text"
          className="form-control"
          placeholder="Search product..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="btn btn-primary" onClick={handleSearch}>
          Search
        </button>
      </div>

      {/* Loading spinner */}
      {loading && (
        <div className="text-center">
          <div className="spinner-border text-primary" />
        </div>
      )}

      {/* Error message */}
      {error && (
        <div className="alert alert-danger">{error}</div>
      )}

      {/* Results */}
      {results.map((item) => (
        <ResultCard key={item.product_id} item={item} />
      ))}
    </div>
  );
}
