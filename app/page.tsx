"use client";

import { useMemo, useState } from "react";

const books = [
  {
    id: 1,
    title: "The Little Prince",
    author: "Antoine de Saint-Exupéry",
    category: "Fiction",
    color: "cover-peach",
    cover: "THE LITTLE PRINCE",
    label: "CLASSIC FICTION",
  },
  {
    id: 2,
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self Growth",
    color: "cover-green",
    cover: "ATOMIC HABITS",
    label: "PERSONAL DEVELOPMENT",
  },
  {
    id: 3,
    title: "The Midnight Library",
    author: "Matt Haig",
    category: "Fiction",
    color: "cover-blue",
    cover: "THE MIDNIGHT LIBRARY",
    label: "CONTEMPORARY FICTION",
  },
  {
    id: 4,
    title: "Ikigai",
    author: "Héctor García",
    category: "Lifestyle",
    color: "cover-yellow",
    cover: "IKIGAI",
    label: "LIFESTYLE",
  },
  {
    id: 5,
    title: "Sapiens",
    author: "Yuval Noah Harari",
    category: "Knowledge",
    color: "cover-brown",
    cover: "SAPIENS",
    label: "HISTORY & KNOWLEDGE",
  },
  {
    id: 6,
    title: "Before the Coffee Gets Cold",
    author: "Toshikazu Kawaguchi",
    category: "Fiction",
    color: "cover-pink",
    cover: "BEFORE THE COFFEE GETS COLD",
    label: "FICTION",
  },
];

const categories = [
  "All Books",
  "Fiction",
  "Self Growth",
  "Lifestyle",
  "Knowledge",
];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("All Books");
  const [search, setSearch] = useState("");
  const [saved, setSaved] = useState<number[]>([]);
  const [activeTab, setActiveTab] = useState("Discover");

  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      const matchesCategory =
        activeCategory === "All Books" ||
        book.category === activeCategory;

      const matchesSearch =
        book.title.toLowerCase().includes(search.toLowerCase()) ||
        book.author.toLowerCase().includes(search.toLowerCase());

      const matchesSaved =
        activeTab !== "My Library" || saved.includes(book.id);

      return matchesCategory && matchesSearch && matchesSaved;
    });
  }, [activeCategory, search, activeTab, saved]);

  function toggleSave(id: number) {
    setSaved((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  return (
    <main>
      <nav className="navbar">
        <a href="#" className="brand">
          <span className="brand-icon">l.</span>
          <span>loon<span className="brand-light">library</span></span>
        </a>

        <div className="nav-links">
          <a href="#discover">Discover</a>
          <a href="#collections">Collections</a>
          <a href="#reading-room">Reading Room</a>
          <a href="#about">About</a>
        </div>

        <a href="#my-library" className="nav-button">
          My Library <span>↗</span>
        </a>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">
            YOUR DIGITAL READING SPACE
          </span>

          <h1>
            A little space
            <br />
            for <em>big ideas.</em>
          </h1>

          <p>
            Discover stories, explore new perspectives, and
            find your next favorite read. Your journey begins
            with a single page.
          </p>

          <div className="hero-actions">
            <a href="#discover" className="primary-button">
              Explore the collection <span>↗</span>
            </a>
            <a href="#about" className="text-button">
              Get to know us →
            </a>
          </div>

          <div className="hero-note">
            <span className="note-line"></span>
            A PLACE FOR EVERY CURIOSITY.
          </div>
        </div>

        <div className="hero-art">
          <div className="art-circle"></div>
          <div className="floating-label label-top">
            EST. FOR READERS
          </div>

          <div className="hero-book book-back">
            <span>THE ART OF</span>
            <strong>READING</strong>
            <small>DISCOVER SOMETHING NEW</small>
          </div>

          <div className="hero-book book-front">
            <span>LOON LIBRARY</span>
            <strong>Stories<br />to stay.</strong>
            <small>VOL. 01 — THE READING EDITION</small>
          </div>

          <div className="floating-label label-bottom">
            TURN THE PAGE. FIND YOUR WORLD.
          </div>
        </div>
      </section>

      <section className="intro-strip">
        <span>READ</span>
        <span>✳</span>
        <span>EXPLORE</span>
        <span>✳</span>
        <span>DISCOVER</span>
        <span>✳</span>
        <span>REPEAT</span>
      </section>

      <section className="collection-section" id="discover">
        <div className="section-heading">
          <div>
            <span className="eyebrow">A WORLD OF STORIES</span>
            <h2>Find your next <em>read.</em></h2>
            <p>Good books, new perspectives, endless possibilities.</p>
          </div>

          <span className="book-count">
            {filteredBooks.length.toString().padStart(2, "0")} BOOKS
          </span>
        </div>

        <div className="search-area">
          <div className="search-box">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search by title or author..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <button
            className={activeTab === "Discover" ? "tab active" : "tab"}
            onClick={() => setActiveTab("Discover")}
          >
            Discover
          </button>

          <button
            className={activeTab === "My Library" ? "tab active" : "tab"}
            onClick={() => setActiveTab("My Library")}
          >
            My Library ({saved.length})
          </button>
        </div>

        <div className="category-list" id="collections">
          {categories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category
                  ? "category active-category"
                  : "category"
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="book-grid">
          {filteredBooks.map((book) => (
            <article className="book-card" key={book.id}>
              <div className={`book-cover ${book.color}`}>
                <span className="cover-label">{book.label}</span>
                <div className="cover-title">{book.cover}</div>
                <span className="cover-author">{book.author}</span>
                <span className="cover-decoration">✳</span>
              </div>

              <div className="book-information">
                <div>
                  <span className="book-category">{book.category}</span>
                  <h3>{book.title}</h3>
                  <p>{book.author}</p>
                </div>

                <button
                  className={saved.includes(book.id) ? "save-button saved" : "save-button"}
                  onClick={() => toggleSave(book.id)}
                  aria-label={`Save ${book.title}`}
                  title="Save to My Library"
                >
                  {saved.includes(book.id) ? "♥" : "♡"}
                </button>
              </div>
            </article>
          ))}
        </div>

        {filteredBooks.length === 0 && (
          <div className="empty-state">
            <span>✳</span>
            <h3>No books found.</h3>
            <p>Try another keyword or explore a different category.</p>
          </div>
        )}
      </section>

      <section className="reading-section" id="my-library">
        <div className="reading-copy">
          <span className="eyebrow">YOUR PERSONAL SPACE</span>
          <h2>Every reader has a <em>story.</em></h2>
          <p>
            Keep your favorite books close. Save interesting reads
            and create your own little corner of literature.
          </p>
          <a href="#discover" className="light-button">
            Explore your library →
          </a>
        </div>

        <div className="reading-card">
          <span className="reading-card-label">YOUR READING SPACE</span>
          <div className="reading-stat">
            <strong>{saved.length.toString().padStart(2, "0")}</strong>
            <span>Saved books</span>
          </div>
          <div className="reading-divider"></div>
          <p>
            A personal collection of stories waiting to be explored.
          </p>
          <span className="reading-star">✳</span>
        </div>
      </section>

      <section className="reading-room" id="reading-room">
        <div>
          <span className="eyebrow">BEYOND THE PAGES</span>
          <h2>Words worth <em>sharing.</em></h2>
          <p>
            A little corner for literary discoveries, book reviews,
            and thoughts inspired by reading.
          </p>
        </div>

        <div className="article-card">
          <span>THE READING ROOM · 01</span>
          <h3>Why do we keep coming back to books?</h3>
          <p>
            A reflection on stories, imagination, and the
            little things we discover between the pages.
          </p>
          <a href="#about">Discover more ↗</a>
        </div>
      </section>

      <footer className="footer" id="about">
        <div className="footer-main">
          <a href="#" className="brand footer-brand">
            <span className="brand-icon">l.</span>
            <span>loon<span className="brand-light">library</span></span>
          </a>
          <p>
            A little space for big ideas.
            <br />
            A place for every curiosity.
          </p>
        </div>

        <div className="footer-bottom">
          <span>© 2026 LOON LIBRARY</span>
          <span>MADE FOR THE LOVE OF READING.</span>
          <a href="#top">BACK TO TOP ↑</a>
        </div>
      </footer>
    </main>
  );
}