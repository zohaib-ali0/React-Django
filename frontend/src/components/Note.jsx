import React from 'react'

const Note = ({ note, onDelete }) => {
  const formattedDate = note.created_at
    ? new Date(note.created_at).toLocaleString('en-US', {
        dateStyle: 'medium',
        timeStyle: 'short',
      })
    : "No date"

  return (
    <div className="bg-white shadow-md rounded-xl p-4 mb-4 border border-gray-200 hover:shadow-lg transition-shadow duration-200 w-80">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 break-words">{note.title}</h3>
          <p className="text-gray-600 mt-1 break-words">{note.content}</p>
          <p className="note-date text-sm text-gray-400 mt-2">{formattedDate}</p>
        </div>
        <button
          onClick={() => onDelete(note.id)}
          className="bg-red-500 hover:bg-red-600 text-white text-sm font-medium py-1 px-3 rounded-lg transition-colors duration-200"
        >
          Delete
        </button>
      </div>
    </div>
  )
}

export default Note
