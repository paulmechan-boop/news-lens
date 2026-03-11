import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Link from 'next/link';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'News Lens | The Spread',
  description: 'Transparent, multi-source, and disagreement-aware news aggregator.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-neutral-950 text-neutral-100 min-h-screen flex flex-col`}>
        
        {/* Navigation */}
        <nav className="sticky top-0 z-50 border-b border-neutral-800 bg-neutral-950/80 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              
              {/* Logo / Brand */}
              <div className="flex-shrink-0">
                <Link href="/" className="font-bold text-xl tracking-tight flex items-center gap-2">
                  <div className="w-6 h-6 rounded bg-gradient-to-tr from-purple-500 to-blue-500 flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  News Lens
                </Link>
              </div>

              {/* Main Nav Links */}
              <div className="hidden md:block">
                <div className="ml-10 flex items-baseline space-x-4">
                  <NavLink href="/world">World</NavLink>
                  <NavLink href="/uk">UK</NavLink>
                  <div className="w-px h-4 bg-neutral-800 mx-2" />
                  <NavLink href="/topic/epstein" highlighted>Epstein</NavLink>
                  <NavLink href="/topic/iran" highlighted>Iran</NavLink>
                </div>
              </div>

            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
          {children}
        </main>

        {/* Footer */}
        <footer className="border-t border-neutral-900 bg-black py-8 text-center text-sm text-neutral-500">
          <div className="flex justify-center gap-4 mb-4">
             <Link href="/sources" className="hover:text-neutral-300 transition-colors">Source Protocol</Link>
             <Link href="/about-method" className="hover:text-neutral-300 transition-colors">Methodology</Link>
          </div>
          <p>© {new Date().getFullYear()} News Lens. Not perfectly neutral. Disagreement-aware.</p>
        </footer>

      </body>
    </html>
  );
}

function NavLink({ href, children, highlighted = false }: { href: string; children: React.ReactNode; highlighted?: boolean }) {
  return (
    <Link
      href={href}
      className={`px-3 py-2 rounded-md text-sm font-medium transition-colors
        ${highlighted 
          ? 'text-purple-400 hover:bg-purple-900/20 hover:text-purple-300' 
          : 'text-neutral-300 hover:bg-neutral-800 hover:text-white'
        }`}
    >
      {children}
    </Link>
  );
}
