
'use client';
import React from 'react';
import Link from 'next/link';
import { Bell, User } from 'lucide-react';

const Navbar = () => {
    // Placeholder user data
    const user = { name: 'Admin', email: 'admin@example.com' };

    return (
        <header className="h-16 bg-surface shadow-soft flex items-center justify-between px-6">
            <div>
                {/* Page title can be dynamically set here */}
                <h1 className="text-xl font-semibold text-text-primary">Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
                <button className="p-2 rounded-full hover:bg-neutral-bg">
                    <Bell className="w-6 h-6 text-text-muted" />
                </button>
                <div className="flex items-center space-x-2">
                    <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                        <User className="w-6 h-6 text-text-muted" />
                    </div>
                    <div>
                        <Link href="/perfil">
                            <div className="font-semibold text-text-primary">{user.name}</div>
                            <div className="text-sm text-text-muted">{user.email}</div>
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
