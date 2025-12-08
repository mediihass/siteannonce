<<<<<<< HEAD

import { notFound } from 'next/navigation';
import DetailsAnnonceCard from '../../components/DetailsAnnonceCard';
import { annonces } from '../../../data/annonces'; // fichier des annonces

// ✅ generateMetadata pour SEO dynamique
export async function generateMetadata({ params }) {
  const { id } = await params; // ✅ await obligatoire en Next.js 16
  const annonce = annonces.find(a => a.id === Number(id));

  if (!annonce) {
    return {
      title: 'Annonce non trouvée',
      description: 'L\'annonce que vous recherchez n\'existe pas.'
    };
  }

  return {
    title: `Annonce : ${annonce.nom}`,
    description: `Détails de l'annonce "${annonce.nom}" dans la catégorie ${annonce.categorie}.`
  };
}

// ✅ Composant async pour page dynamique
export default async function AnnonceDetailsPage({ params }) {
  const { id } = await params;
  const annonce = annonces.find(a => a.id === Number(id));

  if (!annonce) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex justify-center items-start p-6">
      <main className="w-full max-w-3xl">
        <DetailsAnnonceCard annonce={annonce} />
        
      </main>
    </div>
  );
}
=======

import { notFound } from 'next/navigation';
import DetailsAnnonceCard from '../../components/DetailsAnnonceCard';
import { annonces } from '../../../data/annonces'; // fichier des annonces

// ✅ generateMetadata pour SEO dynamique
export async function generateMetadata({ params }) {
  const { id } = await params; // ✅ await obligatoire en Next.js 16
  const annonce = annonces.find(a => a.id === Number(id));

  if (!annonce) {
    return {
      title: 'Annonce non trouvée',
      description: 'L\'annonce que vous recherchez n\'existe pas.'
    };
  }

  return {
    title: `Annonce : ${annonce.nom}`,
    description: `Détails de l'annonce "${annonce.nom}" dans la catégorie ${annonce.categorie}.`
  };
}

// ✅ Composant async pour page dynamique
export default async function AnnonceDetailsPage({ params }) {
  const { id } = await params;
  const annonce = annonces.find(a => a.id === Number(id));

  if (!annonce) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex justify-center items-start p-6">
      <main className="w-full max-w-3xl">
        <DetailsAnnonceCard annonce={annonce} />
        
      </main>
    </div>
  );
}
>>>>>>> dea8870 (second update)
