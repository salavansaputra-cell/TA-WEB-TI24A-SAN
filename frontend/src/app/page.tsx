
import Image from "next/image";
import Link from "next/link";
import HomeMovies from "@/components/movies/home-movies";

export default function Home() {
  return (
    <main className="sanflix-home">
      <header className="sanflix-header">
        <nav className="sanflix-nav">
          <Link href="/" className="sanflix-brand">
            <Image
              src="/images/brand/sanflix-logo.png.png"
              alt="SANFLIX"
              width={190}
              height={65}
              priority
              className="sanflix-logo"
            />
          </Link>

          <div className="sanflix-menu">
            <Link href="/" className="active">Beranda</Link>
            <Link href="/movies">Film</Link>
            <Link href="/showtimes">Jadwal</Link>
            <Link href="/">Tentang Kami</Link>
          </div>

          <Link href="/admin" className="admin-button">
            <span>♙</span> ADMIN
          </Link>
        </nav>
      </header>

      <section className="sanflix-hero">
        <Image
          src="/images/hero/heronenner2.jpg"
          alt="Interstellar cinematic background"
          fill
          priority
          sizes="100vw"
          className="hero-background"
        />

        <div className="hero-overlay" />

        <div className="hero-content">
          <p className="hero-eyebrow">WELCOME TO SANFLIX</p>

          <h1>
            YOUR MOVIE.
            <br />
            <span>YOUR MOMENT.</span>
          </h1>

          <p className="hero-description">
            Nikmati pengalaman menonton film terbaik dengan kenyamanan
            dan kemudahan dalam satu tempat. Temukan film favoritmu
            dan ciptakan momen yang tak terlupakan bersama SANFLIX.
          </p>

          <div className="hero-actions">
            <Link href="/movies" className="primary-button">
              JELAJAHI FILM <span>→</span>
            </Link>

            <Link href="/showtimes" className="secondary-button">
              LIHAT JADWAL
            </Link>
          </div>
        </div>

        <div className="hero-bottom-label">
          <span />
          EXPERIENCE THE MOVIE DIFFERENTLY
        </div>
      </section>

      <section className="sanflix-features">
        <div className="feature-item">
          <div className="feature-icon">✦</div>
          <div>
            <h3>PREMIUM</h3>
            <p>Pengalaman menonton dengan kualitas terbaik.</p>
          </div>
        </div>

        <div className="feature-item">
          <div className="feature-icon">◈</div>
          <div>
            <h3>SIMPLE</h3>
            <p>Tampilan sederhana dan mudah digunakan.</p>
          </div>
        </div>

        <div className="feature-item">
          <div className="feature-icon">◆</div>
          <div>
            <h3>COMFORT</h3>
            <p>Hadirkan kenyamanan di setiap momen film.</p>
          </div>
        </div>
      </section>

      <HomeMovies />

      <footer className="sanflix-footer">
        © 2026 - 2027 SANFLIX. ALL RIGHTS RESERVED.
      </footer>
    </main>
  );
}

