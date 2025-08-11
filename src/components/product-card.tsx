'use client';

import React from 'react';
import Image from 'next/image';
import { Heart, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Product } from '@/lib/types';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

interface ProductCardProps {
  product: Product;
  className?: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, className }) => {
  const [isFavorite, setIsFavorite] = React.useState(false);
  const { toast } = useToast();

  const handleAddToCart = () => {
    toast({
      title: "Added to cart!",
      description: `${product.name} has been added to your shopping cart.`,
    });
  };

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
    toast({
      title: isFavorite ? "Removed from watchlist" : "Added to watchlist",
      description: `${product.name} has been ${isFavorite ? 'removed from' : 'added to'} your watchlist.`,
    });
  };
  
  return (
    <Card className={cn("flex flex-col overflow-hidden transition-transform duration-300 ease-in-out hover:-translate-y-1 hover:shadow-xl", className)}>
      <CardHeader className="p-0 relative">
        <Badge variant="secondary" className="absolute top-2 left-2 z-10">{product.category}</Badge>
        <Button onClick={toggleFavorite} variant="ghost" size="icon" className="absolute top-2 right-2 z-10 bg-background/70 h-8 w-8 rounded-full hover:bg-background">
          <Heart className={cn("h-5 w-5 text-muted-foreground transition-colors", isFavorite && "fill-red-500 text-red-500")} />
          <span className="sr-only">Add to watchlist</span>
        </Button>
        <Image
          src={product.imageUrl}
          alt={product.name}
          width={600}
          height={400}
          className="object-cover w-full h-48"
          data-ai-hint={product.name.split(' ').slice(0, 2).join(' ').toLowerCase()}
        />
      </CardHeader>
      <div className="p-4 flex-grow flex flex-col">
        <CardTitle className="text-lg font-headline mb-1">{product.name}</CardTitle>
        <CardDescription className="text-sm text-muted-foreground">by {product.vendor.name}</CardDescription>
      </div>
      <CardFooter className="p-4 flex justify-between items-center">
        <p className="text-xl font-semibold text-primary">${product.price.toFixed(2)}</p>
        <Button size="sm" onClick={handleAddToCart} className="bg-accent hover:bg-accent/90 text-accent-foreground">
          <ShoppingCart className="mr-2 h-4 w-4" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;
