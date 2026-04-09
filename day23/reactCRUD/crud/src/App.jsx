import { useState } from 'react';
import './App.css';

function App() {
  const [name, setName] = useState('');
  const [names, setNames] = useState([]);
  const [editIndex, setEditIndex] = useState(null); // Track the index of the item being edited

  const handleSubmit = (event) => {
    event.preventDefault();
    if (name.trim() === '') return;

    if (editIndex !== null) {
      // Update the name if we're editing an existing entry
      const updatedNames = names.map((item, index) =>
        index === editIndex ? name : item
      );
      setNames(updatedNames);
      setEditIndex(null); // Reset editIndex after submitting
    } else {
      // Add a new name to the list
      setNames([...names, name]);
    }

    setName(''); // Clear the input field
  };

  const handleEdit = (index) => {
    setName(names[index]); // Set the name in the input for editing
    setEditIndex(index); // Set the index to track the item being edited
  };

  const handleDelete = (index) => {
    const newNames = names.filter((_, i) => i !== index);
    setNames(newNames);
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit">{editIndex !== null ? 'Update' : 'Submit'}</button>
      </form>
      <ul>
        {names.map((item, index) => (
          <li key={index}>
            {item}{' '}
            <button onClick={() => handleEdit(index)}>Edit</button>
            <button onClick={() => handleDelete(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;