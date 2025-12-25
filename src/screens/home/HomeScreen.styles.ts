import { StyleSheet, Dimensions } from 'react-native';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../../theme/Colors';

const { width } = Dimensions.get('window');
export const CARD_WIDTH = (width - Spacing.sm * 6) / 2;

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.lg,
    backgroundColor: Colors.surface,
    ...Shadows.sm,
  },
  headerLeft: {
    width: 80,
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 80,
    justifyContent: 'flex-end',
    gap: Spacing.sm,
  },
  headerTitle: {
    ...Typography.h2,
    color: Colors.textPrimary,
  },
  iconButton: {
    padding: Spacing.sm,
  },
  settingsIcon: {
    fontSize: 24,
  },
  cartIconContainer: {
    position: 'relative',
  },
  cartIcon: {
    fontSize: 28,
  },
  cartBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: Colors.error,
    borderRadius: BorderRadius.full,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
    borderWidth: 2,
    borderColor: Colors.surface,
  },
  cartBadgeText: {
    ...Typography.small,
    color: Colors.textInverse,
    fontWeight: '700',
  },
  listContent: {
    padding: Spacing.sm,
    paddingBottom: Spacing.xl,
  },
  cardContainer: {
    width: CARD_WIDTH,
    margin: Spacing.sm,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    ...Shadows.md,
  },
  cardAdded: {
    borderWidth: 2,
    borderColor: Colors.success,
  },
  imageContainer: {
    width: '100%',
    height: CARD_WIDTH * 0.75,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imagePlaceholder: {
    ...Typography.h3,
    color: Colors.textInverse,
    fontWeight: '700',
  },
  addedBadge: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
    backgroundColor: Colors.success,
    borderRadius: BorderRadius.full,
    width: 28,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.sm,
  },
  addedBadgeText: {
    color: Colors.textInverse,
    fontSize: 16,
    fontWeight: '700',
  },
  cardContent: {
    padding: Spacing.md,
  },
  productName: {
    ...Typography.bodyBold,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
    minHeight: 40,
  },
  productPrice: {
    ...Typography.h3,
    color: Colors.primary,
    fontWeight: '700',
  },
  button: {
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.md,
    paddingVertical: Spacing.sm + 2,
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.md,
    ...Shadows.sm,
  },
  buttonAdded: {
    backgroundColor: Colors.success,
  },
  buttonText: {
    ...Typography.captionBold,
    color: Colors.textInverse,
    textAlign: 'center',
  },
  buttonTextAdded: {
    color: Colors.textInverse,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    width: '80%',
    maxWidth: 400,
    ...Shadows.lg,
  },
  modalTitle: {
    ...Typography.h3,
    color: Colors.textPrimary,
    marginBottom: Spacing.lg,
    textAlign: 'center',
  },
  languageOptions: {
    gap: Spacing.md,
  },
  languageOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 2,
    borderColor: Colors.border,
    backgroundColor: Colors.background,
  },
  languageOptionSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primaryLight + '20',
  },
  languageOptionText: {
    ...Typography.bodyBold,
    color: Colors.textPrimary,
  },
  languageOptionTextSelected: {
    color: Colors.primary,
  },
  checkmark: {
    ...Typography.bodyBold,
    color: Colors.primary,
    fontSize: 20,
  },
});

