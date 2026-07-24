import "./globals.css";

export const metadata = {
  title: "Team Mini App",
  description: "Teamwork DevOps/Fullstack exercise",
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
