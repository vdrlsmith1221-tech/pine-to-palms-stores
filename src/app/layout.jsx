import "./globals.css";

export const metadata = {
  title: "Pine to Palms Stores",
  description: "Client and employee stores for Pine to Palms Promotions",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 min-h-screen">
        {children}
      </body>
    </html>
  );
}
