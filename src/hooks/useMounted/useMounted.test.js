import React from 'react';
import {act} from 'react-dom/test-utils';
import {mount} from 'enzyme';
import {useMounted, useUnmounted} from './useMounted';

describe('useMounted()', () => {
    it('Should return the previous value', () => {
        const Elem = () => {
            const mounted = useMounted();
            return (
                <div className={`${mounted.current ? '' : 'un'}mounted`}/>
            );
        };
        const wrapper = mount(<Elem/>);
        expect(wrapper.find('.unmounted').length).toEqual(1);
        expect(wrapper.find('.mounted').length).toEqual(0);

        act(() => {
            wrapper.setProps({foo: 'bar'}); // Force an update...
        });

        expect(wrapper.find('.mounted').length).toEqual(1);
        expect(wrapper.find('.unmounted').length).toEqual(0);
    });

    it('Should track mounted state in async callbacks', done => {
        let mountedRef;
        const Elem = () => {
            mountedRef = useMounted();
            return <div/>;
        };
        const wrapper = mount(<Elem/>);
        expect(mountedRef.current).toBe(true);
        wrapper.unmount();
        // After unmount, the ref should be false
        setTimeout(() => {
            expect(mountedRef.current).toBe(false);
            done();
        }, 0);
    });
});

describe('useUnmounted()', () => {
    it('Should return the previous value', () => {
        const Elem = () => {
            const unmounted = useUnmounted();
            return (
                <div className={`${unmounted.current ? 'un' : ''}mounted`}/>
            );
        };
        const wrapper = mount(<Elem/>);
        expect(wrapper.find('.unmounted').length).toEqual(0);
        expect(wrapper.find('.mounted').length).toEqual(1);
        wrapper.setProps({foo: 'bar'}); // Force an update...
        expect(wrapper.find('.mounted').length).toEqual(1);
        expect(wrapper.find('.unmounted').length).toEqual(0);
    });

    it('Should track unmounted state in async callbacks', done => {
        let unmountedRef;
        const Elem = () => {
            unmountedRef = useUnmounted();
            return <div/>;
        };
        const wrapper = mount(<Elem/>);
        expect(unmountedRef.current).toBe(false);
        wrapper.unmount();
        // After unmount, the ref should be true
        setTimeout(() => {
            expect(unmountedRef.current).toBe(true);
            done();
        }, 0);
    });
});
