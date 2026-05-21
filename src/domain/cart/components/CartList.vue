<template>
  <div class="cart-container">
    <h2>購物車</h2>
    <div v-if="items.length === 0" class="empty-cart">購物車目前沒有商品。</div>
    <div v-else>
      <div class="cart-items">
        <CartItem
          v-for="item in paginatedItems"
          :key="item.id"
          :item="item"
          @update-quantity="updateQuantity"
          @remove="removeItem"
        />
      </div>
      <div class="cart-summary">
        <p>
          總數量: <strong>{{ totalQuantity }}</strong>
        </p>
        <p>
          總金額: <strong>${{ totalPrice }}</strong>
        </p>
      </div>
      <BasePagination
        v-if="items.length > pageSize"
        v-model:current-page="currentPage"
        :total-items="items.length"
        :page-size="pageSize"
      />
    </div>
    <!-- 測試用：模擬加入商品 -->
    <div class="mock-actions">
      <button @click="addMockItem">新增測試商品</button>
      <button v-if="items.length > 0" @click="clearCart" class="clear-btn">
        清空購物車
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import { useCart } from "../composables/useCart";
import CartItem from "./CartItem.vue";
import BasePagination from "../../../components/UI/BasePagination.vue";

const {
  items,
  totalPrice,
  totalQuantity,
  addItem,
  removeItem,
  updateQuantity,
  clearCart,
} = useCart();

const currentPage = ref(1);
const pageSize = 5;

const paginatedItems = computed(() => {
  const start = (currentPage.value - 1) * pageSize;
  const end = start + pageSize;
  return items.value.slice(start, end);
});

// Mock data generator
const addMockItem = () => {
  const randomId = Math.floor(Math.random() * 1000).toString();
  addItem({
    id: `item-${randomId}`,
    productId: `prod-${randomId}`,
    name: `測試商品 ${randomId}`,
    price: Math.floor(Math.random() * 900) + 100,
    quantity: 1,
  });
};
</script>

<style scoped>
.cart-container {
  max-width: 600px;
  margin: 0 auto;
  padding: 1.5rem;
  background: #f9f9f9;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.empty-cart {
  padding: 2rem;
  text-align: center;
  color: #666;
  background: #fff;
  border-radius: 4px;
}

.cart-items {
  background: #fff;
  border-radius: 4px;
  margin-bottom: 1rem;
}

.cart-summary {
  display: flex;
  justify-content: space-between;
  padding: 1rem;
  background: #fff;
  border-radius: 4px;
  margin-bottom: 1rem;
  font-size: 1.1rem;
}

.mock-actions {
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
  justify-content: center;
}

.mock-actions button {
  padding: 0.5rem 1rem;
  border: none;
  background: #4caf50;
  color: white;
  border-radius: 4px;
  cursor: pointer;
}

.mock-actions .clear-btn {
  background: #9e9e9e;
}
</style>
