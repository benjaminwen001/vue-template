<script setup lang="ts">
// 1. 嚴謹定義後端回傳或動態產生的路由選單結構
interface MenuItem {
  path: string;
  name?: string;
  component?: string;
  meta?: {
    title?: string;
    icon?: string;
    [key: string]: any; // 預留如 permissionBit 等自訂擴充欄位
  };
  children?: MenuItem[];
}

// 將 MenuData 定義為 MenuItem 的陣列
type MenuData = MenuItem[];

const props = withDefaults(
  defineProps<{
    /** 指定要渲染的選單資料陣列 */
    menuItems?: MenuData;
  }>(),
  {
    // 2 & 3. Key 名稱必須對應 'menuItems'，且陣列預設值必須使用 () => []
    menuItems: () => [],
  },
);

// 使用
</script>

<template>
  <ion-accordion-group
    class="theme"
    :multiple="true"
    :value="['first', 'second', 'third']"
  >
    <ion-accordion value="first" toggle-icon-slot="start">
      <ion-item slot="header" color="light">
        <ion-label>First Accordion</ion-label>
      </ion-item>
      <div class="ion-padding" slot="content">First Content</div>
    </ion-accordion>
    <ion-accordion value="second" toggle-icon-slot="start">
      <ion-item slot="header" color="light">
        <ion-label>Second Accordion</ion-label>
      </ion-item>
      <div class="ion-padding" slot="content">Second Content</div>
    </ion-accordion>
    <ion-accordion value="third" toggle-icon-slot="start">
      <ion-item slot="header" color="light">
        <ion-label>Third Accordion</ion-label>
      </ion-item>
      <div class="ion-padding" slot="content">Third Content</div>
    </ion-accordion>
  </ion-accordion-group>
  <!--  navigation 區域 -->
</template>

<style scoped>
.theme > ** {
  @include use-theme {
    --background: #{t(bg-color)};
    --color: #{t(text-color)};
  }
  background-color: var(--background);
  color: var(--color);
  border-bottom: t(border-color);
}
</style>
