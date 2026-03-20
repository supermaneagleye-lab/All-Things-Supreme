import './globals.css';

export const metadata = {
  title: 'Jeremiah Supreme',
  description: 'Creative Artist • Model • Music Visionary'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
