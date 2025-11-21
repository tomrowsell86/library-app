export function searchBooks(searchText) {
  return fetch(`https://gutendex.com/books/?search=${searchText}`)
    .then((response) => response.json())
    .then(({ results }) =>
      results.map(({ id, title, summaries, authors }) => ({
        id,
        title,
        summary: summaries?.length ? summaries[0] : null,
        author: authors?.length ? authors[0] : null,
      }))
    );
}
export function getBookDetail(bookId) {
    return fetch(`https://gutendex.com/books/${bookId}`)
        .then((response) => response.json())

}
