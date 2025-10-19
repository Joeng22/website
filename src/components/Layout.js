import Navbar from './Navbar';

export default function Layout({ children }) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">{children}</main>
      <footer className="bg-blue-900 text-white text-center py-4 mt-12">
        &copy; {new Date().getFullYear()} BuildRight Constructions
      </footer>
    </>
  );
}
