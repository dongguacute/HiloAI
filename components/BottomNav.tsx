import Link from 'next/link';
import { useRouter } from 'next/router';
import { Home, Settings } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import clsx from 'clsx';
import { useEffect, useState } from 'react';

export default function BottomNav() {
  const router = useRouter();
  const { t } = useTranslation();
  const { pathname } = router;
  
  // Fix hydration mismatch by only rendering after mount
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const navItems = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Settings', href: '/settings', icon: Settings },
  ];

  if (!mounted) {
    return null; // or a skeleton
  }

  return (
    <div className="fixed bottom-0 left-0 z-50 w-full h-16 bg-white dark:bg-black border-t border-gray-200 dark:border-gray-800">
      <div className="grid h-full grid-cols-2 mx-auto font-medium">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "inline-flex flex-col items-center justify-center px-5 hover:bg-gray-50 dark:hover:bg-gray-900 group",
                isActive ? "text-blue-600 dark:text-blue-500" : "text-gray-500 dark:text-gray-400"
              )}
            >
              <Icon className={clsx("w-6 h-6 mb-1", isActive ? "text-blue-600 dark:text-blue-500" : "text-gray-500 dark:text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-500")} />
              <span className="text-sm">{t(item.name)}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
