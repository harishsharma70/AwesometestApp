import AsyncStorage from '@react-native-async-storage/async-storage';
import { Language } from './translations';

const LANGUAGE_KEY = 'APP_LANGUAGE';

class LanguageService {
  private currentLanguage: Language = 'English';

  async init() {
    const saved = await AsyncStorage.getItem(LANGUAGE_KEY);
    if (saved === 'English' || saved === 'Arabic') {
      this.currentLanguage = saved;
    }
  }

  getLanguage(): Language {
    return this.currentLanguage;
  }

  async setLanguage(lang: Language) {
    this.currentLanguage = lang;
    await AsyncStorage.setItem(LANGUAGE_KEY, lang);
  }
}

export const languageService = new LanguageService();

