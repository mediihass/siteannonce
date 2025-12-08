import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* 🎨 Hero Banner avec image */}
      <div className="relative rounded-2xl overflow-hidden mb-12 shadow-xl">
        <img
          src="/images/P1.jpg"
          alt="Bannière BALLOUCHI"
          className="w-full h-96 object-cover brightness-75"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 font-titre text-amber-50">
            Trouvez et publiez les meilleures annonces en Tunisie
          </h1>
          <p className="text-xl mb-8 text-amber-50">
            Bienvenue sur BALLOUCHI, votre plateforme idéale pour acheter,
            vendre et découvrir des annonces près de chez vous.
          </p>

          {/* ---- Buttons (centered, max‑width 400 px) ---- */}
          <div className="w-full max-w-[400px] mx-auto flex flex-col sm:flex-row gap-4">
            {/* full width on mobile, auto width on larger screens */}
            <Link
              href="/annonces"
              className="w-full sm:w-auto px-6 py-3 bg-primary text-white font-semibold rounded-md hover:bg-green-500 transition-colors duration-300 text-center"
            >
              Annonces
            </Link>

            <Link
              href="/inscription"
              className="w-full sm:w-auto px-6 py-3 bg-white text-primary font-semibold rounded-md hover:bg-primary hover:text-white transition-colors duration-300 text-center"
            >
              S’inscrire
            </Link>
          </div>
        </div>
      </div>

      {/* ⭐ Features */}
      <div className="grid md:grid-cols-3 gap-8 mb-12 px-4 md:px-0">
        {/* Feature 1 */}
        <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md">
          <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">🔍</span>
          </div>
          <h3 className="text-xl font-bold mb-2 font-poppins">Explorez</h3>
          <p className="text-gray-600 dark:text-gray-300">
            Parcourez des milliers d’annonces dans toutes les catégories :
            immobilier, véhicules, électronique, services et plus encore.
          </p>
        </div>

        {/* Feature 2 */}
        <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md">
          <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">📤</span>
          </div>
          <h3 className="text-xl font-bold mb-2 font-poppins">Publiez</h3>
          <p className="text-gray-600 dark:text-gray-300">
            Partagez une annonce en quelques clics et atteignez des milliers
            d’acheteurs potentiels.
          </p>
        </div>

        {/* Feature 3 */}
        <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md">
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">🤝</span>
          </div>
          <h3 className="text-xl font-bold mb-2 font-poppins">Échangez</h3>
          <p className="text-gray-600 dark:text-gray-300">
            Connectez‑vous avec d’autres utilisateurs, négociez et concluez vos
            affaires en toute simplicité.
          </p>
        </div>
      </div>
    </div>
  );
}
