import './globals.css';

export const metadata = {
  title: 'WBGYM — Build Your Strongest Self',
  description: 'WBGYM — ruang untuk membangun kekuatan, konsistensi, dan versi terbaik dirimu.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
