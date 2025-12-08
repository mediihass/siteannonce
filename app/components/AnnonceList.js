'use client';
import { useState } from 'react';
import AnnonceCard from '../components/AnnonceCard';
import annonces from '../../data/annonces';

export default function AnnonceList() {
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  // Sort the announcements by price according to the selected order
  const sortedAnnonces = [...annonces].sort((a, b) => {
    return sortOrder === 'asc' ? a.prix - b.prix : b.prix - a.prix;
  });

  return (
    <div>
      {/* Sort controls */}
      <div className="mb-6 flex justify-end">
        <select
          value={sortOrder}
          onChange={e => setSortOrder(e.target.value as 'asc' | 'desc')}
          className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="asc">Prix croissant</option>
          <option value="desc">Prix décroissant</option>
        </select>
      </div>

      {/* Grid of announcements */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sortedAnnonces.map(annonce => (
          <AnnonceCard key={annonce.id} annonce={annonce} />
        ))}
      </div>
    </div>
  );
}
