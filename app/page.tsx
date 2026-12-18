"use client";

import { useEffect, useState } from "react";

type Book = {
  id: number;
  title: string;
  author: string;
  category: string;
  year: number;
  pages: number;
  color: string;
  cover: string;
  synopsis: string;
};

const books: Book[] = [
  {
    id: 1,
    title: "The Little Prince",
    author: "Antoine de Saint-Exupéry",
    category: "Fiction",
    year: 1943,
    pages: 96,
    color: "peach",
    cover: "THE LITTLE PRINCE",
    synopsis: "Kisah seorang pangeran kecil yang melakukan perjalanan ke berbagai planet dan bertemu dengan beragam karakter. Melalui perjalanannya, pembaca diajak memahami persahabatan, cinta, kehilangan, dan makna kehidupan."
  },
  {
    id: 2,
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self Growth",
    year: 2018,
    pages: 320,
    color: "green",
    cover: "ATOMIC HABITS",
    synopsis: "Buku tentang bagaimana perubahan kecil yang dilakukan secara konsisten dapat membentuk kebiasaan dan memberikan dampak besar dalam kehidupan."
  },
  {
    id: 3,
    title: "The Midnight Library",
    author: "Matt Haig",
    category: "Fiction",
    year: 2020,
    pages: 304,
    color: "blue",
    cover: "THE MIDNIGHT LIBRARY",
    synopsis: "Sebuah perpustakaan misterius yang berisi berbagai kemungkinan kehidupan. Setiap buku menawarkan gambaran tentang pilihan berbeda yang dapat diambil seseorang."
  },
  {
    id: 4,
    title: "Ikigai",
    author: "Héctor García",
    category: "Lifestyle",
    year: 2016,
    pages: 208,
    color: "yellow",
    cover: "IKIGAI",
    synopsis: "Eksplorasi mengenai konsep ikigai dari Jepang, yaitu alasan seseorang untuk bangun setiap pagi dan menemukan makna dalam kehidupan sehari-hari."
  },
  {
    id: 5,
    title: "Sapiens",
    author: "Yuval Noah Harari",
    category: "Knowledge",
    year: 2011,
    pages: 464,
    color: "brown",
    cover: "SAPIENS",
    synopsis: "Membahas perjalanan panjang sejarah manusia, mulai dari kemunculan Homo sapiens hingga perkembangan masyarakat modern."
  },
  {
    id: 6,
    title: "Before the Coffee Gets Cold",
    author: "Toshikazu Kawaguchi",
    category: "Fiction",
    year: 2015,
    pages: 272,
    color: "pink",
    cover: "BEFORE THE COFFEE GETS COLD",
    synopsis: "Di sebuah kafe kecil di Tokyo, pengunjung memiliki kesempatan untuk melakukan perjalanan ke masa lalu dengan sejumlah aturan khusus."
  },
  {
    id: 7,
    title: "Educated",
    author: "Tara Westover",
    category: "Biography",
    year: 2018,
    pages: 352,
    color: "blue",
    cover: "EDUCATED",
    synopsis: "Memoar tentang perjalanan seorang perempuan dalam memperoleh pendidikan dan menemukan identitas dirinya."
  },
  {
    id: 8,
    title: "The Psychology of Money",
    author: "Morgan Housel",
    category: "Knowledge",
    year: 2020,
    pages: 256,
    color: "green",
    cover: "THE PSYCHOLOGY OF MONEY",
    synopsis: "Membahas hubungan antara perilaku manusia, emosi, dan cara seseorang mengambil keputusan keuangan."
  },
  {
    id: 9,
    title: "Pulang",
    author: "Tere Liye",
    category: "Fiction",
    year: 2015,
    pages: 400,
    color: "brown",
    cover: "PULANG",
    synopsis: "Novel yang mengikuti perjalanan seorang tokoh dalam menghadapi masa lalu, keluarga, persahabatan, dan pencarian jati diri."
  },
  {
    id: 10,
    title: "Laut Bercerita",
    author: "Leila S. Chudori",
    category: "Fiction",
    year: 2017,
    pages: 379,
    color: "blue",
    cover: "LAUT BERCERITA",
    synopsis: "Novel yang mengangkat kisah persahabatan, keluarga, kehilangan, dan ingatan melalui latar sejarah Indonesia."
  },
  {
    id: 11,
    title: "Filosofi Teras",
    author: "Henry Manampiring",
    category: "Self Growth",
    year: 2018,
    pages: 320,
    color: "yellow",
    cover: "FILOSOFI TERAS",
    synopsis: "Pengantar filsafat Stoisisme dan penerapannya untuk memahami emosi serta menghadapi berbagai situasi kehidupan."
  },
  {
    id: 12,
    title: "A Man Called Ove",
    author: "Fredrik Backman",
    category: "Fiction",
    year: 2012,
    pages: 337,
    color: "peach",
    cover: "A MAN CALLED OVE",
    synopsis: "Kisah seorang pria yang kehidupannya berubah setelah bertemu dengan para tetangga baru yang tidak terduga."
  }
];

type Review = {
  bookId: number;
  rating: number;
  text: string;
  date: string;
};

type Activity = {
  bookId: number;
  date: string;
  action: string;
};

const categories = [
  "All Books", "Fiction", "Self Growth", "Lifestyle",
  "Knowledge", "Biography"
];

const STORAGE_KEY = "loon-library-data-v2";

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const [page, setPage] = useState("Discover");
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [category, setCategory] = useState("All Books");
  const [search, setSearch] = useState("");

  const [library, setLibrary] = useState<number[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [readingList, setReadingList] = useState<number[]>([]);
  const [completed, setCompleted] = useState<number[]>([]);
  const [reading, setReading] = useState<number | null>(null);
  const [progress, setProgress] = useState<Record<number, number>>({});
  const [history, setHistory] = useState<Activity[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [goal, setGoal] = useState(12);
  const [reviewText, setReviewText] = useState("");
  const [rating, setRating] = useState(5);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const data = JSON.parse(saved);
        setLibrary(data.library ?? []);
        setFavorites(data.favorites ?? []);
        setReadingList(data.readingList ?? []);
        setCompleted(data.completed ?? []);
        setReading(data.reading ?? null);
        setProgress(data.progress ?? {});
        setHistory(data.history ?? []);
        setReviews(data.reviews ?? []);
        setGoal(data.goal ?? 12);
      }
    } catch {
      console.error("Could not load reading data.");
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        library, favorites, readingList, completed,
        reading, progress, history, reviews, goal
      })
    );
  }, [
    loaded, library, favorites, readingList, completed,
    reading, progress, history, reviews, goal
  ]);

  const filteredBooks = books.filter((book) => {
    const matchesCategory =
      category === "All Books" || book.category === category;

    const matchesSearch =
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase());

    let matchesPage = true;

    if (page === "My Library") matchesPage = library.includes(book.id);
    if (page === "Favorites") matchesPage = favorites.includes(book.id);
    if (page === "Reading List") matchesPage = readingList.includes(book.id);
    if (page === "Completed") matchesPage = completed.includes(book.id);
    if (page === "Currently Reading") matchesPage = reading === book.id;

    return matchesCategory && matchesSearch && matchesPage;
  });

  const currentBook = books.find((book) => book.id === reading);
  const completedPercent = Math.min(
    100,
    Math.round((completed.length / Math.max(goal, 1)) * 100)
  );

  function record(bookId: number, action: string) {
    setHistory((old) => [
      { bookId, action, date: new Date().toLocaleDateString("id-ID") },
      ...old
    ]);
  }

  function toggleItem(
    id: number,
    list: number[],
    setter: (value: number[]) => void
  ) {
    setter(
      list.includes(id)
        ? list.filter((item) => item !== id)
        : [...list, id]
    );
  }

  function addToLibrary(id: number) {
    if (!library.includes(id)) {
      setLibrary((old) => [...old, id]);
      record(id, "Ditambahkan ke My Library");
    }
  }

  function startReading(id: number) {
    addToLibrary(id);
    setReading(id);
    setProgress((old) => ({ ...old, [id]: old[id] ?? 0 }));
    setReadingList((old) => old.filter((item) => item !== id));
    record(id, "Mulai membaca");
    setSelectedBook(null);
    setPage("Currently Reading");
  }

  function finishReading(id: number) {
    setCompleted((old) =>
      old.includes(id) ? old : [...old, id]
    );
    setProgress((old) => ({ ...old, [id]: 100 }));
    setReading(null);
    record(id, "Menyelesaikan buku");
  }

  function saveReview(id: number) {
    if (!reviewText.trim()) return;

    setReviews((old) => [
      {
        bookId: id,
        rating,
        text: reviewText,
        date: new Date().toLocaleDateString("id-ID")
      },
      ...old.filter((item) => item.bookId !== id)
    ]);

    record(id, "Menulis resensi buku");
    setReviewText("");
    setRating(5);
    setSelectedBook(null);
    setPage("Reviews");
  }

  function openPage(name: string) {
    setPage(name);
    setSelectedBook(null);
    setSearch("");
    setCategory("All Books");
  }

  function getBook(id: number) {
    return books.find((book) => book.id === id);
  }

  function BookCard({ book }: { book: Book }) {
    return (
      <article className="book-card">
        <button
          className="book-cover-button"
          onClick={() => setSelectedBook(book)}
          aria-label={`Lihat detail ${book.title}`}
        >
          <div className={`book-cover cover-${book.color}`}>
            <span className="cover-label">{book.category}</span>
            <div className="cover-title">{book.cover}</div>
            <span className="cover-author">{book.author}</span>
            <span className="cover-decoration">✳</span>
          </div>
        </button>

        <div className="book-information">
          <button
            className="book-title-button"
            onClick={() => setSelectedBook(book)}
          >
            <span className="book-category">{book.category}</span>
            <h3>{book.title}</h3>
            <p>{book.author}</p>
          </button>

          <button
            className={favorites.includes(book.id) ? "save-button saved" : "save-button"}
            onClick={() => toggleItem(book.id, favorites, setFavorites)}
            title="Add to Favorites"
          >
            {favorites.includes(book.id) ? "♥" : "♡"}
          </button>
        </div>
      </article>
    );
  }

  return (
    <main className="loon-app">
      <nav className="navbar">
        <button className="brand" onClick={() => openPage("Discover")}>
          <span className="brand-icon">l.</span>
          <span>loon<span className="brand-light">library</span></span>
        </button>

        <div className="nav-links">
          <button onClick={() => openPage("Discover")}>Discover</button>
          <button onClick={() => openPage("My Library")}>My Library</button>
          <button onClick={() => openPage("Reading Tracker")}>Reading Tracker</button>
          <button onClick={() => openPage("Reviews")}>Reviews</button>
        </div>

        <button className="nav-button" onClick={() => openPage("My Library")}>
          My Library ↗
        </button>
      </nav>

      <div className="app-layout">
        <aside className="sidebar">
          <span className="sidebar-label">MENU</span>

          {[
            ["Discover", "⌕"],
            ["My Library", "▤"],
            ["Favorites", "♡"],
            ["Reading List", "☷"],
            ["Currently Reading", "◷"],
            ["Completed", "✓"],
            ["Reading Tracker", "▥"],
            ["Reading History", "↺"],
            ["Reviews", "✎"]
          ].map(([name, icon]) => (
            <button
              key={name}
              className={page === name ? "sidebar-link selected" : "sidebar-link"}
              onClick={() => openPage(name)}
            >
              <span>{icon}</span>
              {name}
              {name === "Favorites" && favorites.length > 0 && (
                <small>{favorites.length}</small>
              )}
              {name === "My Library" && library.length > 0 && (
                <small>{library.length}</small>
              )}
            </button>
          ))}

          <div className="sidebar-bottom">
            <span className="sidebar-label">YOUR READING GOAL</span>
            <strong>{completed.length} / {goal}</strong>
            <div className="goal-mini">
              <div style={{ width: `${completedPercent}%` }} />
            </div>
            <p>Books completed this year</p>
          </div>
        </aside>

        <div className="main-content">
          {page === "Discover" && (
            <>
              <section className="hero">
                <div className="hero-content">
                  <span className="eyebrow">YOUR DIGITAL READING SPACE</span>
                  <h1>A little space<br />for <em>big ideas.</em></h1>
                  <p>
                    Discover stories, explore new perspectives,
                    and find your next favorite read.
                  </p>
                  <button
                    className="primary-button"
                    onClick={() =>
                      document.getElementById("book-collection")
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                  >
                    Explore collection ↗
                  </button>
                </div>
                <div className="hero-art">
                  <div className="art-circle" />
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
                </div>
              </section>

              <section className="collection-section" id="book-collection">
                <div className="section-heading">
                  <div>
                    <span className="eyebrow">A WORLD OF STORIES</span>
                    <h2>Find your next <em>read.</em></h2>
                    <p>Explore our collection and discover new stories.</p>
                  </div>
                  <span className="book-count">{books.length} BOOKS</span>
                </div>

                <BookFilters
                  search={search}
                  setSearch={setSearch}
                  category={category}
                  setCategory={setCategory}
                />

                <div className="book-grid">
                  {filteredBooks.map((book) => (
                    <BookCard key={book.id} book={book} />
                  ))}
                </div>
              </section>
            </>
          )}

          {page !== "Discover" && page !== "Reading Tracker" &&
            page !== "Reading History" && page !== "Reviews" && (
            <section className="collection-section internal-page">
              <span className="eyebrow">YOUR PERSONAL READING SPACE</span>
              <h2>{page === "My Library" ? "My little library." : page}</h2>
              <p className="internal-description">
                {page === "My Library" && "All the books you've collected in one place."}
                {page === "Favorites" && "The stories that have your heart."}
                {page === "Reading List" && "Books waiting for their turn to be read."}
                {page === "Currently Reading" && "Pick up where you left off."}
                {page === "Completed" && "Every finished book is another journey completed."}
              </p>

              <BookFilters
                search={search}
                setSearch={setSearch}
                category={category}
                setCategory={setCategory}
              />

              {filteredBooks.length ? (
                <div className="book-grid">
                  {filteredBooks.map((book) => (
                    <BookCard key={book.id} book={book} />
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <span>✳</span>
                  <h3>Nothing here just yet.</h3>
                  <p>Explore the collection and add your first book.</p>
                  <button className="primary-button" onClick={() => openPage("Discover")}>
                    Discover books →
                  </button>
                </div>
              )}
            </section>
          )}

          {page === "Reading Tracker" && (
            <section className="collection-section internal-page">
              <span className="eyebrow">YOUR READING JOURNEY</span>
              <h2>Reading <em>tracker.</em></h2>
              <p className="internal-description">
                Keep track of your progress, goals, and reading achievements.
              </p>

              <div className="tracker-stats">
                <div><strong>{library.length}</strong><span>Books collected</span></div>
                <div><strong>{completed.length}</strong><span>Books completed</span></div>
                <div><strong>{reading ? 1 : 0}</strong><span>Currently reading</span></div>
                <div><strong>{readingList.length}</strong><span>Want to read</span></div>
              </div>

              <div className="goal-panel">
                <span className="eyebrow">ANNUAL READING GOAL</span>
                <h3>{completed.length} of {goal} books completed</h3>
                <div className="goal-bar">
                  <div style={{ width: `${completedPercent}%` }} />
                </div>
                <p>{completedPercent}% of your reading goal achieved.</p>
                <label className="goal-input-label">
                  Set your book target
                  <input
                    type="number"
                    min="1"
                    max="500"
                    value={goal}
                    onChange={(e) => setGoal(Math.max(1, Number(e.target.value) || 1))}
                  />
                </label>
              </div>

              {currentBook && (
                <div className="progress-panel">
                  <span className="eyebrow">CURRENTLY READING</span>
                  <h3>{currentBook.title}</h3>
                  <p>{currentBook.author} · {currentBook.pages} pages</p>
                  <label>Reading progress: {progress[currentBook.id] ?? 0}%</label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={progress[currentBook.id] ?? 0}
                    onChange={(e) =>
                      setProgress((old) => ({
                        ...old,
                        [currentBook.id]: Number(e.target.value)
                      }))
                    }
                  />
                  <button
                    className="primary-button"
                    onClick={() => finishReading(currentBook.id)}
                  >
                    Mark as completed ✓
                  </button>
                </div>
              )}

              {!currentBook && (
                <div className="empty-state">
                  <h3>No book in progress.</h3>
                  <button className="primary-button" onClick={() => openPage("Discover")}>
                    Find a book →
                  </button>
                </div>
              )}
            </section>
          )}

          {page === "Reading History" && (
            <section className="collection-section internal-page">
              <span className="eyebrow">YOUR READING JOURNAL</span>
              <h2>Reading <em>history.</em></h2>
              <p className="internal-description">A record of your reading activities.</p>
              <div className="history-list">
                {history.length ? history.map((item, index) => {
                  const book = getBook(item.bookId);
                  if (!book) return null;
                  return (
                    <div className="history-item" key={index}>
                      <div>
                        <strong>{book.title}</strong>
                        <p>{item.action}</p>
                      </div>
                      <span>{item.date}</span>
                      <button onClick={() => setSelectedBook(book)}>View ↗</button>
                    </div>
                  );
                }) : (
                  <div className="empty-state">
                    <h3>Your story starts here.</h3>
                    <p>Your reading activities will appear here.</p>
                  </div>
                )}
              </div>
            </section>
          )}

          {page === "Reviews" && (
            <section className="collection-section internal-page">
              <span className="eyebrow">YOUR THOUGHTS & REFLECTIONS</span>
              <h2>Book <em>reviews.</em></h2>
              <p className="internal-description">All the reviews you've written.</p>
              {reviews.length ? reviews.map((review) => {
                const book = getBook(review.bookId);
                if (!book) return null;
                return (
                  <article className="review-item" key={review.bookId}>
                    <span>{book.category} · {review.date}</span>
                    <h3>{book.title}</h3>
                    <p className="review-stars">{"★".repeat(review.rating)}{"☆".repeat(5-review.rating)}</p>
                    <p>{review.text}</p>
                    <button onClick={() => setSelectedBook(book)}>View book ↗</button>
                  </article>
                );
              }) : (
                <div className="empty-state">
                  <h3>No reviews yet.</h3>
                  <p>Open a book and write your first review.</p>
                  <button className="primary-button" onClick={() => openPage("Discover")}>
                    Discover books →
                  </button>
                </div>
              )}
            </section>
          )}
        </div>
      </div>

      <footer className="footer">
        <div className="footer-main">
          <div className="brand">
            <span className="brand-icon">l.</span>
            <span>loon<span className="brand-light">library</span></span>
          </div>
          <p>A little space for big ideas.<br />A place for every curiosity.</p>
        </div>
        <div className="footer-bottom">
          <span>© 2026 LOON LIBRARY</span>
          <span>MADE FOR THE LOVE OF READING.</span>
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            BACK TO TOP ↑
          </button>
        </div>
      </footer>

      {selectedBook && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedBook(null)}
        >
          <div className="book-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedBook(null)}>
              ×
            </button>

            <div className={`modal-cover cover-${selectedBook.color}`}>
              <span>{selectedBook.category}</span>
              <strong>{selectedBook.cover}</strong>
              <small>{selectedBook.author}</small>
            </div>

            <div className="modal-content">
              <span className="eyebrow">BOOK DETAILS</span>
              <h2>{selectedBook.title}</h2>
              <p className="modal-author">By {selectedBook.author}</p>

              <div className="book-metadata">
                <span>{selectedBook.year} <small>YEAR</small></span>
                <span>{selectedBook.pages} <small>PAGES</small></span>
                <span>{selectedBook.category} <small>GENRE</small></span>
              </div>

              <h3>Synopsis</h3>
              <p className="synopsis">{selectedBook.synopsis}</p>

              <div className="modal-actions">
                <button className="primary-button" onClick={() => addToLibrary(selectedBook.id)}>
                  {library.includes(selectedBook.id) ? "✓ In My Library" : "+ Add to Library"}
                </button>
                <button
                  className="secondary-button"
                  onClick={() => toggleItem(selectedBook.id, readingList, setReadingList)}
                >
                  {readingList.includes(selectedBook.id) ? "✓ In Reading List" : "+ Reading List"}
                </button>
                <button
                  className="secondary-button"
                  onClick={() => toggleItem(selectedBook.id, favorites, setFavorites)}
                >
                  {favorites.includes(selectedBook.id) ? "♥ Favorited" : "♡ Favorite"}
                </button>
                <button className="secondary-button" onClick={() => startReading(selectedBook.id)}>
                  Start Reading →
                </button>
              </div>

              <div className="review-form">
                <h3>Write a book review</h3>
                <p>Share your thoughts after reading this book.</p>
                <div className="rating-select">
                  {[1, 2, 3, 4, 5].map((number) => (
                    <button
                      key={number}
                      onClick={() => setRating(number)}
                      className={number <= rating ? "star-active" : ""}
                    >
                      ★
                    </button>
                  ))}
                </div>
                <textarea
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="What did you think about this book?"
                  rows={4}
                />
                <button
                  className="primary-button"
                  disabled={!reviewText.trim()}
                  onClick={() => saveReview(selectedBook.id)}
                >
                  Save Review →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function BookFilters({
  search,
  setSearch,
  category,
  setCategory
}: {
  search: string;
  setSearch: (value: string) => void;
  category: string;
  setCategory: (value: string) => void;
}) {
  return (
    <>
      <div className="search-area">
        <div className="search-box">
          <span>⌕</span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title or author..."
          />
        </div>
      </div>
      <div className="category-list">
        {categories.map((item) => (
          <button
            key={item}
            className={category === item ? "category active-category" : "category"}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>
    </>
  );
}
