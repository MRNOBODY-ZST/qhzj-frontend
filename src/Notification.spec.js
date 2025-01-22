import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils'
import Notification from '@/components/Notification.vue'
import { XMarkIcon } from '@heroicons/vue/20/solid'

describe('Notification.vue', () => {
  it('renders the notification when show is true', async () => {
    const wrapper = mount(Notification, {
      global: {
        stubs: {
          XMarkIcon: true, 
        },
      },
    })

    // 初始状态下，通知不应显示
    expect(wrapper.find('.pointer-events-auto').exists()).toBe(false)

    // 调用 showNotification 方法
    await wrapper.vm.showNotification(
      'https://example.com/avatar.jpg',
      'John Doe',
      'This is a test message',
      6000
    )

    // 检查通知是否显示,内容是否正确
    expect(wrapper.find('.pointer-events-auto').exists()).toBe(true)
    expect(wrapper.find('img').attributes('src')).toBe('https://example.com/avatar.jpg')
    expect(wrapper.find('.text-gray-900').text()).toBe('John Doe')
    expect(wrapper.find('.text-gray-500').text()).toBe('This is a test message')

    // 等待通知自动关闭
    await new Promise((resolve) => setTimeout(resolve, 6100));

    // 检查通知是否关闭
    await wrapper.vm.$nextTick();
    expect(wrapper.find('.pointer-events-auto').exists()).toBe(false);
  },10000);

  it('should close notification when close button is clicked', async () => {
    const wrapper = mount(Notification, {
      global: {
        stubs: {
          XMarkIcon: true, 
        },
      },
    });

    // 调用 showNotification 方法，显示通知
    await wrapper.vm.showNotification(
      'https://example.com/avatar.jpg',
      'John Doe',
      'This is a test message',
      6000
    );

    // 检查通知是否显示
    await wrapper.vm.$nextTick();
    expect(wrapper.find('.pointer-events-auto').exists()).toBe(true);

    // 查找关闭按钮并点击
    const closeButton = wrapper.find('button[aria-label="Close"]');
    expect(closeButton.exists()).toBe(true); 
    await closeButton.trigger('click');

    // 检查通知是否关闭
    await wrapper.vm.$nextTick();
    expect(wrapper.find('.pointer-events-auto').exists()).toBe(false);
  });
})
