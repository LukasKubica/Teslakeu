import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../lib/utils';

interface AccordionItemProps {
  title: string;
  children: React.ReactNode;
  isOpen?: boolean;
  onToggle?: () => void;
}

export const AccordionItem: React.FC<AccordionItemProps> = ({ 
  title, 
  children, 
  isOpen = false,
  onToggle
}) => {
  const [open, setOpen] = useState(isOpen);
  
  const handleToggle = () => {
    const newState = !open;
    setOpen(newState);
    if (onToggle) onToggle();
  };
  
  return (
    <div className="border border-gray-200 rounded-sm overflow-hidden mb-4">
      <button
        type="button"
        className={cn(
          "flex justify-between items-center w-full px-6 py-4 text-left font-medium focus:outline-none",
          open ? "bg-gray-50" : "bg-white"
        )}
        onClick={handleToggle}
        aria-expanded={open}
      >
        <span>{title}</span>
        <ChevronDown 
          className={cn(
            "h-4 w-4 transition-transform duration-200",
            open ? "transform rotate-180" : ""
          )} 
        />
      </button>
      <div 
        className={cn(
          "transition-all duration-200 overflow-hidden",
          open ? "max-h-96 py-4 px-6" : "max-h-0"
        )}
      >
        <div className="text-gray-600">
          {children}
        </div>
      </div>
    </div>
  );
};

interface SimpleAccordionProps {
  items: {
    title: string;
    content: React.ReactNode;
  }[];
  className?: string;
}

export const SimpleAccordion: React.FC<SimpleAccordionProps> = ({ items, className = '' }) => {
  return (
    <div className={className}>
      {items.map((item, index) => (
        <AccordionItem key={index} title={item.title}>
          {item.content}
        </AccordionItem>
      ))}
    </div>
  );
};

export default SimpleAccordion;