// Home page UI
import SearchBar from "../components/SearchBar";

export default function Home() {
  return (
    <div className="container mt-5">

      {/* App Title */}
      <h1 className="text-center mb-4">
        AI Product Search Engine
      </h1>

      {/* Search component */}
      <SearchBar />

    </div>
  );
}
