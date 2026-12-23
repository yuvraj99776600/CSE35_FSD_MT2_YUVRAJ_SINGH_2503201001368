import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

function SearchBar() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const query = searchParams.get("q") || "";
  const [text, setText] = useState(query);

  // keep the box in sync when the user presses back or clears the search
  useEffect(() => {
    setText(query);
  }, [query]);

  function handleSubmit(e) {
    e.preventDefault();
    const value = text.trim();
    navigate(value ? `/?q=${encodeURIComponent(value)}` : "/");
  }

  return (
    <form className="search" role="search" onSubmit={handleSubmit}>
      <input
        type="search"
        placeholder="Search products"
        aria-label="Search products"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit">Search</button>
    </form>
  );
}

export default SearchBar;
