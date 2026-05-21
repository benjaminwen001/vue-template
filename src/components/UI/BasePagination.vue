<template>
  <div class="pagination">
    <button
      class="pagination-btn"
      :disabled="currentPage === 1"
      @click="changePage(currentPage - 1)"
    >
      上一頁
    </button>
    <div class="pagination-info">
      <span>第 {{ currentPage }} 頁</span>
      <span> / </span>
      <span>共 {{ totalPages }} 頁</span>
    </div>
    <button
      class="pagination-btn"
      :disabled="currentPage === totalPages || totalPages === 0"
      @click="changePage(currentPage + 1)"
    >
      下一頁
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";

const props = defineProps<{
  currentPage: number;
  totalItems: number;
  pageSize: number;
}>();

const emit = defineEmits<{
  (e: "update:currentPage", page: number): void;
  (e: "page-change", page: number): void;
}>();

const totalPages = computed(
  () => Math.ceil(props.totalItems / props.pageSize) || 1,
);

const changePage = (page: number) => {
  if (page >= 1 && page <= totalPages.value) {
    emit("update:currentPage", page);
    emit("page-change", page);
  }
};
</script>

<style scoped>
.pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  padding: 1rem;
}

.pagination-btn {
  padding: 0.5rem 1rem;
  border: 1px solid #ddd;
  background-color: #fff;
  border-radius: 4px;
  cursor: pointer;
}

.pagination-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.pagination-info {
  font-size: 0.9rem;
  color: #666;
}
</style>
