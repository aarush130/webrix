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

import {useState, useRef, useEffect, useCallback} from 'react';
import {readResizeObserverEntry} from 'utility/rect';
import {ResizeObserver} from 'utility/mocks';

/**
 * A hook that observes the dimensions of an element and returns its width and height.
 * Optionally accepts a callback that will be called whenever the dimensions change.
 *
 * @param {React.RefObject} ref - A ref to the element to observe
 * @param {Function} [onResize] - Optional callback called with dimensions on resize
 * @returns {{width: number, height: number}} The current dimensions
 */
export default (ref, onResize) => {
    const [dimensions, setDimensions] = useState({width: 0, height: 0});
    
    const handleResize = useCallback((entries) => {
        const newDimensions = readResizeObserverEntry(entries[0]);
        setDimensions(newDimensions);
        if (typeof onResize === 'function') {
            onResize(newDimensions);
        }
    }, [onResize]);

    const observer = useRef(null);
    
    useEffect(() => {
        observer.current = new ResizeObserver(handleResize);
        const {current: obs} = observer;
        if (ref.current) {
            obs.observe(ref.current);
        }
        return () => obs.disconnect();
    }, [ref, handleResize]);
    
    return dimensions;
};
