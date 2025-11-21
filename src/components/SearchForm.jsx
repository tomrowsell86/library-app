import { useState } from "react";

export default function SearchForm({ onSubmit, onBeforeSubmit }) {
  var [searchText, setSearchText] = useState("");
  var [errors, setErrors] = useState([]);

  var isValid = !errors.length;
  function handleSubmit() {
    if (onBeforeSubmit) {
      onBeforeSubmit();
    }
    setErrors([]);
    if (!(searchText.length > 2)) {
      setErrors(["Search text not long enough."]);
    } else {
      onSubmit(searchText);
    }
  }

  return (
    <form id="search-form" action={handleSubmit}>
      <label htmlFor="search" className="visually-hidden">
        Search Title Text
      </label>
      <input
        id="search"
        type="text"
        className={isValid ? "valid" : ""}
        value={searchText}
        onChange={({ target: { value } }) => setSearchText(value)}
      />
      <button>Search</button>
      {errors.length > 0 && (
        <ul className="validation-error">
          {errors.map((error) => (
            <li>{error}</li>
          ))}
        </ul>
      )}
    </form>
  );
}
