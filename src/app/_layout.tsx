import { Stack } from 'expo-router';
import { useEffect } from 'react';

import { restoreLanguage } from '@/i18n';

export default function RootLayout() {
  useEffect(() => {
    restoreLanguage();
  }, []);

  return <Stack />;
}
