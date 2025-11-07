import React, { useState, useEffect } from "react"
import api from "../api"
import Note from "../components/Note"
import Header from "../components/Header"
import { ACCESS_TOKEN } from "../constants";
import { jwtDecode } from "jwt-decode";

const Home = () => {
  const [notes, setNotes] = useState([])
  const [content, setContent] = useState("")
  const [title, setTitle] = useState("")
  const [username, setUsername] = useState("");

  useEffect(() => {
    const token = localStorage.getItem(ACCESS_TOKEN);
    if (token) {
      try {
        const decoded = jwtDecode(token);
        setUsername(decoded.username || decoded.user_id); // depending on your backend token
      } catch (error) {
        console.error("Failed to decode token:", error);
      }
    }
  }, []);

  useEffect(() => {
    getNotes()
  }, [])

  const getNotes = () => {
    api.get("/api/notes/")
      .then((res) => res.data)
      .then((data) => setNotes(data))
      .catch((error) => alert(error))
  }

  const deleteNote = (id) => {
    api.delete(`/api/notes/delete/${id}/`)
      .then((res) => {
        if (res.status === 204) alert("Note Deleted")
        getNotes()
      })
      .catch((error) => alert(error))
  }

  const createNote = (e) => {
    e.preventDefault()
    api.post("api/notes/", { content, title })
      .then((res) => {
        if (res.status === 201) alert("Note Created")
        getNotes()
      })
      .catch((err) => alert(err))
  }

  const handleLogout = () => {
    localStorage.clear()
    window.location.href = "/login"
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header always at the top */}
      <Header name={username} logout={handleLogout} />

      {/* Page Content */}
      <div className="flex flex-col items-center justify-center flex-grow px-4 mt-6">
        <div className="w-full max-w-md mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Notes</h2>
          <div className="space-y-4">
            {notes.map((note) => (
              <Note note={note} onDelete={deleteNote} key={note.id} />
            ))}
          </div>
        </div>

        <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">
            Create a Note
          </h2>

          <form onSubmit={createNote} className="flex flex-col gap-4">
            <div>
              <label htmlFor="title" className="block text-gray-700 font-medium mb-1">
                Title:
              </label>
              <input
                type="text"
                name="title"
                id="title"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                placeholder="Enter your note title"
              />
            </div>

            <div>
              <label htmlFor="content" className="block text-gray-700 font-medium mb-1">
                Content:
              </label>
              <textarea
                name="content"
                id="content"
                required
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows="5"
                className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all resize-none"
                placeholder="Write your note here..."
              ></textarea>
            </div>

            <button
              type="submit"
              className="bg-blue-600 text-white font-medium py-2 rounded-xl hover:bg-blue-700 transition-colors duration-200"
            >
              Create
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Home
