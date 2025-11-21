import { Link } from "react-router";

export default function BookRow({ id, title, author, summary }) {
  return (
    <>
      <div className="book-result">
        <div className="book-details">
          <span>ID: {id}</span>
          <span>Title: {title}</span>
          {author && <span>Author: {author.name}</span>}
        </div>
        {summary && (
          <section>
            <h3>Summary</h3>
            <p className={["wrapped"]}>{summary}</p>
          </section>
        )}
        <Link to={{pathname:`/books/${String(id)}`}}>View Detail</Link>
      </div>
    </>
  );
}
