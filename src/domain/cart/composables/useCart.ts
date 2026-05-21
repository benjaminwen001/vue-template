import { ref, computed } from "vue";
import type { CartItemType } from "../types";

/**
 * 購物車邏輯處理
 */
export function useCart() {
  const items = ref<CartItemType[]>([]);

  /**
   * 購物車總金額
   */
  const totalPrice = computed(() => {
    return items.value.reduce(
      (total, item) => total + item.price * item.quantity,
      0,
    );
  });

  /**
   * 購物車總商品數
   */
  const totalQuantity = computed(() => {
    return items.value.reduce((total, item) => total + item.quantity, 0);
  });

  /**
   * 加入商品至購物車
   * @param newItem 商品資料
   */
  const addItem = (newItem: CartItemType) => {
    const existingItem = items.value.find((item) => item.id === newItem.id);
    if (existingItem) {
      existingItem.quantity += newItem.quantity;
    } else {
      items.value.push({ ...newItem });
    }
  };

  /**
   * 移除購物車商品
   * @param id 商品ID
   */
  const removeItem = (id: string) => {
    items.value = items.value.filter((item) => item.id !== id);
  };

  /**
   * 更新購物車商品數量
   * @param id 商品ID
   * @param quantity 新數量
   */
  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(id);
      return;
    }
    const item = items.value.find((item) => item.id === id);
    if (item) {
      item.quantity = quantity;
    }
  };

  /**
   * 清空購物車
   */
  const clearCart = () => {
    items.value = [];
  };

  return {
    items,
    totalPrice,
    totalQuantity,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
  };
}
