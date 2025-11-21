import { useState } from "react";
import BookRow from "./BookRow";
import SearchForm from "./SearchForm";
import { searchBooks } from "../services/book-service";
import { Route, Routes } from "react-router";
import BookDetail from "./BookDetail";

export default function Books() {
  var [filteredBooks, setFilteredBooks] = useState([]);
  var [isLoading, setIsLoading] = useState(false);
  var [errors, setErrors] = useState([]);

  function handleResults(bookResults) {
    setIsLoading(false);
    if (bookResults.length) {
      setFilteredBooks(bookResults);
    }
  }
  function handleRequestError(error) {
    setIsLoading(false);
    setErrors(["Error occurred when retrieving book data"]);
    console.error(error);
  }

  function handleBeforeSearch() {
    setFilteredBooks([]);
    setErrors([]);
  }
  function handleSearch(searchText) {
    searchBooks(searchText).then(handleResults).catch(handleRequestError);
    setIsLoading(true);
  }
  return (
    <Routes>
      <Route path=":bookId" element={<BookDetail />} />
      <Route
        path=""
        element={
          <>
            <h2>Find a book</h2>
            <SearchForm
              onBeforeSubmit={handleBeforeSearch}
              onSubmit={handleSearch}
            />
            <div className="book-results-container">
              {isLoading ? (
                <span>Loading results</span>
              ) : filteredBooks && filteredBooks.length ? (
                <ul>
                  <li>
                    {filteredBooks.map((b) => (
                      <BookRow {...b} />
                    ))}
                  </li>
                </ul>
              ) : errors.length ? (
                <ul>
                  {errors.map((e) => (
                    <li>{e}</li>
                  ))}
                </ul>
              ) : (
                <span>No results</span>
              )}
            </div>
          </>
        }
      />
    </Routes>
  );
}
