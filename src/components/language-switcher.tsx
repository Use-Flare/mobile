import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { LANGUAGES, setLanguage } from '@/i18n';

const LABELS = { uk: 'Українська', en: 'English' };

export function LanguageSwitcher() {
  const { i18n } = useTranslation();

  return (
    <View style={styles.row}>
      {LANGUAGES.map((language) => {
        const selected = i18n.language === language;
        return (
          <Pressable
            key={language}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            onPress={() => setLanguage(language)}
            style={[styles.button, selected && styles.selected]}>
            <Text>{LABELS[language]}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 8 },
  button: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: 16, borderWidth: 1, borderColor: '#ccc' },
  selected: { backgroundColor: '#ddd' },
});
