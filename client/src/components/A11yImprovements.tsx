import React from 'react';
import { useLanguage } from '@/context/LanguageContext';

/**
 * This component adds global accessibility improvements to the website
 * by dynamically injecting accessibility-focused scripts and styles.
 */
export default function A11yImprovements() {
  const { t } = useLanguage();

  // Add accessibility enhancements when component mounts
  React.useEffect(() => {
    // 1. Ensure all links have appropriate focus styles
    const style = document.createElement('style');
    style.innerHTML = `
      a:focus, button:focus, input:focus, select:focus, textarea:focus {
        outline: 2px solid #00a8ff !important;
        outline-offset: 2px !important;
      }
      .focus-visible {
        outline: 2px solid #00a8ff !important;
        outline-offset: 2px !important;
      }
      /* Improve color contrast for better readability */
      .text-muted-foreground {
        color: #6b7280 !important; /* Darker shade for better contrast */
      }
      /* Ensure clickable elements have appropriate sizing for mobile */
      @media (max-width: 768px) {
        button, .button, [role="button"], a {
          min-height: 44px;
          min-width: 44px;
        }
      }
    `;
    document.head.appendChild(style);

    // 2. Skip to content link for keyboard users
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.className = 'sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-50 bg-white dark:bg-gray-800 p-2 rounded shadow';
    skipLink.textContent = t('Preskočiť na obsah', 'Skip to content');
    document.body.prepend(skipLink);

    // 3. Ensure main content area is properly identified for screen readers
    const mainContent = document.getElementById('root')?.firstElementChild;
    if (mainContent) {
      mainContent.setAttribute('id', 'main-content');
      mainContent.setAttribute('role', 'main');
      mainContent.setAttribute('tabindex', '-1');
    }

    // 4. Enhance keyboard navigation
    document.addEventListener('keydown', handleKeyboardNavigation);

    // Cleanup function
    return () => {
      document.head.removeChild(style);
      if (document.body.firstChild === skipLink) {
        document.body.removeChild(skipLink);
      }
      document.removeEventListener('keydown', handleKeyboardNavigation);
    };
  }, [t]);

  // Keyboard navigation handler for accessibility shortcuts
  const handleKeyboardNavigation = (event: KeyboardEvent) => {
    // Alt+1: Skip to main content
    if (event.altKey && event.key === '1') {
      event.preventDefault();
      const mainContent = document.getElementById('main-content');
      if (mainContent) {
        mainContent.focus();
        mainContent.scrollIntoView({ behavior: 'smooth' });
      }
    }
    
    // Alt+0: Open accessibility menu (could be expanded in the future)
    if (event.altKey && event.key === '0') {
      event.preventDefault();
      // This could trigger an accessibility menu in the future
      console.log('Accessibility menu shortcut pressed');
    }
  };

  // This component doesn't render anything visible
  return null;
}