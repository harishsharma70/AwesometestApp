import AsyncStorage from '@react-native-async-storage/async-storage';

export type CartItem = {
  id: number;
  name: string;
  price: number;
};

type Subscriber = (items: CartItem[]) => void;

class CartService {
  private items: CartItem[] = [];
  private subs: Subscriber[] = [];
  private KEY = 'CART_ITEMS';

  async init() {
    const data = await AsyncStorage.getItem(this.KEY);
    this.items = data ? JSON.parse(data) : [];
  }

  subscribe(cb: Subscriber) {
    this.subs.push(cb);
    cb(this.items);
    return () => {
      this.subs = this.subs.filter(s => s !== cb);
    };
  }

  private notify() {
    this.subs.forEach(cb => cb(this.items));
  }

  async persist() {
    await AsyncStorage.setItem(this.KEY, JSON.stringify(this.items));
  }

  async add(item: CartItem) {
    if (!this.items.find(i => i.id === item.id)) {
      this.items.push(item);
      await this.persist();
      this.notify();
    }
  }

  async remove(id: number) {
    this.items = this.items.filter(i => i.id !== id);
    await this.persist();
    this.notify();
  }

  getCount() {
    return this.items.length;
  }

  getItems(): CartItem[] {
    return [...this.items];
  }
}

export const cartService = new CartService();
