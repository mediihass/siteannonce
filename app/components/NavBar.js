'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Sun, Moon, User } from 'lucide-react'

export default function NavBar() {
  const [mounted, setMounted] = useState(false)
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    setMounted(true)

    const saved = localStorage.getItem('darkMode')
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    
    if (saved === 'true' || (!saved && systemPrefersDark)) {
      setDarkMode(true)
      document.documentElement.classList.add('dark')
    } else {
      setDarkMode(false)
      document.documentElement.classList.remove('dark')
    }
  }, [])

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode
    setDarkMode(newDarkMode)

    if (newDarkMode) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('darkMode', 'true')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('darkMode', 'false')
    }
  }

  const menuItems = [
    { name: 'Accueil', href: '/' },
    { name: 'Annonces', href: '/annonces' },
    { name: 'Inscription', href: '/inscription' },
    { name: 'Contact', href: '/contact' },
  ]

  if (!mounted) {
    return (
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <span className="text-xl font-bold text-primary">BALLOUCHI</span>
          </div>
        </div>
      </nav>
    )
  }

  return (
    <nav className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-50 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">

          {/* LOGO */}
          <div className="flex items-center gap-2">
            <img 
              src="/images/logo.png" 
              alt="Logo Ballouchi" 
              className="w-10 h-10 object-contain"
            />
            <span className="text-xl font-bold text-primary dark:text-green-400 font-titre">
              BALLOUCHI
            </span>
          </div>

          {/* MENU */}
          <div className="hidden md:flex space-x-8">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="relative text-gray-700 dark:text-gray-300 font-medium transition duration-300
                hover:text-primary dark:hover:text-secondary"
              >
                {item.name}

                {/* Soulignement animé */}
                <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-primary dark:bg-secondary transition-all duration-300 hover:w-full"></span>
              </Link>
            ))}
          </div>

          {/* ACTIONS / BOUTONS */}
          <div className="flex items-center gap-3">

            {/* Bouton Connexion */}
            <button className="
              hidden md:flex items-center gap-2 
              px-4 py-2 rounded-md font-medium 
              bg-primary text-white dark:bg-secondary 
              hover:bg-secondary dark:hover:bg-primary 
              transition-all duration-300
            ">
              <User className="w-5 h-5" />
              Connexion
            </button>

            {/* Dark Mode */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-300"
            >
              {darkMode ? (
                <Sun className="w-5 h-5 text-yellow-500" />
              ) : (
                <Moon className="w-5 h-5 text-gray-700" />
              )}
            </button>
          </div>

        </div>
      </div>
    </nav>
  )
}
