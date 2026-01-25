import Link from 'next/link';
import { useRouter } from 'next/router';
import { Home, Settings } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import clsx from 'clsx';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function BottomNav() {
  const router = useRouter();
  const { t } = useTranslation();
  const { pathname } = router;
  
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    queueMicrotask(() => {
      setMounted(true);
    });
  }, []);

  const navItems = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Settings', href: '/settings', icon: Settings },
  ];

  if (!mounted) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 z-50 w-full h-auto pb-[env(safe-area-inset-bottom)] bg-white/80 dark:bg-black/80 backdrop-blur-xl border-t border-gray-200/50 dark:border-gray-800/50 shadow-lg overflow-hidden">
      <div className="grid h-16 grid-cols-2 mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className="relative inline-flex flex-col items-center justify-center group"
            >
              {isActive && (
                <motion.div
                  layoutId="bottom-nav-indicator"
                  className="absolute top-1 w-12 h-0.5 bg-blue-500 dark:bg-blue-400 rounded-full"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              
              <motion.div
                whileTap={{ scale: 0.9 }}
                className={clsx(
                  "flex flex-col items-center justify-center transition-colors duration-200",
                  isActive 
                    ? "text-blue-600 dark:text-blue-400" 
                    : "text-gray-500 dark:text-gray-400 group-hover:text-gray-700 dark:group-hover:text-gray-200"
                )}
              >
                <Icon 
                  className={clsx(
                    "w-6 h-6 mb-1 transition-transform duration-200",
                    isActive && "-translate-y-0.5"
                  )} 
                  strokeWidth={isActive ? 2.5 : 2}
                />
                <span className="text-[10px] font-medium tracking-wide">{t(item.name)}</span>
              </motion.div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
