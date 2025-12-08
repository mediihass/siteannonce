<<<<<<< HEAD
import Link from 'next/link'
import { Facebook, Twitter, Instagram } from 'lucide-react'

export default function Footer() {

  const socialLinks = [
    { icon: Facebook, href: '#', name: 'Facebook' },
    { icon: Twitter, href: '#', name: 'Twitter/X' },
    { icon: Instagram, href: '#', name: 'Instagram' },
  ]

  return (
    <footer className="bg-gray-800 text-white dark:bg-gray-900 mt-12">
      <div className="container mx-auto px-4 py-8">

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          {/* COPYRIGHT */}
          <div>
            <p className="text-lg font-titre">
              BALLOUCHI © 2025
            </p>
          </div>

          {/* CONTACT LINK */}
          <div>
            <Link 
              href="/contact" 
              className="text-white hover:text-primary dark:hover:text-secondary transition-colors duration-300 font-medium"
            >
              Contactez-nous
            </Link>
          </div>

          {/* SOCIAL ICONS */}
          <div className="flex space-x-4">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                aria-label={social.name}
                className="hover:text-primary dark:hover:text-secondary transition duration-300"
              >
                <social.icon className="w-6 h-6" />
              </a>
            ))}
          </div>

        </div>

      </div>
    </footer>
  )
}
=======
import Link from 'next/link'
import { Facebook, Twitter, Instagram } from 'lucide-react'

export default function Footer() {

  const socialLinks = [
    { icon: Facebook, href: '#', name: 'Facebook' },
    { icon: Twitter, href: '#', name: 'Twitter/X' },
    { icon: Instagram, href: '#', name: 'Instagram' },
  ]

  return (
    <footer className="bg-gray-800 text-white dark:bg-gray-900 mt-12">
      <div className="container mx-auto px-4 py-8">

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          {/* COPYRIGHT */}
          <div>
            <p className="text-lg font-titre">
              BALLOUCHI © 2025
            </p>
          </div>

          {/* CONTACT LINK */}
          <div>
            <Link 
              href="/contact" 
              className="text-white hover:text-primary dark:hover:text-secondary transition-colors duration-300 font-medium"
            >
              Contactez-nous
            </Link>
          </div>

          {/* SOCIAL ICONS */}
          <div className="flex space-x-4">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                aria-label={social.name}
                className="hover:text-primary dark:hover:text-secondary transition duration-300"
              >
                <social.icon className="w-6 h-6" />
              </a>
            ))}
          </div>

        </div>

      </div>
    </footer>
  )
}
>>>>>>> dea8870 (second update)
