import AsyncStorage from '@react-native-async-storage/async-storage';
import { getLocales } from 'expo-localization';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { Platform } from 'react-native';

import en from './locales/eng/translation.json';
import uk from './locales/ukr/translation.json';

export const LANGUAGES = ['uk', 'en'] as const;
export type Language = (typeof LANGUAGES)[number];

const STORAGE_KEY = 'app-language';

const isLanguage = (value: unknown): value is Language => LANGUAGES.includes(value as Language);

function getDeviceLanguage(): Language {
  const code = getLocales()[0]?.languageCode;
  return isLanguage(code) ? code : 'en';
}

i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, uk: { translation: uk } },
  // On web the first render must match the server one, so it starts with 'en'.
  lng: Platform.OS === 'web' ? 'en' : getDeviceLanguage(),
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
});

/** Applies the saved language (or the device one). Call once after the app mounts. */
export async function restoreLanguage() {
  let saved: string | null = null;
  try {
    saved = await AsyncStorage.getItem(STORAGE_KEY);
  } catch {
    // Storage is unavailable: use the device language.
  }
  await i18n.changeLanguage(isLanguage(saved) ? saved : getDeviceLanguage());
}

export async function setLanguage(language: Language) {
  await i18n.changeLanguage(language);
  try {
    await AsyncStorage.setItem(STORAGE_KEY, language);
  } catch {
    // The choice still applies until the app restarts.
  }
}

export default i18n;
