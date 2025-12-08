<<<<<<< HEAD
'use client';

import { useState } from 'react';
import AnnonceCard from '../components/AnnonceCard';
import { annonces } from '../../data/annonces';

export default function AnnonceList() {
  const [sortOrder, setSortOrder] = useState('asc');
  const [search, setSearch] = useState('');

  // Nettoyer le texte recherché
  const searchTerm = search.trim().toLowerCase();

  // Filtrer les annonces selon le nom
  const filteredAnnonces = annonces.filter((annonce) =>
    annonce.nom.toLowerCase().includes(searchTerm)
  );

  // Trier les annonces filtrées selon le prix
  const sortedAnnonces = filteredAnnonces.sort((a, b) =>
    sortOrder === 'asc' ? a.prix - b.prix : b.prix - a.prix
  );

  return (
    <div>
      {/* Barre de recherche et contrôle de tri */}
      <div className="mb-6 flex flex-col md:flex-row gap-4 items-start md:items-center">
        <input
          type="text"
          placeholder="Rechercher une annonce..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
        />

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="asc">Prix croissant</option>
          <option value="desc">Prix décroissant</option>
        </select>
      </div>

      {/* Grille des annonces */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sortedAnnonces.length > 0 ? (
          sortedAnnonces.map((annonce) => (
            <AnnonceCard key={annonce.id} annonce={annonce} />
          ))
        ) : (
          <p className="text-center col-span-full text-gray-500 dark:text-gray-400">
            Aucune annonce trouvée.
          </p>
        )}
      </div>
    </div>
  );
}
=======
'use client';

import { useState } from 'react';
import AnnonceCard from '../components/AnnonceCard';
import { annonces } from '../../data/annonces';

export default function AnnonceList() {
  const [sortOrder, setSortOrder] = useState('asc');
  const [search, setSearch] = useState('');

  // Nettoyer le texte recherché
  const searchTerm = search.trim().toLowerCase();

  // Filtrer les annonces selon le nom
  const filteredAnnonces = annonces.filter((annonce) =>
    annonce.nom.toLowerCase().includes(searchTerm)
  );

  // Trier les annonces filtrées selon le prix
  const sortedAnnonces = filteredAnnonces.sort((a, b) =>
    sortOrder === 'asc' ? a.prix - b.prix : b.prix - a.prix
  );

  return (
    <div>
      {/* Barre de recherche et contrôle de tri */}
      <div className="mb-6 flex flex-col md:flex-row gap-4 items-start md:items-center">
        <input
          type="text"
          placeholder="Rechercher une annonce..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
        />

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="asc">Prix croissant</option>
          <option value="desc">Prix décroissant</option>
        </select>
      </div>

      {/* Grille des annonces */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sortedAnnonces.length > 0 ? (
          sortedAnnonces.map((annonce) => (
            <AnnonceCard key={annonce.id} annonce={annonce} />
          ))
        ) : (
          <p className="text-center col-span-full text-gray-500 dark:text-gray-400">
            Aucune annonce trouvée.
          </p>
        )}
      </div>
    </div>
  );
}
>>>>>>> dea8870 (second update)
