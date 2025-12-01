
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

const Card = ({ children, className = '' }: CardProps) => {
  return (
    <div className={`bg-surface rounded-lg shadow-soft p-6 ${className}`}>
      {children}
    </div>
  );
};

export default Card;
