import { useParams } from "react-router";
import { getBookDetail } from "../services/book-service";
import { useState } from "react";
export default function BookDetail() {
    let {bookId} = useParams();
    let [book, setBook] = useState(null)
    getBookDetail(bookId)
    .then(({title, summary}) => 
    ({
        title, summary
    }
    ))
    .then(book => setBook(book));
    return (
    
    <>
      {book ? (  
        <>
        <h2>
            {book.title}
        </h2>
        <p>
            {book.summary}
        </p>
        </>
        ) :
        <span>Loading book</span>
        }
    </>
    )
}