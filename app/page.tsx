
"use client";

import { useEffect, useMemo, useState } from "react";

type Book = {
  id: number;
  title: string;
  author: string;
  category: string;
  year: number;
  pages: number;
  synopsis: string;
  cover: string;
};

type Review = {
  rating: number;
  text: string;
  date: string;
};

type JournalEntry = {
  text: string;
  date: string;
};

type AppData = {
  library: number[];
  favorites: number[];
  readingList: number[];
  completed: number[];
  progress: Record<number, number>;
  reviews: Record<number, Review>;
  resensi: Record<number, string>;
  journal: Record<number, JournalEntry[]>;
  history: { bookId: number; date: string; action: string }[];
};

const books: Book[] = [
  {
    id: 1,
    title: "The Little Prince",
    author: "Antoine de Saint-Exupéry",
    category: "Fiction",
    year: 1943,
    pages: 96,
    synopsis:
      "The Little Prince menceritakan perjalanan seorang pangeran kecil yang meninggalkan planetnya dan menjelajahi berbagai planet. Dalam perjalanannya, ia bertemu banyak tokoh yang mengajarkannya tentang persahabatan, cinta, kesepian, dan cara memandang kehidupan.",
    cover: "linear-gradient(145deg, #dce8d3, #a8c49d)",
  },
  {
    id: 2,
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self Development",
    year: 2018,
    pages: 320,
    synopsis:
      "Atomic Habits membahas bagaimana perubahan kecil yang dilakukan secara konsisten dapat menghasilkan perubahan besar. Buku ini menjelaskan cara membangun kebiasaan baik, mengurangi kebiasaan buruk, dan menciptakan sistem yang mendukung perkembangan diri.",
    cover: "linear-gradient(145deg, #e8d8bd, #c4a77e)",
  },
  {
    id: 3,
    title: "The Midnight Library",
    author: "Matt Haig",
    category: "Fiction",
    year: 2020,
    pages: 304,
    synopsis:
      "Di antara kehidupan dan kematian, terdapat sebuah perpustakaan yang menyimpan banyak kemungkinan hidup. Setiap buku menawarkan kesempatan untuk melihat bagaimana kehidupan seseorang akan berjalan jika ia mengambil pilihan yang berbeda.",
    cover: "linear-gradient(145deg, #b8c7d8, #778da8)",
  },
  {
    id: 4,
    title: "Ikigai",
    author: "Héctor García & Francesc Miralles",
    category: "Self Development",
    year: 2016,
    pages: 208,
    synopsis:
      "Ikigai memperkenalkan konsep Jepang tentang alasan seseorang untuk menjalani kehidupan. Buku ini mengajak pembaca memahami keseimbangan, tujuan hidup, kebiasaan sehari-hari, dan hal-hal sederhana yang memberi makna.",
    cover: "linear-gradient(145deg, #e8c9b7, #c28e78)",
  },
  {
    id: 5,
    title: "Sapiens",
    author: "Yuval Noah Harari",
    category: "History",
    year: 2011,
    pages: 498,
    synopsis:
      "Sapiens mengajak pembaca menelusuri perjalanan panjang manusia, mulai dari masa awal kemunculan Homo sapiens hingga perkembangan masyarakat modern. Buku ini membahas sejarah, budaya, kepercayaan, dan perubahan peradaban.",
    cover: "linear-gradient(145deg, #d8c7a6, #ad9366)",
  },
  {
    id: 6,
    title: "Before the Coffee Gets Cold",
    author: "Toshikazu Kawaguchi",
    category: "Fiction",
    year: 2015,
    pages: 213,
    synopsis:
      "Di sebuah kafe kecil di Tokyo, pengunjung memiliki kesempatan untuk kembali ke masa lalu dengan sejumlah aturan khusus. Melalui kisah beberapa pengunjung, buku ini membahas hubungan manusia, penyesalan, dan arti menghargai waktu.",
    cover: "linear-gradient(145deg, #d8c4ad, #aa8b70)",
  },
  {
    id: 7,
    title: "Educated",
    author: "Tara Westover",
    category: "Memoir",
    year: 2018,
    pages: 352,
    synopsis:
      "Educated merupakan memoar tentang perjalanan Tara Westover memperoleh pendidikan formal setelah tumbuh dalam keluarga yang terisolasi dari masyarakat. Kisahnya menggambarkan pencarian pengetahuan, identitas, dan keberanian menentukan jalan hidup.",
    cover: "linear-gradient(145deg, #d9d9bd, #a4a785)",
  },
  {
    id: 8,
    title: "The Psychology of Money",
    author: "Morgan Housel",
    category: "Finance",
    year: 2020,
    pages: 256,
    synopsis:
      "Buku ini menjelaskan bahwa keputusan keuangan tidak hanya dipengaruhi oleh angka, tetapi juga oleh perilaku dan cara seseorang memandang uang. Melalui berbagai cerita, pembaca diajak memahami risiko, kesabaran, dan pengelolaan keuangan.",
    cover: "linear-gradient(145deg, #c4d4c9, #819b8b)",
  },
  {
    id: 9,
    title: "Pulang",
    author: "Tere Liye",
    category: "Fiction",
    year: 2015,
    pages: 400,
    synopsis:
      "Pulang mengikuti perjalanan hidup Bujang, seorang anak dari pedalaman Sumatra yang tumbuh dalam lingkungan keluarga dan dunia yang penuh tantangan. Ceritanya mengangkat keluarga, persahabatan, perjuangan, dan makna pulang.",
    cover: "linear-gradient(145deg, #c7c4b4, #8c8978)",
  },
  {
    id: 10,
    title: "Laut Bercerita",
    author: "Leila S. Chudori",
    category: "Fiction",
    year: 2017,
    pages: 379,
    synopsis:
      "Laut Bercerita menghadirkan kisah tentang persahabatan, keluarga, dan perjuangan sekelompok aktivis mahasiswa pada masa Orde Baru. Novel ini memperlihatkan dampak peristiwa sejarah terhadap kehidupan orang-orang yang mengalaminya.",
    cover: "linear-gradient(145deg, #a9c5c5, #668c91)",
  },
  {
    id: 11,
    title: "Filosofi Teras",
    author: "Henry Manampiring",
    category: "Philosophy",
    year: 2018,
    pages: 320,
    synopsis:
      "Filosofi Teras memperkenalkan filsafat Stoisisme dengan bahasa yang mudah dipahami. Buku ini mengajak pembaca membedakan hal-hal yang dapat dan tidak dapat dikendalikan, serta membangun cara berpikir yang lebih tenang.",
    cover: "linear-gradient(145deg, #d4d2b8, #a2a080)",
  },
  {
    id: 12,
    title: "A Man Called Ove",
    author: "Fredrik Backman",
    category: "Fiction",
    year: 2012,
    pages: 337,
    synopsis:
      "A Man Called Ove berkisah tentang seorang pria yang dikenal kaku dan sulit didekati. Kehadiran para tetangga baru perlahan mengubah rutinitasnya dan memperlihatkan sisi lain dari hubungan antarmanusia.",
    cover: "linear-gradient(145deg, #d7c6b8, #aa8d7c)",
  },
];

const initialData: AppData = {
  library: [],
  favorites: [],
  readingList: [],
  completed: [],
  progress: {},
  reviews: {},
  resensi: {},
  journal: {},
  history: [],
};

const STORAGE_KEY = "loon-library-data-v3";

function today() {
  return new Date().toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function Home() {
  const [data, setData] = useState<AppData>(initialData);
  const [loaded, setLoaded] = useState(false);
  const [page, setPage] = useState("Home");
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [progressInput, setProgressInput] = useState("");
  const [reviewRating, setReviewRating] = useState("5");
  const [reviewText, setReviewText] = useState("");
  const [resensiText, setResensiText] = useState("");
  const [journalText, setJournalText] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        setData({ ...initialData, ...parsed });
      }
    } catch {
      console.warn("Data Loon Library tidak dapat dibaca.");
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }
  }, [data, loaded]);

  const categories = ["All", ...Array.from(new Set(books.map((b) => b.category)))];

  const visibleBooks = useMemo(() => {
    let result = books;

    if (category !== "All") {
      result = result.filter((book) => book.category === category);
    }

    if (search.trim()) {
      const keyword = search.toLowerCase();
      result = result.filter(
        (book) =>
          book.title.toLowerCase().includes(keyword) ||
          book.author.toLowerCase().includes(keyword)
      );
    }

    if (page === "Favorites") {
      result = result.filter((book) => data.favorites.includes(book.id));
    } else if (page === "My Library") {
      result = result.filter((book) => data.library.includes(book.id));
    } else if (page === "Reading List") {
      result = result.filter((book) => data.readingList.includes(book.id));
    } else if (page === "Completed") {
      result = result.filter((book) => data.completed.includes(book.id));
    }

    return result;
  }, [category, search, page, data]);

  function updateData(updates: Partial<AppData>) {
    setData((current) => ({ ...current, ...updates }));
  }

  function addHistory(bookId: number, action: string) {
    setData((current) => ({
      ...current,
      history: [
        { bookId, date: today(), action },
        ...current.history,
      ].slice(0, 100),
    }));
  }

  function toggleNumber(key: "library" | "favorites" | "readingList", id: number) {
    setData((current) => {
      const list = current[key];
      const exists = list.includes(id);
      return {
        ...current,
        [key]: exists ? list.filter((item) => item !== id) : [...list, id],
      };
    });
  }

  function openBook(book: Book) {
    setSelectedBook(book);
    setProgressInput(String(data.progress[book.id] ?? 0));
    setReviewRating(String(data.reviews[book.id]?.rating ?? 5));
    setReviewText(data.reviews[book.id]?.text ?? "");
    setResensiText(data.resensi[book.id] ?? "");
    setJournalText("");
  }

  function startReading(book: Book) {
    setData((current) => ({
      ...current,
      library: current.library.includes(book.id)
        ? current.library
        : [...current.library, book.id],
      readingList: current.readingList.filter((id) => id !== book.id),
      completed: current.completed.filter((id) => id !== book.id),
      progress: { ...current.progress, [book.id]: current.progress[book.id] ?? 0 },
    }));
    addHistory(book.id, "Mulai membaca");
  }

  function saveProgress(book: Book) {
    const value = Math.max(0, Math.min(book.pages, Number(progressInput) || 0));
    setData((current) => ({
      ...current,
      library: current.library.includes(book.id)
        ? current.library
        : [...current.library, book.id],
      progress: { ...current.progress, [book.id]: value },
    }));
    addHistory(book.id, `Memperbarui progres menjadi halaman ${value}`);
  }

  function finishBook(book: Book) {
    setData((current) => ({
      ...current,
      library: current.library.includes(book.id)
        ? current.library
        : [...current.library, book.id],
      completed: current.completed.includes(book.id)
        ? current.completed
        : [...current.completed, book.id],
      readingList: current.readingList.filter((id) => id !== book.id),
      progress: { ...current.progress, [book.id]: book.pages },
    }));
    addHistory(book.id, "Menyelesaikan buku");
  }

  function saveReview(book: Book) {
    setData((current) => ({
      ...current,
      reviews: {
        ...current.reviews,
        [book.id]: {
          rating: Number(reviewRating),
          text: reviewText.trim(),
          date: today(),
        },
      },
    }));
  }

  function saveResensi(book: Book) {
    setData((current) => ({
      ...current,
      resensi: { ...current.resensi, [book.id]: resensiText.trim() },
    }));
  }

  function saveJournal(book: Book) {
    if (!journalText.trim()) return;
    setData((current) => ({
      ...current,
      journal: {
        ...current.journal,
        [book.id]: [
          { text: journalText.trim(), date: today() },
          ...(current.journal[book.id] ?? []),
        ],
      },
    }));
    setJournalText("");
  }

  const activeBooks = books.filter(
    (book) =>
      data.library.includes(book.id) &&
      !data.completed.includes(book.id) &&
      (data.progress[book.id] ?? 0) > 0
  );

  const totalPagesRead = Object.values(data.progress).reduce(
    (total, value) => total + value,
    0
  );

  const navItems = [
    { name: "Home", icon: "⌂" },
    { name: "My Library", icon: "▤" },
    { name: "Favorites", icon: "♡" },
    { name: "Reading List", icon: "▧" },
    { name: "Reading Tracker", icon: "◷" },
    { name: "Reading History", icon: "↺" },
    { name: "Reviews", icon: "✎" },
    { name: "Resensi", icon: "▤" },
    { name: "Reading Journal", icon: "▧" },
    { name: "Completed", icon: "✓" },
  ];

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">l.</div>
          <div>
            <h1>loon library</h1>
            <p>a little space to grow</p>
          </div>
        </div>

        <div className="side-label">MENU</div>
        <nav className="side-nav">
          {navItems.map((item) => (
            <button
              key={item.name}
              className={`nav-item ${page === item.name ? "active" : ""}`}
              onClick={() => {
                setPage(item.name);
                setCategory("All");
                setSearch("");
              }}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="sidebar-note">
          <span>✿</span>
          <p>Every page you read is a little step in your journey.</p>
        </div>
        <div className="sidebar-bottom">LOON LIBRARY · 2026</div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div className="breadcrumb">Your space / <strong>{page}</strong></div>
          <div className="topbar-note">A good day to read something new. ✿</div>
        </header>

        {page === "Home" && (
          <>
            <section className="hero">
              <div className="hero-copy">
                <span className="eyebrow">WELCOME TO YOUR READING SPACE</span>
                <h2>Stories to read.<br /><em>Memories to keep.</em></h2>
                <p>
                  Temukan cerita baru, simpan buku favorit, dan nikmati setiap
                  langkah dalam perjalanan membacamu.
                </p>
                <button className="primary-button" onClick={() => document.getElementById("collection")?.scrollIntoView({ behavior: "smooth" })}>
                  Explore collection <span>↗</span>
                </button>
              </div>
              <div className="hero-art">
                <div className="sun-shape" />
                <div className="hero-book book-one">a little<br />book of<br />wonder</div>
                <div className="hero-book book-two">the art of<br />slow living</div>
                <div className="hero-flower">✿</div>
                <div className="hero-caption">take your time,<br />turn a page.</div>
              </div>
            </section>

            <section className="stats-grid">
              <Stat label="My Library" value={data.library.length} detail="books saved" />
              <Stat label="Favorites" value={data.favorites.length} detail="loved stories" />
              <Stat label="Completed" value={data.completed.length} detail="books finished" />
              <Stat label="Pages Read" value={totalPagesRead.toLocaleString("id-ID")} detail="pages recorded" />
            </section>
          </>
        )}

        {page === "Reading Tracker" && (
          <section className="page-heading">
            <span className="eyebrow">YOUR READING JOURNEY</span>
            <h2>Reading <em>Tracker</em></h2>
            <p>Pantau perkembangan membaca dari setiap buku yang sedang kamu baca.</p>
            <div className="tracker-summary">
              <div><strong>{activeBooks.length}</strong><span>Books in progress</span></div>
              <div><strong>{totalPagesRead.toLocaleString("id-ID")}</strong><span>Total pages recorded</span></div>
              <div><strong>{data.completed.length}</strong><span>Books completed</span></div>
            </div>
            {activeBooks.length === 0 ? (
              <EmptyState text="Belum ada progres membaca. Mulai membaca buku dari koleksi Loon Library." />
            ) : (
              <div className="tracker-list">
                {activeBooks.map((book) => {
                  const current = data.progress[book.id] ?? 0;
                  const percent = Math.round((current / book.pages) * 100);
                  return (
                    <article className="tracker-card" key={book.id}>
                      <div className="mini-cover" style={{ background: book.cover }}>
                        <span>{book.title}</span>
                      </div>
                      <div className="tracker-info">
                        <h3>{book.title}</h3>
                        <p>{book.author}</p>
                        <div className="progress-track"><div style={{ width: `${percent}%` }} /></div>
                        <small>{current} of {book.pages} pages · {percent}%</small>
                        <button className="text-button" onClick={() => openBook(book)}>Update progress ↗</button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {page === "Reading History" && (
          <section className="page-heading">
            <span className="eyebrow">LITTLE MILESTONES</span>
            <h2>Reading <em>History</em></h2>
            <p>Catatan perjalanan dan aktivitas membaca yang sudah kamu lakukan.</p>
            {data.history.length === 0 ? (
              <EmptyState text="Aktivitas membaca akan muncul di sini." />
            ) : (
              <div className="history-list">
                {data.history.map((item, index) => {
                  const book = books.find((b) => b.id === item.bookId);
                  return (
                    <div className="history-item" key={`${item.bookId}-${index}`}>
                      <span className="history-dot">✿</span>
                      <div><strong>{item.action}</strong><p>{book?.title ?? "Unknown book"} · {item.date}</p></div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {page === "Reviews" && (
          <section className="page-heading">
            <span className="eyebrow">YOUR THOUGHTS</span>
            <h2>Book <em>Reviews</em></h2>
            <p>Kumpulan penilaian dan pendapatmu setelah membaca buku.</p>
            <div className="written-list">
              {Object.entries(data.reviews).filter(([, review]) => review.text).length === 0 ? (
                <EmptyState text="Belum ada review. Buka buku dan tuliskan pendapatmu." />
              ) : Object.entries(data.reviews).map(([id, review]) => {
                if (!review.text) return null;
                const book = books.find((b) => b.id === Number(id));
                if (!book) return null;
                return (
                  <article className="written-card" key={id}>
                    <span className="eyebrow">{book.category}</span>
                    <h3>{book.title}</h3>
                    <div className="stars">{"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}</div>
                    <p>{review.text}</p>
                    <small>{review.date}</small>
                    <button className="text-button" onClick={() => openBook(book)}>Edit review ↗</button>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {page === "Resensi" && (
          <section className="page-heading">
            <span className="eyebrow">READ, REFLECT, WRITE</span>
            <h2>Book <em>Resensi</em></h2>
            <p>Simpan resensi buku yang sudah kamu baca dan pahami.</p>
            <div className="written-list">
              {Object.entries(data.resensi).filter(([, value]) => value).length === 0 ? (
                <EmptyState text="Belum ada resensi. Pilih buku untuk mulai menulis." />
              ) : Object.entries(data.resensi).map(([id, value]) => {
                const book = books.find((b) => b.id === Number(id));
                if (!book || !value) return null;
                return (
                  <article className="written-card" key={id}>
                    <span className="eyebrow">BOOK RESENSI</span>
                    <h3>{book.title}</h3>
                    <p>{value}</p>
                    <button className="text-button" onClick={() => openBook(book)}>Edit resensi ↗</button>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {page === "Reading Journal" && (
          <section className="page-heading">
            <span className="eyebrow">A PLACE FOR YOUR NOTES</span>
            <h2>Reading <em>Journal</em></h2>
            <p>Catatan kecil, kutipan, dan hal-hal yang ingin kamu ingat dari buku.</p>
            <div className="written-list">
              {Object.entries(data.journal).flatMap(([id, entries]) =>
                entries.map((entry, index) => {
                  const book = books.find((b) => b.id === Number(id));
                  return (
                    <article className="written-card journal-card" key={`${id}-${index}`}>
                      <span className="eyebrow">{book?.title ?? "Reading note"}</span>
                      <p>{entry.text}</p>
                      <small>{entry.date}</small>
                    </article>
                  );
                })
              ).length === 0 ? (
                <EmptyState text="Jurnalmu masih kosong. Mulai tulis catatan dari buku yang sedang dibaca." />
              ) : Object.entries(data.journal).flatMap(([id, entries]) =>
                entries.map((entry, index) => {
                  const book = books.find((b) => b.id === Number(id));
                  return (
                    <article className="written-card journal-card" key={`${id}-${index}`}>
                      <span className="eyebrow">{book?.title ?? "Reading note"}</span>
                      <p>{entry.text}</p>
                      <small>{entry.date}</small>
                    </article>
                  );
                })
              )}
            </div>
          </section>
        )}

        {page !== "Reading Tracker" &&
          page !== "Reading History" &&
          page !== "Reviews" &&
          page !== "Resensi" &&
          page !== "Reading Journal" && (
          <section className="collection-section" id="collection">
            <div className="section-heading">
              <div>
                <span className="eyebrow">{page === "Home" ? "FIND YOUR NEXT READ" : "YOUR PERSONAL COLLECTION"}</span>
                <h2>{page === "Home" ? <>Explore the <em>collection</em></> : <>{page} <em>books</em></>}</h2>
                <p>
                  {page === "Home"
                    ? "A collection of stories, ideas, and little discoveries."
                    : "Buku-buku yang tersimpan dalam ruang bacamu."}
                </p>
              </div>
              <span className="book-count">{visibleBooks.length} BOOKS</span>
            </div>

            <div className="filter-row">
              <div className="search-box">
                <span>⌕</span>
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search a book or author..."
                />
              </div>
              <div className="category-list">
                {categories.map((item) => (
                  <button
                    key={item}
                    className={category === item ? "category active" : "category"}
                    onClick={() => setCategory(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {visibleBooks.length === 0 ? (
              <EmptyState text="Belum ada buku di bagian ini. Coba pilih kategori lain atau cari judul buku." />
            ) : (
              <div className="book-grid">
                {visibleBooks.map((book) => (
                  <article className="book-card" key={book.id}>
                    <div className="book-cover" style={{ background: book.cover }} onClick={() => openBook(book)}>
                      <span className="cover-label">LOON LIBRARY</span>
                      <strong>{book.title}</strong>
                      <small>{book.author}</small>
                      <span className="cover-decoration">✳</span>
                    </div>
                    <div className="book-details">
                      <span className="book-category">{book.category}</span>
                      <button className="book-title" onClick={() => openBook(book)}>{book.title}</button>
                      <p>{book.author}</p>
                      <div className="book-actions">
                        <button className="small-button" onClick={() => openBook(book)}>View book ↗</button>
                        <button
                          className={`favorite-button ${data.favorites.includes(book.id) ? "favorited" : ""}`}
                          aria-label="Toggle favorite"
                          onClick={() => toggleNumber("favorites", book.id)}
                        >
                          {data.favorites.includes(book.id) ? "♥" : "♡"}
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        <footer className="footer">
          <span>loon library ✿</span>
          <p>A little space for stories, ideas, and growth.</p>
          <small>© 2026 Loon Library</small>
        </footer>
      </section>

      {selectedBook && (
        <div className="modal-backdrop" onClick={() => setSelectedBook(null)}>
          <section className="book-modal" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedBook(null)}>×</button>
            <div className="modal-top">
              <div className="modal-cover" style={{ background: selectedBook.cover }}>
                <span>LOON LIBRARY</span>
                <strong>{selectedBook.title}</strong>
                <small>{selectedBook.author}</small>
                <b>✳</b>
              </div>
              <div className="modal-book-info">
                <span className="eyebrow">{selectedBook.category}</span>
                <h2>{selectedBook.title}</h2>
                <p className="modal-author">by {selectedBook.author}</p>
                <div className="book-meta">
                  <span>{selectedBook.year}</span>
                  <span>{selectedBook.pages} pages</span>
                </div>
                <h3>About this book</h3>
                <p className="synopsis">{selectedBook.synopsis}</p>
                <div className="modal-actions">
                  <button className="primary-button" onClick={() => toggleNumber("library", selectedBook.id)}>
                    {data.library.includes(selectedBook.id) ? "✓ In My Library" : "+ Add to Library"}
                  </button>
                  <button className="secondary-button" onClick={() => toggleNumber("readingList", selectedBook.id)}>
                    {data.readingList.includes(selectedBook.id) ? "✓ In Reading List" : "+ Reading List"}
                  </button>
                  <button className="secondary-button" onClick={() => toggleNumber("favorites", selectedBook.id)}>
                    {data.favorites.includes(selectedBook.id) ? "♥ Favorited" : "♡ Favorite"}
                  </button>
                </div>
                <button className="text-button" onClick={() => startReading(selectedBook)}>Start reading ↗</button>
              </div>
            </div>

            <div className="modal-divider" />

            <section className="modal-section">
              <span className="eyebrow">READING PROGRESS</span>
              <h3>Where are you now?</h3>
              <p className="section-hint">Masukkan halaman terakhir yang sudah kamu baca.</p>
              <div className="progress-editor">
                <input
                  type="number"
                  min="0"
                  max={selectedBook.pages}
                  value={progressInput}
                  onChange={(event) => setProgressInput(event.target.value)}
                />
                <span>/ {selectedBook.pages} pages</span>
                <button className="small-button" onClick={() => saveProgress(selectedBook)}>Save progress</button>
              </div>
              <div className="progress-track large">
                <div style={{ width: `${Math.min(100, (Number(progressInput || 0) / selectedBook.pages) * 100)}%` }} />
              </div>
              <button className="text-button" onClick={() => finishBook(selectedBook)}>Mark as completed ✓</button>
            </section>

            <div className="modal-divider" />

            <section className="modal-section">
              <span className="eyebrow">YOUR REVIEW</span>
              <h3>What did you think?</h3>
              <label className="field-label">Rating</label>
              <select value={reviewRating} onChange={(event) => setReviewRating(event.target.value)}>
                {[5, 4, 3, 2, 1].map((number) => <option key={number} value={number}>{number} / 5 stars</option>)}
              </select>
              <label className="field-label">Your review</label>
              <textarea value={reviewText} onChange={(event) => setReviewText(event.target.value)} placeholder="Tuliskan pendapatmu tentang buku ini..." rows={4} />
              <button className="primary-button" onClick={() => saveReview(selectedBook)}>Save review</button>
            </section>

            <div className="modal-divider" />

            <section className="modal-section">
              <span className="eyebrow">BOOK RESENSI</span>
              <h3>Write a resensi</h3>
              <p className="section-hint">Tuliskan ringkasan, kelebihan, kekurangan, dan pendapatmu tentang buku.</p>
              <textarea value={resensiText} onChange={(event) => setResensiText(event.target.value)} placeholder="Mulai tulis resensimu di sini..." rows={5} />
              <button className="primary-button" onClick={() => saveResensi(selectedBook)}>Save resensi</button>
            </section>

            <div className="modal-divider" />

            <section className="modal-section">
              <span className="eyebrow">READING JOURNAL</span>
              <h3>Keep a little note</h3>
              <p className="section-hint">Simpan kutipan, pemikiran, atau hal menarik yang kamu temukan.</p>
              <textarea value={journalText} onChange={(event) => setJournalText(event.target.value)} placeholder="What would you like to remember?" rows={3} />
              <button className="primary-button" onClick={() => saveJournal(selectedBook)}>Save journal entry</button>
              {(data.journal[selectedBook.id] ?? []).length > 0 && (
                <div className="existing-notes">
                  <strong>Your notes</strong>
                  {(data.journal[selectedBook.id] ?? []).map((entry, index) => (
                    <div className="note-entry" key={index}>
                      <p>{entry.text}</p>
                      <small>{entry.date}</small>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </section>
        </div>
      )}
    </main>
  );
}

function Stat({ label, value, detail }: { label: string; value: string | number; detail: string }) {
  return (
    <article className="stat-card">
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{detail}</small>
    </article>
  );
}

function EmptyState({ text }: { text: string }) {
  return (
    <div className="empty-state">
      <span>✿</span>
      <p>{text}</p>
    </div>
  );
}