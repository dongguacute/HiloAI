import { useTranslation } from 'react-i18next';

export default function Home() {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh]">
      <h1 className="text-4xl font-bold mb-4">{t('Welcome')}</h1>
      <p className="text-xl">{t('Home')}</p>
    </div>
  );
}
