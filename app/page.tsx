
const books = [
  {
    title: "Rahasia Kebun Awan",
    author: "Kak Rina Lestari",
    category: "Dongeng",
    emoji: "🌷",
    color: "bg-[#f5e5dc]",
  },
  {
    title: "Petualangan Si Kelinci",
    author: "Kak Dimas",
    category: "Fabel",
    emoji: "🐰",
    color: "bg-[#e5eddf]",
  },
  {
    title: "Bintang di Langit Malam",
    author: "Nusantara Ceria",
    category: "Cerita Anak",
    emoji: "⭐",
    color: "bg-[#e9e5f4]",
  },
  {
    title: "Hutan Para Sahabat",
    author: "Kak Maya",
    category: "Fabel",
    emoji: "🦊",
    color: "bg-[#f5edcf]",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      <header className="sticky top-0 z-10 border-b border-[#e9e8df] bg-[#faf9f5]/95 px-6 py-5 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight">
            ☾ loon library
          </h1>

          <div className="hidden items-center gap-8 text-sm md:flex">
            <a href="#">Beranda</a>
            <a href="#koleksi">Koleksi Buku</a>
            <a href="#dongeng">Dongeng</a>
            <a href="#kreatif">Ruang Kreatif</a>
          </div>

          <button className="rounded-full bg-[#e5eddf] px-5 py-2 text-sm font-semibold">
            Profil Saya
          </button>
        </nav>
      </header>

      <div className="mx-auto max-w-7xl px-6">
        <section className="mt-8 grid overflow-hidden rounded-[32px] bg-[#e5eddf] md:grid-cols-2">
          <div className="flex flex-col justify-center px-8 py-14 md:px-14 md:py-20">
            <p className="mb-5 text-sm font-bold tracking-[0.2em] text-[#66816c]">
              A LITTLE WORLD OF STORIES
            </p>

            <h2 className="text-4xl font-bold leading-tight md:text-6xl">
              Temukan dunia baru di setiap halaman.
            </h2>

            <p className="mt-6 max-w-lg leading-7 text-[#657467]">
              Selamat datang di Loon Library! Temukan cerita menarik,
              jelajahi imajinasi, dan nikmati petualangan membaca
              yang menyenangkan.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#koleksi"
                className="rounded-full bg-[#385b47] px-7 py-3 font-semibold text-white"
              >
                Mulai Membaca →
              </a>
              <a
                href="#dongeng"
                className="rounded-full border border-[#9aaa98] px-7 py-3 font-semibold"
              >
                Jelajahi Dongeng
              </a>
            </div>
          </div>

          <div className="flex min-h-[300px] items-center justify-center bg-[#d5e2d0] p-10">
            <div className="text-center">
              <div className="text-9xl">📚</div>
              <p className="mt-5 font-semibold text-[#506b55]">
                Your next adventure awaits.
              </p>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-sm text-[#829181]">YOUR READING JOURNEY</p>
              <h2 className="mt-1 text-2xl font-bold">
                Halo, Petualang Cilik! 👋
              </h2>
            </div>
            <span className="rounded-full bg-[#f1e8d5] px-4 py-2 text-sm">
              🌱 Tunas Pembaca
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              ["📖", "0", "Buku Dibaca"],
              ["🎧", "0", "Dongeng Didengar"],
              ["⭐", "50", "Total Poin"],
            ].map(([icon, number, label]) => (
              <div key={label} className="rounded-2xl bg-white p-6 shadow-sm">
                <div className="text-2xl">{icon}</div>
                <p className="mt-3 text-3xl font-bold">{number}</p>
                <p className="mt-1 text-sm text-gray-500">{label}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="koleksi" className="py-10">
          <div className="mb-7 flex items-end justify-between">
            <div>
              <p className="text-sm text-[#829181]">EXPLORE & DISCOVER</p>
              <h2 className="mt-1 text-3xl font-bold">
                Rekomendasi Buku
              </h2>
              <p className="mt-2 text-sm text-gray-500">
                Temukan cerita baru untuk menemani harimu.
              </p>
            </div>
            <a href="#" className="text-sm font-semibold underline">
              Lihat Semua
            </a>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {books.map((book) => (
              <article
                key={book.title}
                className="overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className={`flex h-52 items-center justify-center ${book.color}`}>
                  <span className="text-7xl">{book.emoji}</span>
                </div>
                <div className="p-5">
                  <p className="text-xs font-semibold text-[#829181]">
                    {book.category}
                  </p>
                  <h3 className="mt-2 text-lg font-bold">{book.title}</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    {book.author}
                  </p>
                  <button className="mt-5 w-full rounded-full bg-[#e5eddf] py-3 text-sm font-semibold">
                    Baca Sekarang
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="dongeng" className="py-10">
          <div className="rounded-3xl bg-[#f1e8d5] p-8 md:p-12">
            <p className="text-sm font-semibold text-[#8b7953]">
              LISTEN & IMAGINE
            </p>
            <h2 className="mt-2 text-3xl font-bold">Dunia Dongeng 🎧</h2>
            <p className="mt-3 max-w-xl leading-7 text-[#75694f]">
              Dengarkan cerita penuh imajinasi dan temukan
              pesan baik di setiap petualangan.
            </p>
            <button className="mt-6 rounded-full bg-[#756344] px-7 py-3 font-semibold text-white">
              Jelajahi Dongeng →
            </button>
          </div>
        </section>

        <section id="kreatif" className="mb-14 py-8">
          <div className="rounded-3xl bg-[#e9e5f4] p-8 md:p-12">
            <p className="text-sm font-semibold text-[#777092]">
              CREATE SOMETHING FUN
            </p>
            <h2 className="mt-2 text-3xl font-bold">
              Ruang Kreatif 🎨
            </h2>
            <p className="mt-3 max-w-xl leading-7 text-[#716b82]">
              Saatnya berkreasi! Warnai gambar, buat karya,
              dan ekspresikan imajinasimu.
            </p>
            <button className="mt-6 rounded-full bg-[#777092] px-7 py-3 font-semibold text-white">
              Mulai Berkarya →
            </button>
          </div>
        </section>
      </div>

      <footer className="bg-[#344d3d] px-6 py-10 text-center text-white">
        <h2 className="text-2xl font-bold">☾ loon library</h2>
        <p className="mt-3 text-sm text-white/70">
          Every page opens a new world.
        </p>
        <p className="mt-8 text-xs text-white/50">
          © 2026 Loon Library. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
