<<<<<<< HEAD
'use client'
import Marquee from 'react-fast-marquee'

export default function Header() {
  return (
    <header className="bg-white shadow-sm dark:bg-gray-800">
      <div className="container mx-auto px-4 py-6">

        {/* Titre du site */}
        <h1 className="text-3xl text-center text-primary dark:text-green-400 font-titre">
          Site d’annonces BALLOUCHI
        </h1>

        {/* Sous-titre ajouté */}
        <p className="text-center mt-2 text-gray-600 dark:text-gray-300 font-medium">
          Achetez, vendez et trouvez les meilleures opportunités près de chez vous
        </p>

        {/* Marquee */}
        <div className="mt-4">
          <Marquee speed={50} gradient={false} className="bg-secondary text-white py-2">
            📢 Publiez vos annonces facilement ! 🔥 Trouvez ce dont vous avez besoin en Tunisie ! 💼 
            Achetez • Vendez • Échangez sur BALLOUCHI !
          </Marquee>
        </div>

      </div>
    </header>
  )
}
=======
'use client'
import Marquee from 'react-fast-marquee'

export default function Header() {
  return (
    <header className="bg-white shadow-sm dark:bg-gray-800">
      <div className="container mx-auto px-4 py-6">

        {/* Titre du site */}
        <h1 className="text-3xl text-center text-primary dark:text-green-400 font-titre">
          Site d’annonces BALLOUCHI
        </h1>

        {/* Sous-titre ajouté */}
        <p className="text-center mt-2 text-gray-600 dark:text-gray-300 font-medium">
          Achetez, vendez et trouvez les meilleures opportunités près de chez vous
        </p>

        {/* Marquee */}
        <div className="mt-4">
          <Marquee speed={50} gradient={false} className="bg-secondary  text-white py-2">
            📢 Publiez vos annonces facilement ! 🔥 Trouvez ce dont vous avez besoin en Tunisie ! 💼 
            Achetez • Vendez • Échangez sur BALLOUCHI !
          </Marquee>
        </div>

      </div>
    </header>
  )
}
>>>>>>> dea8870 (second update)
