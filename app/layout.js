import "./globals.css";
import Header from "./components/Header";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";

export const metadata = {
  title: "Site d’annonces BALLOUCHI",
  description:
    "Trouver les meilleures annonces en Tunisie. Vendez, achetez et publier votre annonce près de chez vous.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        {/* Importation Google Fonts */}
        <link 
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@100..900&family=Itim&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-gray-50 dark:bg-gray-900 transition">
        <Header />
        <NavBar />

        <main className="container mx-auto px-4 py-8">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
