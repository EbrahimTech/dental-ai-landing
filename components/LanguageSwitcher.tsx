'use client';
import { usePathname } from 'next/navigation';

export function LanguageSwitcher({ locale }: { locale: 'ar'|'en' }) {
  const pathname = usePathname();
  const target = locale === 'ar' ? pathname.replace('/ar', '/en') : pathname.replace('/en', '/ar');
  return (
    <a href={target} className="px-3 py-2 rounded-xl border border-black/10 hover:bg-black/5 text-sm">
      {locale === 'ar' ? 'EN' : 'AR'}
    </a>
  );
}
