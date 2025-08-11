'use client';

import React, { useState, useTransition } from 'react';
import { getProductRecommendations, ProductRecommendationsOutput } from '@/ai/flows/product-recommendations';
import { userHistory } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Wand2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Skeleton } from './ui/skeleton';

const ProductRecommendations = () => {
  const [recommendations, setRecommendations] = useState<ProductRecommendationsOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleGetRecommendations = () => {
    startTransition(async () => {
      setError(null);
      try {
        const result = await getProductRecommendations({ userHistory });
        if (result && result.recommendations) {
          setRecommendations(result);
        } else {
          setError('Could not fetch recommendations. Please try again.');
          setRecommendations(null);
        }
      } catch (e) {
        setError('An unexpected error occurred. Please try again later.');
        setRecommendations(null);
      }
    });
  };

  return (
    <div className="mt-16">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold font-headline">For You</h2>
        <p className="text-muted-foreground">Personalized recommendations based on your activity</p>
      </div>

      {!recommendations && !isPending && (
         <div className="text-center">
            <Button size="lg" onClick={handleGetRecommendations} disabled={isPending} className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Wand2 className="mr-2 h-5 w-5" />
              Get My Recommendations
            </Button>
         </div>
      )}

      {isPending && (
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
               <Card key={i}>
                  <CardHeader>
                     <Skeleton className="h-6 w-3/4" />
                     <Skeleton className="h-4 w-1/2" />
                  </CardHeader>
                  <CardContent>
                     <Skeleton className="h-4 w-full" />
                     <Skeleton className="h-4 w-5/6 mt-2" />
                  </CardContent>
               </Card>
            ))}
         </div>
      )}

      {error && (
        <Alert variant="destructive" className="max-w-md mx-auto">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {recommendations && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {recommendations.recommendations.map((rec) => (
            <Card key={rec.productId} className="hover:shadow-lg transition-shadow bg-card">
              <CardHeader>
                <CardTitle>{rec.productName}</CardTitle>
                <CardDescription>from {rec.vendorName}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{rec.productDescription}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductRecommendations;
