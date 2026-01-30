import React, {useRef} from 'react';
import {act} from 'react-dom/test-utils';
import {mount} from 'enzyme';
import useResizeObserver, {__RewireAPI__ as rewireAPI} from './useResizeObserver';

const Elem = ({onResize}) => {
    const ref = useRef();
    useResizeObserver(ref, onResize);
    return <div ref={ref}>Test</div>;
};

describe('useResizeObserver()', () => {
    let observed = 0, disconnected = 0;

    beforeAll(() => {
        rewireAPI.__Rewire__('NativeResizeObserver', class {
            constructor() {}
            disconnect = () => disconnected++;
            observe = () => observed++;
        });
    });

    beforeEach(() => {
        observed = 0;
        disconnected = 0;
    });

    afterAll(() => {
        rewireAPI.__ResetDependency__('NativeResizeObserver');
    });

    it('Should observe the element', () => {
        const onResize = jest.fn();
        mount(<Elem onResize={onResize}/>);

        expect(observed).toEqual(1);
        expect(disconnected).toEqual(0);
    });

    it('Should disconnect on unmount', () => {
        const onResize = jest.fn();
        const wrapper = mount(<Elem onResize={onResize}/>);

        expect(disconnected).toEqual(0);
        act(() => {wrapper.unmount()});
        expect(disconnected).toEqual(1);
    });

    it('Should work without callback', () => {
        const wrapper = mount(<Elem/>);
        expect(observed).toEqual(1);
        act(() => {wrapper.unmount()});
        expect(disconnected).toEqual(1);
    });
});
