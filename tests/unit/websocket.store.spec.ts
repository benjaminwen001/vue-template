import { describe, it, expect, beforeEach, vi } from 'vitest';
import { setActivePinia, createPinia } from 'pinia';
import { useWebSocketStore } from '../../src/stores/websocket.store';

describe('WebSocket Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  it('should register and unregister callbacks', () => {
    const store = useWebSocketStore();
    const mockCallback = vi.fn();
    
    store.registerCallback('comp1', mockCallback);
    expect(store.callbacks.has('comp1')).toBe(true);
    expect(store.callbacks.get('comp1')).toBe(mockCallback);
    
    store.unregisterCallback('comp1');
    expect(store.callbacks.has('comp1')).toBe(false);
  });

  it('should dispatch data to all registered callbacks', () => {
    const store = useWebSocketStore();
    const cb1 = vi.fn();
    const cb2 = vi.fn();
    
    store.registerCallback('comp1', cb1);
    store.registerCallback('comp2', cb2);
    
    store.dispatch({ msg: 'test' });
    
    expect(cb1).toHaveBeenCalledWith({ msg: 'test' });
    expect(cb2).toHaveBeenCalledWith({ msg: 'test' });
  });
});
