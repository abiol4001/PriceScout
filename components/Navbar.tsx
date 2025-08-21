import Link from 'next/link'
import React from 'react'
import { Search, Heart, User } from 'lucide-react';

const Navbar = () => {

  const navIcons = [
    { name: 'search', href: '/search', icon: Search},
    { name: 'heart', href: '/heart', icon: Heart },
    { name: 'user', href: '/user', icon: User },
  ];
  return (
    <header className='p-4 bg-white shadow-md'>
      <nav className='flex justify-between w-full'>
        <Link href="/">Pricewatch</Link>

        <div className='flex items-center gap-5'>
          {navIcons.map((icon) => (
            <Link key={icon.name} href={icon.href} className='text-gray-500 hover:text-gray-900'>
              <icon.icon className='w-6 h-6' />
            </Link>
          ))}
        </div>
      </nav>

      
    </header>
  )
}

export default Navbar