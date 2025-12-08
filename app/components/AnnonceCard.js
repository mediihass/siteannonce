import Link from 'next/link';

export default function AnnonceCard({ annonce }: { annonce: any }) {
  return (
    <div className="card border border-gray-200 dark:border-gray-700 shadow-md hover:shadow-xl theme-transition overflow-hidden bg-white dark:bg-gray-800 dark:text-gray-300 pr-4 rounded-lg">
      {/* Image */}
      <div className="h-120 bg-linear-to-br dark:from-gray-700 dark:to-gray-600 flex items-center justify-center theme-transition overflow-hidden rounded-tr-lg rounded-bl-lg">
        <img
          src={annonce.image}
          alt={annonce.nom}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Details */}
      <div className="p-4">
        <h3 className="text-lg font-bold text-primary mb-2 font-poppins line-clamp-2 theme-transition">
          {annonce.nom}
        </h3>
        <p className="text-sm mb-2 theme-transition">
          <span className="font-bold">Prix :</span> {annonce.prix} €
        </p>
        <span className="inline-block bg-red-700 text-white text-xs px-3 py-1 rounded-full font-medium theme-transition">
          {annonce.categorie}
        </span>

        <Link
          href={`/annonces/${annonce.id}`}
          className="block mt-4 bg-primary text-center theme-transition rounded-full py-2"
        >
          Voir Détails
        </Link>
      </div>
    </div>
  );
}
