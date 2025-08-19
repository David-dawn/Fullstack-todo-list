import './globals.css';
import Header from './components/Header';

export const metadata = {
  title: 'Todo Masterpiece',
  description: 'Next.js App Router + Tailwind + Custom API routes',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className="
          min-h-screen 
          bg-gradient-to-br from-gray-50 via-purple-100 to-pink-400
          dark:from-gray-950 dark:via-gray-900 dark:to-gray-800
          text-gray-800 dark:text-gray-100
        "
      >
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1 max-w-5xl w-full mx-auto p-6">
            {children}
          </main>
          <footer className="text-center text-xs text-gray-600 dark:text-gray-400 py-6">
            © {new Date().getFullYear()} Built with 💜 Next.js + Tailwind
          </footer>
        </div>
      </body>
    </html>
  );
}
