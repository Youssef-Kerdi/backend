import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

export default function UpdateBook() {
  const [book, setBook] = useState({ title: "", author: "", description: "", price: "", stock: "" });
  const [file, setFile] = useState(null);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    axios.get(`http://localhost:5000/books/${id}`).then(res => setBook(res.data));
  }, [id]);

  const handleChange = (e) => setBook({ ...book, [e.target.name]: e.target.value });
  const handleFile = (e) => setFile(e.target.files[0]);

  const handleClick = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    Object.keys(book).forEach(key => formData.append(key, book[key]));
    if (file) formData.append("image", file);

    await axios.put(`http://localhost:5000/books/${id}`, formData, { headers: { "Content-Type": "multipart/form-data" } });
    navigate("/");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Update Book</h1>
      <input type="text" name="title" value={book.title} onChange={handleChange} /><br />
      <input type="text" name="author" value={book.author} onChange={handleChange} /><br />
      <textarea name="description" value={book.description} onChange={handleChange}></textarea><br />
      <input type="number" name="price" value={book.price} onChange={handleChange} /><br />
      <input type="number" name="stock" value={book.stock} onChange={handleChange} /><br />
      <input type="file" onChange={handleFile} /><br />
      <button onClick={handleClick}>Update Book</button>
    </div>
  );
}
