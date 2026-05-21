<template>
  <div class="cart-item">
    <div class="item-info">
      <h4>{{ item.name }}</h4>
      <p class="price">${{ item.price }}</p>
    </div>
    <div class="item-actions">
      <button class="qty-btn" @click="updateQty(item.quantity - 1)">-</button>
      <span class="qty">{{ item.quantity }}</span>
      <button class="qty-btn" @click="updateQty(item.quantity + 1)">+</button>
      <button class="remove-btn" @click="$emit('remove', item.id)">移除</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { CartItemType } from "../types";

const props = defineProps<{
  item: CartItemType;
}>();

const emit = defineEmits<{
  (e: "update-quantity", id: string, quantity: number): void;
  (e: "remove", id: string): void;
}>();

const updateQty = (newQty: number) => {
  emit("update-quantity", props.item.id, newQty);
};
</script>

<style scoped>
.cart-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  border-bottom: 1px solid #eee;
}

.item-info h4 {
  margin: 0 0 0.5rem 0;
}

.price {
  color: #e53935;
  margin: 0;
  font-weight: bold;
}

.item-actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.qty-btn {
  width: 28px;
  height: 28px;
  border: 1px solid #ddd;
  background: #fff;
  border-radius: 4px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.qty {
  min-width: 24px;
  text-align: center;
}

.remove-btn {
  margin-left: 1rem;
  padding: 0.25rem 0.5rem;
  background-color: #ff5252;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>
