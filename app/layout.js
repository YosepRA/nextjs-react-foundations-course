export const metadata = {
  title: 'Next.js React Foundations Course',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

