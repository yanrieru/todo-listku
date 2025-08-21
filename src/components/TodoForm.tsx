import React, { useState } from "react";

interface TodoFormProps {
  addTodo: (text: string) => void;
}
function TodoForm({ addTodo }: TodoFormProps) {
  // State untuk menyimpan teks input
  const [text, setText] = useState<string>("");

  // Fungsi saat form disubmit
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // mencegah reload halaman

    if (text.trim() === "") return; // jika kosong, hentikan

    addTodo(text);   // kirim teks ke fungsi addTodo dari App.jsx
    setText("");     // reset input setelah submit
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
    <div className="flex w-full max-w-xl mx-auto bg-white border border-gray-300 rounded-full shadow-sm">
      <input
        type="text"
        placeholder="Add a new task..."
        value={text}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
          setText(e.target.value)
        }
        className="flex-1 px-4 py-3 bg-transparent focus:outline-none text-gray-700 placeholder-gray-400 border-none"
      />
      <button
        type="submit"
        className="-ml-2 px-6 py-3 bg-blue-500 text-white font-medium rounded-full
               hover:bg-blue-600 active:scale-95 transition-all duration-200"
      >
        Add
      </button>
    </div>
    </form> 
  );
}

export default TodoForm;
