import { describe, it, expect, beforeEach } from 'vitest';
import { useCart } from '../../src/domain/cart/composables/useCart';

describe('useCart composable', () => {
  let cart: ReturnType<typeof useCart>;

  beforeEach(() => {
    cart = useCart();
    cart.clearCart();
  });

  it('should initialize with empty cart', () => {
    expect(cart.items.value).toEqual([]);
    expect(cart.totalPrice.value).toBe(0);
    expect(cart.totalQuantity.value).toBe(0);
  });

  it('should add a new item to cart', () => {
    cart.addItem({
      id: '1',
      productId: 'p1',
      name: 'Test Product',
      price: 100,
      quantity: 1,
    });

    expect(cart.items.value.length).toBe(1);
    expect(cart.totalPrice.value).toBe(100);
    expect(cart.totalQuantity.value).toBe(1);
  });

  it('should increase quantity when adding the same item', () => {
    const item = {
      id: '1',
      productId: 'p1',
      name: 'Test Product',
      price: 100,
      quantity: 1,
    };

    cart.addItem(item);
    cart.addItem(item);

    expect(cart.items.value.length).toBe(1);
    expect(cart.items.value[0].quantity).toBe(2);
    expect(cart.totalPrice.value).toBe(200);
    expect(cart.totalQuantity.value).toBe(2);
  });

  it('should remove an item from cart', () => {
    cart.addItem({
      id: '1',
      productId: 'p1',
      name: 'Test Product',
      price: 100,
      quantity: 1,
    });
    cart.addItem({
      id: '2',
      productId: 'p2',
      name: 'Test Product 2',
      price: 200,
      quantity: 1,
    });

    cart.removeItem('1');

    expect(cart.items.value.length).toBe(1);
    expect(cart.items.value[0].id).toBe('2');
  });

  it('should update item quantity', () => {
    cart.addItem({
      id: '1',
      productId: 'p1',
      name: 'Test Product',
      price: 100,
      quantity: 1,
    });

    cart.updateQuantity('1', 5);

    expect(cart.items.value[0].quantity).toBe(5);
    expect(cart.totalPrice.value).toBe(500);
  });

  it('should remove item if quantity updated to 0', () => {
    cart.addItem({
      id: '1',
      productId: 'p1',
      name: 'Test Product',
      price: 100,
      quantity: 1,
    });

    cart.updateQuantity('1', 0);

    expect(cart.items.value.length).toBe(0);
  });
});
