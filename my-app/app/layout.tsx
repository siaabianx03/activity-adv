import './globals.css';

export const metadata = {
  title: 'Student Manager',
  description: 'CRUD Application with API',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <nav className="navbar">
          Student Manager
        </nav>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
