/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unused-vars */
/**
 * 全域 WebSocket Base Service
 * 提供動態設定端點並建立連線的基礎機制。
 */
export class WebSocketService {
  private ws: WebSocket | null = null;
  private url: string = '';
  private onMessageCallback?: (data: any) => void;
  private isConnected: boolean = false;

  constructor() {}

  /**
   * 設定 WebSocket URL
   * @param url WebSocket 連線端點
   */
  public setEndpoint(url: string): void {
    this.url = url;
  }

  /**
   * 註冊收到訊息時的全域回呼
   * @param callback 回呼函式
   */
  public onMessage(callback: (data: any) => void): void {
    this.onMessageCallback = callback;
  }

  /**
   * 建立連線
   */
  public connect(): void {
    if (!this.url) {
      throw new Error('WebSocket URL is not set.');
    }
    
    if (this.ws && this.isConnected) {
      return;
    }

    this.ws = new WebSocket(this.url);

    this.ws.onopen = () => {
      this.isConnected = true;
    };

    this.ws.onmessage = (event) => {
      let data = event.data;
      try {
        data = JSON.parse(event.data);
      } catch (e) {
        // ignore parse error, use raw data
      }
      
      if (this.onMessageCallback) {
        this.onMessageCallback(data);
      }
    };

    this.ws.onclose = () => {
      this.isConnected = false;
      this.ws = null;
    };

    this.ws.onerror = (error) => {
      console.error('WebSocket Error:', error);
    };
  }

  /**
   * 斷開連線
   */
  public disconnect(): void {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
      this.isConnected = false;
    }
  }

  /**
   * 檢查連線狀態
   */
  public get connected(): boolean {
    return this.isConnected;
  }

  /**
   * 發送訊息
   * @param data 要發送的資料
   */
  public send(data: any): void {
    if (!this.ws || !this.isConnected) {
      throw new Error('WebSocket is not connected.');
    }
    const message = typeof data === 'string' ? data : JSON.stringify(data);
    this.ws.send(message);
  }
}

export const wsService = new WebSocketService();
