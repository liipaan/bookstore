import NavBar from "./components/NavBar";

import { Routes, Route } from "react-router-dom";
import HomePage from "./Pages/HomePage";
import AddBookPage from "./Pages/AddBookPage";
import BookDetailsPage from "./Pages/BookDetailsPage";
const App = () => {
  return (
    <div className="font-mono bg-blue-100 min-h-screen">
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/add-books" element={<AddBookPage />} />
        <Route path="/:id" element={<BookDetailsPage />} />
      </Routes>
    </div>
  );
};

export default App;
