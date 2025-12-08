<<<<<<< HEAD
'use client';

export default function DetailsAnnonceCard({ annonce }) {
  const handleCommander = () => {
    alert('Commande confirmée');
  };

  return (
    <div className="card border border-gray-200 dark:border-gray-700 shadow-md overflow-hidden bg-white dark:bg-gray-800 dark:text-gray-300 pr-4 rounded-lg">
      
      {/* Image */}
      <div className="h-120 bg-linear-to-br dark:from-gray-700 dark:to-gray-600 flex items-center justify-center overflow-hidden rounded-tr-lg rounded-bl-lg">
        <img 
          src={annonce.image} 
          alt={annonce.nom}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Détails */}
      <div className="p-4 flex flex-col gap-2">
        <h3 className="text-xl font-bold text-primary font-poppins theme-transition">
          {annonce.nom}
        </h3>
        <p className="text-lg font-semibold theme-transition">
          <span className="font-bold">Prix:</span> {annonce.prix} €
        </p>
        <p className="theme-transition">
          <span className="font-bold">Catégorie:</span> {annonce.categorie}
        </p>
        <p className="text-gray-700 dark:text-gray-300 theme-transition">
          {annonce.description}
        </p>

        {/* Bouton Commander */}
        <button
          onClick={handleCommander}
          className="mt-4 bg-green-600 text-white py-2 px-4 rounded-full hover:bg-green-700 transition"
        >
          Commander
        </button>
      </div>
    </div>
  );
}
=======
'use client';

export default function DetailsAnnonceCard({ annonce }) {
  const handleCommander = () => {
    alert('Commande confirmée');
  };

  return (
    <div className="card border border-gray-200 dark:border-gray-700 shadow-md overflow-hidden bg-white dark:bg-gray-800 dark:text-gray-300 pr-4 rounded-lg">
      
      {/* Image */}
      <div className="h-120 bg-linear-to-br dark:from-gray-700 dark:to-gray-600 flex items-center justify-center overflow-hidden rounded-tr-lg rounded-bl-lg">
        <img 
          src={annonce.image} 
          alt={annonce.nom}
          className="w-full h-full object-scale-down"
        />
      </div>

      {/* Détails */}
      <div className="p-4 flex flex-col gap-2">
        <h3 className="text-xl font-bold text-primary font-poppins theme-transition">
          {annonce.nom}
        </h3>
        <p className="text-lg font-semibold theme-transition">
          <span className="font-bold">Prix:</span> {annonce.prix} €
        </p>
        <p className="theme-transition">
          <span className="font-bold">Catégorie:</span> {annonce.categorie}
        </p>
        <p className="text-gray-700 dark:text-gray-300 theme-transition">
          {annonce.description}
        </p>

        {/* Bouton Commander */}
        <button
          onClick={handleCommander}
          className="mt-4 bg-green-600 text-white py-2 px-4 rounded-full hover:bg-green-700 transition"
        >
          Commander
        </button>
      </div>
    </div>
  );
}
>>>>>>> dea8870 (second update)
