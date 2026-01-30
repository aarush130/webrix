import React, {useState} from 'react';
import {act} from 'react-dom/test-utils';
import {mount} from 'enzyme';
import useDepEffect from './useDepEffect';

describe('useDepEffect()', () => {
    it('Should run effect on mount', () => {
        const effect = jest.fn();
        const Elem = () => {
            useDepEffect(effect, [{foo: 'bar'}]);
            return <div/>;
        };
        
        const wrapper = mount(<Elem/>);
        wrapper.update();
        expect(effect).toHaveBeenCalledTimes(1);
        wrapper.unmount();
    });

    it('Should not re-run effect when deps are deeply equal', () => {
        const effect = jest.fn();
        let forceUpdate;
        
        const Elem = () => {
            const [, setCount] = useState(0);
            forceUpdate = () => setCount(c => c + 1);
            // New object with same values on each render
            useDepEffect(effect, [{foo: 'bar'}]);
            return <div/>;
        };
        
        const wrapper = mount(<Elem/>);
        wrapper.update();
        expect(effect).toHaveBeenCalledTimes(1);
        
        // Force re-render with same deep values
        act(() => {
            forceUpdate();
        });
        wrapper.update();
        
        // Effect should not run again because values are deeply equal
        expect(effect).toHaveBeenCalledTimes(1);
        wrapper.unmount();
    });

    it('Should re-run effect when deps change', () => {
        const effect = jest.fn();
        let setDep;
        
        const Elem = () => {
            const [dep, _setDep] = useState('bar');
            setDep = _setDep;
            useDepEffect(effect, [{foo: dep}]);
            return <div/>;
        };
        
        const wrapper = mount(<Elem/>);
        wrapper.update();
        expect(effect).toHaveBeenCalledTimes(1);
        
        // Set different value
        act(() => {
            setDep('baz');
        });
        wrapper.update();
        
        // Effect should run again because values changed
        expect(effect).toHaveBeenCalledTimes(2);
        wrapper.unmount();
    });
});
