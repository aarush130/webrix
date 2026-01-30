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

import {useEffect, useRef} from 'react';
import {readResizeObserverEntry} from 'utility/rect';
import {ResizeObserver as NativeResizeObserver} from 'utility/mocks';
import {noop} from 'utility/memory';

/**
 * A hook that observes an element for resize events and calls a callback with the new dimensions.
 *
 * @param {React.RefObject} ref - A ref to the element to observe
 * @param {Function} [onResize=noop] - Callback called with {width, height} on resize
 */
const useResizeObserver = (ref, onResize = noop) => {
    const callbackRef = useRef(onResize);
    
    // Keep callback ref up to date
    useEffect(() => {
        callbackRef.current = onResize;
    }, [onResize]);

    useEffect(() => {
        const observer = new NativeResizeObserver(entries => {
            callbackRef.current(readResizeObserverEntry(entries[0]));
        });
        
        if (ref.current) {
            observer.observe(ref.current);
        }
        
        return () => observer.disconnect();
    }, [ref]);
};

export default useResizeObserver;
