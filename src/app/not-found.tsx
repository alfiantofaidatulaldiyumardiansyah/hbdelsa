import Link from "next/link";

export default function NotFound() {
  return (
    <main className="nf">
      <p>Halaman ini tidak ada.</p>
      <Link href="/">Kembali ke awal</Link>
    </main>
  );
}
