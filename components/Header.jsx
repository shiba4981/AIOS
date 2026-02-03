import { useState } from 'react';
import Icons from './Icons';

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="header-inner container">
        <a className="brand" href="#">All-In-One Solution</a>

        <button
          className="menu-toggle"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <Icons.Close /> : <Icons.Menu />}
        </button>

        <nav className={`nav ${open ? 'open' : ''}`}>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#founders">Team</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}

