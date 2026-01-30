/**
 * Copyright (c) 2020, Amdocs Corp.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import React, {useState, useCallback, useEffect, useRef} from 'react';
import classNames from 'classnames';
import {propTypes, defaultProps} from './Collapsible.props';
import './Collapsible.scss';

export const Collapsible = ({expanded: expandedProp, defaultExpanded, children, onTransitionEnd, onChange, ...props}) => {
    const isControlled = expandedProp !== undefined;
    const [internalExpanded, setInternalExpanded] = useState(defaultExpanded);
    const expanded = isControlled ? expandedProp : internalExpanded;
    const [{motion, height}, setState] = useState({motion: '', height: expanded ? 'auto' : 0});
    const contentRef = useRef();
    const mounted = useRef();
    const handleOnTransitionEnd = useCallback(e => {
        if (e.propertyName === 'transform') {
            setState(state => ({...state, motion: '', height: state.height ? 'auto' : 0}));
            onTransitionEnd(e);
        }
    }, [onTransitionEnd]);
    const toggle = useCallback(() => {
        if (!isControlled) { setInternalExpanded(v => { const n = !v; onChange?.(n); return n; }); }
    }, [isControlled, onChange]);
    useEffect(() => {
        mounted.current && setState({height: contentRef.current.clientHeight, motion: expanded ? 'expanding' : 'collapsing'});
        mounted.current = true;
    }, [expanded]);
    useEffect(() => { document.body.scrollTop; if (motion === 'collapsing') setState(s => ({...s, height: 0})); }, [motion]);
    const hasChildren = !!React.Children.count(children);
    return (
        <div {...props} className={classNames('collapsible', motion, {expanded: expanded && !motion}, props.className)}
            data-expanded={expanded} onClick={props.onClick || toggle}>
            {hasChildren && <div className='content-wrapper' onTransitionEnd={handleOnTransitionEnd} style={{height}}>
                <div className='content' ref={contentRef}>{children}</div>
            </div>}
        </div>
    );
};

Collapsible.propTypes = propTypes;
Collapsible.defaultProps = defaultProps;

export default Collapsible;
