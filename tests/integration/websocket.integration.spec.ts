/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, it, expect, vi, beforeEach } from "vitest";
import { setActivePinia, createPinia } from "pinia";
import { useWebSocketStore } from "../../src/stores/websocket.store";
import { wsService } from "../../src/services/websocket.service";

// Mock global WebSocket
class MockWebSocket {
  onopen: any;
  onmessage: any;
  onclose: any;
  onerror: any;
  readyState: number = 0; // CONNECTING
  url: string;

  constructor(url: string) {
    this.url = url;
    setTimeout(() => {
      this.readyState = 1; // OPEN
      if (this.onopen) this.onopen();
    }, 10);
  }

  send = vi.fn();
  close() {
    this.readyState = 3; // CLOSED
    if (this.onclose) this.onclose();
  }
}

global.WebSocket = MockWebSocket as any;

describe("WebSocket Integration", () => {
  beforeEach(() => {
    setActivePinia(createPinia());
    wsService.disconnect();
  });

  it("整合測試: 提供可動態設定 Endpoint 的 WebSocket 連線實作，且收到訊息能分發到對應 Callback", async () => {
    const store = useWebSocketStore();
    store.initService();

    const mockComponentCallback1 = vi.fn();
    const mockComponentCallback2 = vi.fn();

    // 註冊兩個元件的 Callback
    store.registerCallback("componentA", mockComponentCallback1);
    store.registerCallback("componentB", mockComponentCallback2);

    // 設定連線端點
    wsService.setEndpoint("ws://integration-test");
    wsService.connect();

    // 等待連線建立
    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(wsService.connected).toBe(true);

    // 模擬收到 WebSocket 訊息
    const wsInstance = (wsService as any).ws;
    wsInstance.onmessage({
      data: JSON.stringify({ event: "data_update", payload: 123 }),
    });

    // 驗證分發機制
    expect(mockComponentCallback1).toHaveBeenCalledWith({
      event: "data_update",
      payload: 123,
    });
    expect(mockComponentCallback2).toHaveBeenCalledWith({
      event: "data_update",
      payload: 123,
    });

    // 反註冊 componentA
    store.unregisterCallback("componentA");

    // 再次模擬收到訊息
    wsInstance.onmessage({
      data: JSON.stringify({ event: "data_update", payload: 456 }),
    });

    // componentA 不應該再次被呼叫
    expect(mockComponentCallback1).toHaveBeenCalledTimes(1);
    // componentB 應該被呼叫兩次
    expect(mockComponentCallback2).toHaveBeenCalledTimes(2);
    expect(mockComponentCallback2).toHaveBeenCalledWith({
      event: "data_update",
      payload: 456,
    });
  });
});
