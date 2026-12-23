import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';

import { LanguageSwitcher } from '@/components/language-switcher';

export default function Index() {
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t('home.title')}</Text>
      <Text>{t('home.description')}</Text>
      <LanguageSwitcher />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, padding: 24 },
  title: { fontSize: 28, fontWeight: '600' },
});
