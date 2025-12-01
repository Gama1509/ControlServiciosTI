
import React from 'react';

interface BadgeProps {
  variant?: 'alta' | 'media' | 'baja' | 'default';
  children: React.ReactNode;
}

const Badge = ({ variant = 'default', children }: BadgeProps) => {
  const variantClasses = {
    alta: 'bg-[#EF4444]/20 text-[#B91C1C]', // Danger
    media: 'bg-[#F59E0B]/20 text-[#B45309]', // Accent
    baja: 'bg-[#10B981]/20 text-[#047857]', // Custom Green
    default: 'bg-gray-200 text-gray-800',
  };

  return (
    <span
      className={`px-2.5 py-0.5 text-xs font-medium rounded-full ${variantClasses[variant]}`}
    >
      {children}
    </span>
  );
};

export default Badge;
