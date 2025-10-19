import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-blue-900 text-white px-6 py-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">BuildRight</h1>
        <button className="md:hidden" onClick={() => setOpen(!open)}>
          ☰
        </button>
        <ul className="hidden md:flex space-x-6">
          <li><Link to="/" className="hover:text-yellow-300">Home</Link></li>
          <li><Link to="/projects" className="hover:text-yellow-300">Projects</Link></li>
          <li><Link to="/contact" className="hover:text-yellow-300">Contact</Link></li>
        </ul>
      </div>
      {open && (
        <ul className="md:hidden mt-4 space-y-2">
          <li><Link to="/" className="block hover:text-yellow-300">Home</Link></li>
          <li><Link to="/projects" className="block hover:text-yellow-300">Projects</Link></li>
          <li><Link to="/contact" className="block hover:text-yellow-300">Contact</Link></li>
        </ul>
      )}
    </nav>
  );
}
