import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface CategoryFilterProps {
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  productCounts: Record<string, number>;
}

export const CategoryFilter = ({
  categories,
  selectedCategory,
  onCategoryChange,
  productCounts,
}: CategoryFilterProps) => {
  return (
    <div className="mb-8">
      <h3 className="text-lg font-semibold mb-4 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
        Categories
      </h3>
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => {
          const isSelected = selectedCategory === category;
          const count = productCounts[category] || 0;
          
          return (
            <Button
              key={category}
              variant={isSelected ? 'default' : 'outline'}
              size="sm"
              onClick={() => onCategoryChange(category)}
              className={cn(
                'relative transition-all duration-300 hover:scale-105',
                isSelected
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                  : 'hover:bg-gradient-to-r hover:from-purple-50 hover:to-blue-50 hover:border-purple-300'
              )}
            >
              <span className="flex items-center gap-2">
                {category}
                <Badge
                  variant="secondary"
                  className={cn(
                    'text-xs transition-colors duration-200',
                    isSelected
                      ? 'bg-white/20 text-white'
                      : 'bg-purple-100 text-purple-700'
                  )}
                >
                  {count}
                </Badge>
              </span>
            </Button>
          );
        })}
      </div>
    </div>
  );
};