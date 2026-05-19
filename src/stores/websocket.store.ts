/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unused-vars */
import { defineStore } from 'pinia';
import { wsService } from '../services/websocket.service';

/**
 * 全域 WebSocket Callback 管理模組
 * 負責維護 Component 註冊的 callback 函式，收到訊息時進行分發。
 */
export const useWebSocketStore = defineStore('websocket', {
  state: () => ({
    // 使用 Map 存放 callback，避免將大量資料存入 store state 中
    callbacks: new Map<string, (data: any) => any>(),
    isServiceInitialized: false
  }),
  actions: {
    /**
     * 初始化 WebSocket 服務並設定 onMessage 邏輯
     */
    initService() {
      if (this.isServiceInitialized) return;
      
      wsService.onMessage((data: any) => {
        // 收到訊息時，觸發所有註冊的 callbacks
        this.callbacks.forEach((cb) => {
          cb(data);
        });
      });
      this.isServiceInitialized = true;
    },

    /**
     * 註冊回呼函式
     * @param key 用於識別的唯一鍵值 (例如 Component Name + ID)
     * @param callback 接值的函式
     */
    registerCallback(key: string, callback: (data: any) => any) {
      this.callbacks.set(key, callback);
    },

    /**
     * 取消註冊回呼函式
     * @param key 用於識別的唯一鍵值
     */
    unregisterCallback(key: string) {
      this.callbacks.delete(key);
    },

    /**
     * 觸發特定分發邏輯 (主要供測試與內部使用)
     * @param data 要分發的資料
     */
    dispatch(data: any) {
       this.callbacks.forEach((cb) => {
          cb(data);
       });
    }
  }
});
