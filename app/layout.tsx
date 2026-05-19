import './globals.css';

export const metadata = {
  title: 'Quiz App',
  description: 'A quiz app built with Next.js and Prisma',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
