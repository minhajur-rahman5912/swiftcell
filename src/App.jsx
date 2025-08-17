import React from 'react'
import Navbar from './components/Navbar/Navbar';

function App() {
  return (
    <div>
      <Navbar /> {/* ← This line makes the import "used" */}
      <h1>Welcome to Swift Cell</h1>
    </div>
  );
}

export default App;

