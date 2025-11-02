import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'OneHotel Bots',
  description: 'Lead Capture and Support Bots',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div style={{ maxWidth: 960, margin: '0 auto', padding: 24 }}>
          <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
            <h1 style={{ margin: 0 }}>OneHotel Bots</h1>
            <nav style={{ display: 'flex', gap: 16 }}>
              <a href="#lead" style={{ textDecoration: 'none' }}>Lead Capture</a>
              <a href="#support" style={{ textDecoration: 'none' }}>Support</a>
            </nav>
          </header>
          {children}
          <footer style={{ marginTop: 48, color: '#666' }}>
            ? {new Date().getFullYear()} OneHotel.asia
          </footer>
        </div>
      </body>
    </html>
  );
}
