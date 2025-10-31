import React, { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import AddBook from './pages/AddBook';
import BookDetail from './pages/BookDetail';
import ApiClient from './utils/api';
import Modal from './components/Modal';
import BookSearch from './pages/BookSearch'; 
import EditBook from './pages/EditBook'; 

export default function App() {
  const [isModalOpen, setModalOpen] = useState(false);

  return (
    <>
      {/* Ambient animated background ornaments */}
      <div className="bg-ornaments" aria-hidden>
        <span className="bean bean--1"></span>
        <span className="bean bean--2"></span>
        <span className="bean bean--3"></span>
        <span className="bean bean--4"></span>
        <span className="steam steam--1"></span>
        <span className="steam steam--2"></span>
        <span className="steam steam--3"></span>
      </div>
      <div className="app-container">
        <header className="app-header">
          <div className="header-inner">
            <h1 className="app-title">
              <Link to="/" className="app-title-link" aria-label="Go to home">🕮 Digital Bookshelf</Link>
            </h1>
            
            <div className="title-actions">
              <Link to="/" className="btn btn-secondary" title="Home" aria-label="Home">🏠︎ Home</Link>
              <Link to="/add" className="btn btn-secondary" title="Add Book" aria-label="Add Book">✚ Add Book</Link>
              <Link to="/edit" className="btn btn-secondary" title="Manage Books" aria-label="Manage Books">✎ Manage Books</Link>
            </div>
          </div>
        </header>
      </div>

      <div className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/books/:id" element={<BookDetail />} />
          <Route path="/add" element={<AddBook />} />
          
          {/* 3. THESE ARE THE UPDATED ROUTES */}
          <Route path="/edit" element={<BookSearch />} /> {/* /edit goes to search */}
          <Route path="/edit/:id" element={<EditBook />} /> {/* /edit/123 goes to the form */}
        </Routes>

        {/* Footer removed per request */}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setModalOpen(false)} title="About this project">
        <p>This is a small React + TypeScript frontend for the Digital Bookshelf, built for learning.</p>
        <p>The code demonstrates routing, API interaction, and a modern, centered UI design.</p>
      </Modal>
    </>
  );
}