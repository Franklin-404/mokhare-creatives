import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BreadcrumbItem {
  name: string;
  url: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, className }) => {
  if (!items || items.length === 0) return null;

  return (
    <nav 
      className={cn("flex items-center space-x-1 text-sm text-muted-foreground mb-6", className)}
      aria-label="Breadcrumb"
    >
      <ol className="flex items-center space-x-1">
        {items.map((item, index) => (
          <li key={index} className="flex items-center">
            {index === 0 && (
              <Home className="w-4 h-4 mr-1" aria-hidden="true" />
            )}
            
            {index > 0 && (
              <ChevronRight className="w-4 h-4 mx-1 text-muted-foreground/60" aria-hidden="true" />
            )}
            
            {index === items.length - 1 ? (
              // Current page - not a link
              <span 
                className="font-medium text-foreground" 
                aria-current="page"
              >
                {item.name}
              </span>
            ) : (
              // Links to previous pages
              <Link 
                to={item.url} 
                className="hover:text-primary transition-colors duration-200"
                title={`Go to ${item.name}`}
              >
                {item.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;