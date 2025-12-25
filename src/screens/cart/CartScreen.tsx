import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { cartService, CartItem } from '../../services/cartService';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { languageService } from '../../utils/languageService';
import { getTranslations, getProductName, Language } from '../../utils/translations';
import { styles } from './CartScreen.styles';

const CartScreen = () => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [language, setLanguage] = useState<Language>('English');
  const navigation = useNavigation();
  const t = getTranslations(language);

  useEffect(() => {
    const unsub = cartService.subscribe(setItems);
    return unsub;
  }, []);

  useFocusEffect(
    React.useCallback(() => {
      const lang = languageService.getLanguage();
      setLanguage(lang);
    }, [])
  );

  const formatPrice = (price: number) => `$${price.toFixed(2)}`;

  const total = items.reduce((sum, item) => sum + item.price, 0);

  const getColor = (id: number) => {
    const colors = ['#667EEA', '#F093FB', '#4FACFE', '#43E97B', '#FA709A', '#30CFD0', '#A8EDEA', '#FF9A9E'];
    return colors[id % colors.length];
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          testID="back_button"
          accessible
          onPress={() => navigation.goBack()}
          style={styles.backIconButton}
          activeOpacity={0.7}
        >
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={styles.title} testID="cart_screen_title" accessible={true}>
            {t.cart}
          </Text>
          <Text style={styles.subtitle}>
            {items.length} {items.length === 1 ? t.item : t.items}
          </Text>
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {items.length === 0 ? (
          <View style={styles.emptyContainer}>
            <View style={styles.emptyIconContainer}>
              <Text style={styles.emptyIcon}>🛒</Text>
            </View>
            <Text style={styles.emptyTitle} testID="cart_empty_message" accessible={true}>
              {t.emptyCart}
            </Text>
            <Text style={styles.emptySubtitle}>
              {t.emptyCartSubtitle}
            </Text>
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={styles.emptyButton}
              activeOpacity={0.8}
            >
              <Text style={styles.emptyButtonText}>{t.continueShopping}</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            <View style={styles.itemsContainer}>
              {items.map(item => {
                const color = getColor(item.id);
                return (
                  <View key={item.id} style={styles.cartItem}>
                    <View style={[styles.itemColorIndicator, { backgroundColor: color }]} />
                    <View style={styles.itemContent}>
                      <Text style={styles.itemName} numberOfLines={2}>
                        {getProductName(item.id, language)}
                      </Text>
                      <Text style={styles.itemPrice}>{formatPrice(item.price)}</Text>
                    </View>
                    <TouchableOpacity
                      testID={`cart_item_delete_${item.id}`}
                      accessible
                      onPress={() => cartService.remove(item.id)}
                      style={styles.deleteButton}
                      activeOpacity={0.7}
                    >
                      <Text style={styles.deleteIcon}>✕</Text>
                    </TouchableOpacity>
                  </View>
                );
              })}
            </View>

            <View style={styles.totalContainer}>
              <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>{t.subtotal}</Text>
                <Text style={styles.totalAmount}>{formatPrice(total)}</Text>
              </View>
              <View style={styles.totalDivider} />
              <View style={styles.totalRow}>
                <Text style={styles.totalLabelBold}>{t.total}</Text>
                <Text style={styles.totalAmountBold}>{formatPrice(total)}</Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.checkoutButton}
              activeOpacity={0.8}
            >
              <Text style={styles.checkoutButtonText}>{t.checkout}</Text>
            </TouchableOpacity>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default CartScreen;
