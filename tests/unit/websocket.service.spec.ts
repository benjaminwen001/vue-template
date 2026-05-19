/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unused-vars */
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { WebSocketService } from '../../src/services/websocket.service';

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

describe('WebSocketService', () => {
  let service: WebSocketService;

  beforeEach(() => {
    service = new WebSocketService();
  });

  it('should set endpoint and connect', async () => {
    service.setEndpoint('ws://localhost:8080');
    service.connect();
    
    // Wait for the mock open event
    await new Promise(resolve => setTimeout(resolve, 20));
    
    expect(service.connected).toBe(true);
  });

  it('should throw error if connecting without url', () => {
    expect(() => service.connect()).toThrow('WebSocket URL is not set.');
  });

  it('should trigger onMessage callback when message is received', async () => {
    service.setEndpoint('ws://localhost:8080');
    
    const messageCallback = vi.fn();
    service.onMessage(messageCallback);
    
    service.connect();
    await new Promise(resolve => setTimeout(resolve, 20));
    
    // Simulate incoming message
    const wsInstance = (service as any).ws;
    wsInstance.onmessage({ data: JSON.stringify({ text: 'hello' }) });
    
    expect(messageCallback).toHaveBeenCalledWith({ text: 'hello' });
  });

  it('should disconnect successfully', async () => {
    service.setEndpoint('ws://localhost:8080');
    service.connect();
    await new Promise(resolve => setTimeout(resolve, 20));
    
    expect(service.connected).toBe(true);
    service.disconnect();
    expect(service.connected).toBe(false);
  });
});
