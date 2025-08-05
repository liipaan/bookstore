import { useEffect } from "react";
import { useBookStore } from "../Store/book.store";
import BookCard from "../components/BookCard";
import { Link } from "react-router-dom";
const HomePage = () => {
  const { getBooks, books } = useBookStore();
  useEffect(() => {
    getBooks();
  }, []);

  return (
    <div className="container mx-auto p-2">
      <h1 className="text-4xl text-center my-5 font-bold text-blue-800 italic">
        All Books📚
      </h1>
     
      {!books.length > 0 ? (
        <h1 className="text-center text-2xl font-semibold italic">There is No Books Currently available!
          <Link className="ml-2 text-blue-900 underline" to="/add-books">Add New Book</Link>
        </h1>
      ) : (
         <div className="grid grid-cols sm:grid-cols-2 md:grid-cols-3 gap-4 ">
        {books.map((book) => <BookCard key={book._id} book={book} />)} </div>
      )}
     
    </div>
  );
};

export default HomePage;
