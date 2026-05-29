/**
 * @vitest-environment jsdom
 */
import { describe, it, expect, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import BaseNotification from '@/components/UI/BaseNotification.vue';
import { IonCard, IonItem, IonAvatar, IonLabel, IonButton, IonIcon } from '@ionic/vue';

vi.mock('ionicons/icons', () => ({
  closeOutline: 'close-outline',
  imageOutline: 'image-outline'
}));

describe('BaseNotification.vue', () => {
  it('renders correctly with empty notifications', () => {
    const wrapper = mount(BaseNotification, {
      props: {
        notifications: []
      },
      global: {
        components: { IonCard, IonItem, IonAvatar, IonLabel, IonButton, IonIcon }
      }
    });
    expect(wrapper.findAll('.notification-item').length).toBe(0);
  });

  it('renders multiple notifications', () => {
    const notifications = [
      { id: '1', title: 'Test 1', message: 'Msg 1', type: 'primary' as const },
      { id: '2', title: 'Test 2', body: 'Body 2', type: 'danger' as const }
    ];
    const wrapper = mount(BaseNotification, {
      props: { notifications },
      global: {
        components: { IonCard, IonItem, IonAvatar, IonLabel, IonButton, IonIcon }
      }
    });
    const items = wrapper.findAllComponents(IonCard);
    expect(items.length).toBe(2);
    
    expect(items[0].props('color')).toBe('primary');
    expect(items[0].text()).toContain('Test 1');
    expect(items[0].text()).toContain('Msg 1');
    
    expect(items[1].props('color')).toBe('danger');
    expect(items[1].text()).toContain('Test 2');
    expect(items[1].text()).toContain('Body 2');
  });

  it('emits remove event when close button is clicked', async () => {
    const notifications = [
      { id: 'test-id', title: 'Removable', message: 'Msg' }
    ];
    const wrapper = mount(BaseNotification, {
      props: { notifications },
      global: {
        components: { IonCard, IonItem, IonAvatar, IonLabel, IonButton, IonIcon }
      }
    });
    
    const closeBtn = wrapper.find('.notification-close');
    await closeBtn.trigger('click');
    
    expect(wrapper.emitted()).toHaveProperty('remove');
    expect(wrapper.emitted('remove')?.[0]).toEqual(['test-id']);
  });

  it('renders images when provided', () => {
    const notifications = [
      { id: '1', title: 'With Image', image: 'https://example.com/img.png' }
    ];
    const wrapper = mount(BaseNotification, {
      props: { notifications },
      global: {
        components: { IonCard, IonItem, IonAvatar, IonLabel, IonButton, IonIcon }
      }
    });
    
    const img = wrapper.find('.notification-image img');
    expect(img.exists()).toBe(true);
    expect(img.attributes('src')).toBe('https://example.com/img.png');
  });
});
