import React from 'react';
import {act} from 'react-dom/test-utils';
import {shallow} from 'enzyme';
import {useBooleanState, useVisibilityState, useFocusabilityState} from './useBooleanState';

const Elem = ({initial, forceValue}) => {
    const {visible, show, hide, toggle} = useVisibilityState(initial);
    return (
        <div className={visible ? 'visible' : 'hidden'}>
            <div className='show' onClick={show}/>
            <div className='hide' onClick={hide}/>
            <div className='toggle' onClick={toggle}/>
            <div className='toggle-force' onClick={() => toggle(forceValue)}/>
        </div>
    );
};

describe('useVisibilityState()', () => {
    it('Should toggle visibility', () => {
        let wrapper = null;
        act(() => {wrapper = shallow(<Elem/>)});

        expect(wrapper.find('.hidden')).toHaveLength(1);
        wrapper.find('.show').simulate('click');
        expect(wrapper.find('.visible')).toHaveLength(1);
        wrapper.find('.hide').simulate('click');
        expect(wrapper.find('.hidden')).toHaveLength(1);
        wrapper.find('.toggle').simulate('click');
        expect(wrapper.find('.visible')).toHaveLength(1);
        wrapper.find('.toggle').simulate('click');
        expect(wrapper.find('.hidden')).toHaveLength(1);

        act(() => {wrapper = shallow(<Elem initial={true}/>)});
        expect(wrapper.find('.visible')).toHaveLength(1);
        wrapper.find('.hide').simulate('click');
        expect(wrapper.find('.hidden')).toHaveLength(1);
    });

    it('Should support force argument in toggle', () => {
        let wrapper = null;
        
        // Test forcing to true
        act(() => {wrapper = shallow(<Elem forceValue={true}/>)});
        expect(wrapper.find('.hidden')).toHaveLength(1);
        wrapper.find('.toggle-force').simulate('click');
        expect(wrapper.find('.visible')).toHaveLength(1);
        // Clicking again with force=true should keep it true
        wrapper.find('.toggle-force').simulate('click');
        expect(wrapper.find('.visible')).toHaveLength(1);

        // Test forcing to false
        act(() => {wrapper = shallow(<Elem initial={true} forceValue={false}/>)});
        expect(wrapper.find('.visible')).toHaveLength(1);
        wrapper.find('.toggle-force').simulate('click');
        expect(wrapper.find('.hidden')).toHaveLength(1);
        // Clicking again with force=false should keep it false
        wrapper.find('.toggle-force').simulate('click');
        expect(wrapper.find('.hidden')).toHaveLength(1);
    });
});

const FocusedElem = ({initial}) => {
    const {focused, focus, blur, toggle} = useFocusabilityState(initial);
    return (
        <div className={focused ? 'focused' : 'blurred'}>
            <div className='focus' onClick={focus}/>
            <div className='blur' onClick={blur}/>
            <div className='toggle' onClick={toggle}/>
        </div>
    );
};

describe('useFocusabilityState()', () => {
    it('Should toggle focusability', () => {
        let wrapper = null;
        act(() => {wrapper = shallow(<FocusedElem/>)});

        expect(wrapper.find('.blurred')).toHaveLength(1);
        wrapper.find('.focus').simulate('click');
        expect(wrapper.find('.focused')).toHaveLength(1);
        wrapper.find('.blur').simulate('click');
        expect(wrapper.find('.blurred')).toHaveLength(1);
        wrapper.find('.toggle').simulate('click');
        expect(wrapper.find('.focused')).toHaveLength(1);

        act(() => {wrapper = shallow(<FocusedElem initial={true}/>)});
        expect(wrapper.find('.focused')).toHaveLength(1);
        wrapper.find('.blur').simulate('click');
        expect(wrapper.find('.blurred')).toHaveLength(1);
    });
});

describe('useBooleanState()', () => {
    const BoolElem = ({forceValue}) => {
        const {value, setTrue, setFalse, toggle} = useBooleanState(false);
        return (
            <div className={value ? 'on' : 'off'}>
                <div className='set-true' onClick={setTrue}/>
                <div className='set-false' onClick={setFalse}/>
                <div className='toggle' onClick={toggle}/>
                <div className='toggle-force' onClick={() => toggle(forceValue)}/>
            </div>
        );
    };

    it('Should toggle with force argument', () => {
        let wrapper = null;
        
        act(() => {wrapper = shallow(<BoolElem forceValue={true}/>)});
        expect(wrapper.find('.off')).toHaveLength(1);
        wrapper.find('.toggle-force').simulate('click');
        expect(wrapper.find('.on')).toHaveLength(1);
        
        // Force to true again - should stay true
        wrapper.find('.toggle-force').simulate('click');
        expect(wrapper.find('.on')).toHaveLength(1);
        
        // Regular toggle should still work
        wrapper.find('.toggle').simulate('click');
        expect(wrapper.find('.off')).toHaveLength(1);
    });
});
