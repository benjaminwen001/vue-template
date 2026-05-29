import { describe, it, expect, beforeEach, vi } from 'vitest';
import { useEventBus } from '@/composables/useEventBus';

describe('useEventBus', () => {
  const eventBus = useEventBus();

  beforeEach(() => {
    // Clear all events before each test to ensure isolation
    eventBus.clear();
  });

  it('should register and trigger an event', () => {
    const handler = vi.fn();
    eventBus.on('test-event', handler);
    
    eventBus.emit('test-event', { id: 1 });
    
    expect(handler).toHaveBeenCalledTimes(1);
    expect(handler).toHaveBeenCalledWith({ id: 1 });
  });

  it('should support multiple listeners for the same event', () => {
    const handler1 = vi.fn();
    const handler2 = vi.fn();
    
    eventBus.on('multi-event', handler1);
    eventBus.on('multi-event', handler2);
    
    eventBus.emit('multi-event', 'data');
    
    expect(handler1).toHaveBeenCalledTimes(1);
    expect(handler1).toHaveBeenCalledWith('data');
    expect(handler2).toHaveBeenCalledTimes(1);
    expect(handler2).toHaveBeenCalledWith('data');
  });

  it('should remove a specific listener', () => {
    const handler1 = vi.fn();
    const handler2 = vi.fn();
    
    eventBus.on('remove-event', handler1);
    eventBus.on('remove-event', handler2);
    
    eventBus.off('remove-event', handler1);
    eventBus.emit('remove-event');
    
    expect(handler1).not.toHaveBeenCalled();
    expect(handler2).toHaveBeenCalledTimes(1);
  });

  it('should clear all listeners for a specific event', () => {
    const handler1 = vi.fn();
    const handler2 = vi.fn();
    
    eventBus.on('clear-specific', handler1);
    eventBus.on('clear-specific', handler2);
    
    eventBus.clear('clear-specific');
    eventBus.emit('clear-specific');
    
    expect(handler1).not.toHaveBeenCalled();
    expect(handler2).not.toHaveBeenCalled();
  });

  it('should clear all events entirely', () => {
    const handler1 = vi.fn();
    const handler2 = vi.fn();
    
    eventBus.on('event-one', handler1);
    eventBus.on('event-two', handler2);
    
    eventBus.clear();
    eventBus.emit('event-one');
    eventBus.emit('event-two');
    
    expect(handler1).not.toHaveBeenCalled();
    expect(handler2).not.toHaveBeenCalled();
  });
});
