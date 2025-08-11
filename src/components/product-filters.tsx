'use client';

import React from 'react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';
import { categories } from '@/lib/mock-data';

const ProductFilters = () => {
  const [priceRange, setPriceRange] = React.useState([0, 100]);

  return (
    <div className="mb-8 p-6 bg-card rounded-lg shadow-sm">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-center">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search for food..." className="pl-10" />
        </div>
        
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((category) => (
              <SelectItem key={category} value={category.toLowerCase()}>{category}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <div className="space-y-4">
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Price Range</span>
            <span>${priceRange[0]} - ${priceRange[1]}</span>
          </div>
          <Slider
            min={0}
            max={100}
            step={1}
            value={[priceRange[0], priceRange[1]]}
            onValueChange={(value) => setPriceRange(value)}
          />
        </div>

        <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">Apply Filters</Button>
      </div>
    </div>
  );
};

export default ProductFilters;
