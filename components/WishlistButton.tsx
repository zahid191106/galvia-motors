'use client';

import { Heart } from 'lucide-react';
import { useWishlist } from '@/lib/wishlist';

interface WishlistButtonProps {
  carId: string;
  variant?: 'default' | 'overlay';
  onToggle?: (isSaved: boolean) => void;
}

export default function WishlistButton({
  carId,
  variant = 'default',
  onToggle,
}: WishlistButtonProps) {
  const { isSaved, toggleWishlist: toggleSavedCar } = useWishlist(carId);
  const handleToggle = () => {
    const saved = toggleSavedCar(carId);
    onToggle?.(saved);
  };

  const buttonClassName =
    variant === 'overlay'
      ? `absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white backdrop-blur-md transition-all active:scale-90 ${
          isSaved ? 'bg-red-100 text-maroon' : 'bg-black/30 hover:bg-black/50'
        }`
      : `rounded-full p-2.5 transition-all duration-300 active:scale-90 ${
          isSaved ? 'bg-red-50 text-maroon' : 'text-gray-500 hover:bg-gray-100'
        }`;

  return (
    <button
      type="button"
      onClick={handleToggle}
      className={buttonClassName}
      aria-label={isSaved ? "Remove from wishlist" : "Add to wishlist"}
      aria-pressed={isSaved}
    >
      <Heart
        size={variant === 'overlay' ? 18 : 20}
        fill={isSaved ? "currentColor" : "none"}
        className={isSaved ? "animate-pulse text-red-600" : ""}
      />
    </button>
  );
}