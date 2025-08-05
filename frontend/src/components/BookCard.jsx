import { FiTrash, FiEdit } from "react-icons/fi";
import { CgMoreO } from "react-icons/cg";
import { useBookStore } from "../Store/book.store";
import { confirmAlert } from "react-confirm-alert";
import "react-confirm-alert/src/react-confirm-alert.css";
import { FaRegWindowClose } from "react-icons/fa";
import Model from "react-modal";
import { useState } from "react";
import { Link } from "react-router-dom";
Model.setAppElement("#root");
const BookCard = ({ book }) => {
  const [isModelOpen, setIsModelOpen] = useState(false);
  const [BookToUpdate, setBookToUpdate] = useState(book);
  const { deleteBook, updateBook } = useBookStore();

  const handleDelete = async (bookId) => {
    confirmAlert({
      title: "Confirm Deletion",
      message: "Are You sure you want to delete this book?",
      buttons: [
        {
          label: "Yes I'm Sure",
          onClick: async () => {
            const { success, message } = await deleteBook(bookId);
            if (success) {
              console.log("Book Delete Successfully");
            } else {
              console.log("failed to delete Book");
            }
          },
        },
        {
          label: "No ,Cancel Deletion",
          onClick: () => {
            console.log("Deletion cancelled");
            return;
          },
        },
      ],
    });
  };
  const handleUpdateBook = async (bookId, updatedBook) => {
    await updateBook(bookId, updatedBook);
    setIsModelOpen(false);
  };
  return (
    <div className="bg-blue-50 flex-1 p-4 rounded-xl shadow-md hover:-translate-y-2 duration-200 ease-in-out">
      <img
        className="w-full rounded-lg h-[200px] object-cover mb-2 p-3"
        src={book.cover_image}
        alt={book.title}
      />
      <h2 className="text-2xl font-bold text-blue-800 flex justify-between items-center py-2">
        <span>Title:{book.title}</span>
        <span>Price:{book.price}</span>
      </h2>

      <div>
        <h2 className="text-lg text-blue-900">Author:{book.author}</h2>
        <h2 className="text-lg text-blue-900">Language:{book.language}</h2>
        {/* <h2 className="text-lg text-blue-900">Description:{book.description}</h2> */}
        <h2 className="text-lg text-blue-900">Uploaded:{book.createdAt}</h2>
        <h2 className="text-lg text-blue-900">Update:{book.updatedAt}</h2>

        <div className="flex items-center gap-3 py-2">
          <Link to={`/${book._id}`}>
          <button className="text-xl text-red-700 hover:text-red-800 transition-all duration-200 hover:-translate-y-1">
            <span className="flex items-center gap-2">
              {" "}
              <CgMoreO className="inline-block" />
              More
            </span>
          </button>
          </Link>
          <button
            onClick={() => setIsModelOpen(true)}
            className="text-xl text-red-700 hover:text-red-800 transition-all duration-200 hover:-translate-y-1"
          >
            <span className="flex items-center gap-2">
              <FiEdit className="inline-block" />
              Edit
            </span>
          </button>
          <button
            onClick={() => handleDelete(book._id)}
            className="text-xl text-red-700 hover:text-red-800 transition-all duration-200 hover:-translate-y-1"
          >
            <span className="flex items-center gap-2">
              <FiTrash className="inline-block" />
              Delete
            </span>
          </button>
        </div>
      </div>

      <Model
        isOpen={isModelOpen}
        className="bg-blue-50 max-w-[800px] mx-auto my-auto mt-20 p-10 rounded-lg"
      >
        {/* header */}
        <div className=" flex justify-between">
          <h2 className="text-center text-2xl text-blue-900 font-semibold py-2">
            Update Book
          </h2>
          <button onClick={() => setIsModelOpen(false)}>
            <FaRegWindowClose className="text-3xl font-bold text-red-900" />
          </button>
        </div>
        <hr className="my-4" />
        {/* content */}
        <div>
          <div className="flex flex-col gap-4">
            <input
              type="text"
              name="title"
              placeholder="Book Title"
              className=" p-2 bg-white rounded"
              value={BookToUpdate.title}
              onChange={(e) =>
                setBookToUpdate({ ...BookToUpdate, title: e.target.value })
              }
            />
            <input
              type="text"
              name="author"
              placeholder="Author Name"
              className=" p-2 bg-white rounded"
              value={BookToUpdate.author}
              onChange={(e) =>
                setBookToUpdate({ ...BookToUpdate, author: e.target.value })
              }
            />
            <input
              type="text"
              name="price"
              placeholder="Price"
              className=" p-2 bg-white rounded"
              value={BookToUpdate.price}
              onChange={(e) =>
                setBookToUpdate({ ...BookToUpdate, price: e.target.value })
              }
            />
            <input
              type="text"
              name="language"
              placeholder="Language"
              className=" p-2 bg-white rounded"
              value={BookToUpdate.language}
              onChange={(e) =>
                setBookToUpdate({ ...BookToUpdate, language: e.target.value })
              }
            />
            <input
              type="text"
              name="cover_image"
              placeholder="Cover Image URL"
              className=" p-2 bg-white rounded"
              value={BookToUpdate.cover_image}
              onChange={(e) =>
                setBookToUpdate({
                  ...BookToUpdate,
                  cover_image: e.target.value,
                })
              }
            />
            <textarea
              name="description"
              placeholder="Book Description"
              className=" p-2 bg-white rounded"
              value={BookToUpdate.description}
              onChange={(e) =>
                setBookToUpdate({
                  ...BookToUpdate,
                  description: e.target.value,
                })
              }
            ></textarea>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-5 mt-4">
          <button
            onClick={() => handleUpdateBook(book._id, BookToUpdate)}
            className="font-bold text-gray-700 rounded-lg p-2 sm:w-1/2 bg-gradient-to-r from-cyan-400 to to-blue-500"
          >
            Update
          </button>
          <button onClick={()=>setBookToUpdate(false)} className="font-bold text-gray-700 rounded-lg p-2 sm:w-1/2 bg-gradient-to-r from-red-200 to to-red-500">
            Cancel
          </button>
        </div>
      </Model>
    </div>
  );
};

export default BookCard;
