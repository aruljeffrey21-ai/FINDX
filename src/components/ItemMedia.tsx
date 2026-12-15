import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  CreditCard,
  Droplets,
  Headphones,
  Package,
  Shirt,
  Wallet,
} from 'lucide-react';
import { ItemCategory } from '../types';

interface ItemMediaProps {
  imageUrl?: string;
  name: string;
  category: ItemCategory;
  className?: string;
}

function CategoryIcon({ category }: { category: ItemCategory }) {
  const props = { className: 'h-9 w-9 text-blue-300/80', 'aria-hidden': true as const };
  switch (category) {
    case 'Wallets & Bags':
      return <Wallet {...props} />;
    case 'Water Bottles & Gear':
      return <Droplets {...props} />;
    case 'ID Cards & Keys':
      return <CreditCard {...props} />;
    case 'Electronics':
      return <Headphones {...props} />;
    case 'Books & Stationery':
      return <BookOpen {...props} />;
    case 'Clothing':
      return <Shirt {...props} />;
    default:
      return <Package {...props} />;
  }
}

export function ItemMedia({ imageUrl, name, category, className = 'aspect-[4/3]' }: ItemMediaProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [imageUrl]);

  if (imageUrl && !failed) {
    return (
      <div className={`relative overflow-hidden bg-slate-900 ${className}`}>
        <img
          src={imageUrl}
          alt={name}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-[#0E1935] to-[#161538] p-4 text-center ${className}`}
    >
      <div className="mb-2 flex h-14 w-14 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10">
        <CategoryIcon category={category} />
      </div>
      <span className="max-w-[180px] truncate text-xs font-medium text-slate-300">
        {category}
      </span>
    </div>
  );
}
