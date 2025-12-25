import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  Modal,
} from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { PRODUCTS } from '../../data/products';
import { Product } from '../../types/product';
import { cartService } from '../../services/cartService';
import { languageService } from '../../utils/languageService';
import { getTranslations, getProductName, Language } from '../../utils/translations';
import { styles, CARD_WIDTH } from './HomeScreen.styles';

type RootStackParamList = {
  Home: undefined;
  Cart: undefined;
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const HomeScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const [added, setAdded] = useState<Set<number>>(new Set());
  const [cartCount, setCartCount] = useState(0);
  const [showSettings, setShowSettings] = useState(false);
  const [language, setLanguage] = useState<Language>('English');
  const t = getTranslations(language);

  useEffect(() => {
    (async () => {
      await cartService.init();
      await languageService.init();
      setLanguage(languageService.getLanguage());
    })();
  }, []);

  useEffect(() => {
    const unsub = cartService.subscribe(items => {
      setAdded(new Set(items.map(i => i.id)));
      setCartCount(items.length);
    });
    return unsub;
  }, []);

  useFocusEffect(
    React.useCallback(() => {
      const items = cartService.getItems();
      setAdded(new Set(items.map(i => i.id)));
      setCartCount(items.length);
    }, [])
  );

  const addToCart = (product: Product) => {
    cartService.add({ id: product.id, name: product.name, price: product.price });
  };

  const formatPrice = (price: number) => `$${price.toFixed(2)}`;

  const getColor = (id: number) => {
    const colors = ['#667EEA', '#F093FB', '#4FACFE', '#43E97B', '#FA709A', '#30CFD0', '#A8EDEA', '#FF9A9E'];
    return colors[id % colors.length];
  };

  const infiniteData = React.useMemo(() => {
    return Array(100).fill(null).flatMap(() => PRODUCTS);
  }, []);

  const renderItem = ({ item, index }: { item: Product; index: number }) => {
    const isFourth = index === 3;
    const isAdded = added.has(item.id);
    const color = getColor(item.id);

    return (
      <View style={styles.cardContainer}>
        <View style={[styles.card, isAdded && styles.cardAdded]}>
          <View style={[styles.imageContainer, { backgroundColor: color }]}>
            <Text style={styles.imagePlaceholder}>#{item.id}</Text>
            {isAdded && (
              <View style={styles.addedBadge}>
                <Text style={styles.addedBadgeText}>✓</Text>
              </View>
            )}
          </View>
          <View style={styles.cardContent}>
            <Text style={styles.productName} numberOfLines={2}>
              {getProductName(item.id, language)}
            </Text>
            <Text style={styles.productPrice}>{formatPrice(item.price)}</Text>
          </View>
          <TouchableOpacity
            onPress={() => addToCart(item)}
            testID={isFourth ? 'product_4_add_button' : undefined}
            accessible={isFourth}
            style={[styles.button, isAdded && styles.buttonAdded]}
            activeOpacity={0.8}
          >
            <Text style={[styles.buttonText, isAdded && styles.buttonTextAdded]}>
              {isAdded ? t.added : t.addToCart}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.headerLeft} />
          <View style={styles.headerCenter}>
            <Text style={styles.headerTitle}>{t.home}</Text>
          </View>
          <View style={styles.headerRight}>
            <TouchableOpacity
              testID="cart_icon"
              accessible
              onPress={() => navigation.navigate('Cart')}
              style={styles.iconButton}
              activeOpacity={0.7}
            >
              <View style={styles.cartIconContainer}>
                <Text style={styles.cartIcon}>🛒</Text>
                {cartCount > 0 && (
                  <View style={styles.cartBadge}>
                    <Text style={styles.cartBadgeText}>
                      {cartCount > 99 ? '99+' : cartCount}
                    </Text>
                  </View>
                )}
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              testID="settings_icon"
              accessible
              onPress={() => setShowSettings(true)}
              style={styles.iconButton}
              activeOpacity={0.7}
            >
              <Text style={styles.settingsIcon}>⚙️</Text>
            </TouchableOpacity>
          </View>
        </View>

        <FlatList
          data={infiniteData}
          renderItem={renderItem}
          numColumns={2}
          initialNumToRender={8}
          removeClippedSubviews={false}
          keyExtractor={(item, idx) => `${item.id}-${idx}`}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          extraData={added.size}
          key={`product-list-${cartCount}`}
        />

        <Modal
          visible={showSettings}
          transparent
          animationType="fade"
          onRequestClose={() => setShowSettings(false)}
        >
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPress={() => setShowSettings(false)}
          >
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>{t.language}</Text>
              <View style={styles.languageOptions}>
                <TouchableOpacity
                  style={[styles.languageOption, language === 'English' && styles.languageOptionSelected]}
                  onPress={async () => {
                    await languageService.setLanguage('English');
                    setLanguage('English');
                    setShowSettings(false);
                  }}
                >
                  <Text style={[styles.languageOptionText, language === 'English' && styles.languageOptionTextSelected]}>
                    {t.english}
                  </Text>
                  {language === 'English' && <Text style={styles.checkmark}>✓</Text>}
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.languageOption, language === 'Arabic' && styles.languageOptionSelected]}
                  onPress={async () => {
                    await languageService.setLanguage('Arabic');
                    setLanguage('Arabic');
                    setShowSettings(false);
                  }}
                >
                  <Text style={[styles.languageOptionText, language === 'Arabic' && styles.languageOptionTextSelected]}>
                    {t.arabic}
                  </Text>
                  {language === 'Arabic' && <Text style={styles.checkmark}>✓</Text>}
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        </Modal>
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;
