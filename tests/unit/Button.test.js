import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import Button from '@/components/common/Button.vue';

describe('Button Component', () => {
    it('renders properly with default props', () => {
        const wrapper = mount(Button, {
            slots: {
                default: 'Click me',
            },
        });

        expect(wrapper.text()).toContain('Click me');
        expect(wrapper.classes()).toContain('btn');
        expect(wrapper.classes()).toContain('btn-primary');
        expect(wrapper.classes()).toContain('btn-md');
    });

    it('renders with different variants', () => {
        const wrapper = mount(Button, {
            props: {
                variant: 'secondary',
            },
            slots: {
                default: 'Secondary Button',
            },
        });

        expect(wrapper.classes()).toContain('btn-secondary');
    });

    it('renders with different sizes', () => {
        const wrapper = mount(Button, {
            props: {
                size: 'lg',
            },
            slots: {
                default: 'Large Button',
            },
        });

        expect(wrapper.classes()).toContain('btn-lg');
    });

    it('shows loading state', () => {
        const wrapper = mount(Button, {
            props: {
                loading: true,
            },
            slots: {
                default: 'Loading Button',
            },
        });

        expect(wrapper.classes()).toContain('btn-loading');
        expect(wrapper.find('.btn-spinner').exists()).toBe(true);
    });

    it('is disabled when disabled prop is true', () => {
        const wrapper = mount(Button, {
            props: {
                disabled: true,
            },
            slots: {
                default: 'Disabled Button',
            },
        });

        expect(wrapper.classes()).toContain('btn-disabled');
        expect(wrapper.attributes('disabled')).toBeDefined();
    });

    it('emits click event when clicked', async () => {
        const wrapper = mount(Button, {
            slots: {
                default: 'Click me',
            },
        });

        await wrapper.trigger('click');
        expect(wrapper.emitted()).toHaveProperty('click');
    });

    it('does not emit click when disabled', async () => {
        const wrapper = mount(Button, {
            props: {
                disabled: true,
            },
            slots: {
                default: 'Disabled Button',
            },
        });

        await wrapper.trigger('click');
        expect(wrapper.emitted('click')).toBeFalsy();
    });

    it('does not emit click when loading', async () => {
        const wrapper = mount(Button, {
            props: {
                loading: true,
            },
            slots: {
                default: 'Loading Button',
            },
        });

        await wrapper.trigger('click');
        expect(wrapper.emitted('click')).toBeFalsy();
    });
});
