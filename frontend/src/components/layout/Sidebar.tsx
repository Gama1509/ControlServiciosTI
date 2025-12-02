
'use client';
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, List, Users, Settings, LogOut } from 'lucide-react';

const navLinks = [
  { href: '/', icon: Home, label: 'Dashboard' },
  { href: '/servicios', icon: List, label: 'Servicios' },
  { href: '/usuarios', icon: Users, label: 'Usuarios', adminOnly: true },
  { href: '/catalogos', icon: Settings, label: 'Catálogos', adminOnly: true },
];

const Sidebar = () => {
  const pathname = usePathname();
  // TODO: Add logic to get user role
  const userRole = 'ADMIN'; // Placeholder

  return (
    <aside className="w-64 bg-gray-800 text-white flex flex-col">
      <div className="h-16 flex items-center justify-center text-2xl font-bold">
        Nexo Sistemas
      </div>
      <nav className="flex-1 px-4 py-6">
        <ul>
          {navLinks.map((link) => {
            if (link.adminOnly && userRole !== 'ADMIN') {
              return null;
            }
            const isActive = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`flex items-center px-4 py-2 rounded-lg transition-colors ${
                    isActive ? 'bg-primary text-white' : 'hover:bg-gray-700'
                  }`}
                >
                  <link.icon className="w-5 h-5 mr-3" />
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="px-4 py-6">
        <button className="flex items-center w-full px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors">
          <LogOut className="w-5 h-5 mr-3" />
          Cerrar Sesión
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
