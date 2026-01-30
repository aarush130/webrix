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
import {isEqual} from 'utility/object';

/**
 * A useEffect hook that performs deep comparison on dependencies.
 * Unlike the standard useEffect which compares dependencies by reference,
 * this hook compares them by value, making it useful for object/array dependencies
 * that may be recreated but contain the same values.
 *
 * @param {Function} effect - The effect callback to run
 * @param {Array} deps - The dependencies array (will be deep compared)
 */
const useDepEffect = (effect, deps) => {
    const prevDeps = useRef(undefined);
    const cleanupRef = useRef();

    useEffect(() => {
        // On first render or when deps change (deep comparison)
        const isFirstRender = prevDeps.current === undefined;
        const depsChanged = isFirstRender || !isEqual(prevDeps.current, deps);
        
        if (depsChanged) {
            // Run cleanup from previous effect if it exists
            if (typeof cleanupRef.current === 'function') {
                cleanupRef.current();
            }
            
            // Run the effect and store the cleanup function
            cleanupRef.current = effect();
            prevDeps.current = deps;
        }

        // Cleanup on unmount
        return () => {
            if (typeof cleanupRef.current === 'function') {
                cleanupRef.current();
            }
        };
    }); // No deps - runs every render but only triggers effect when deep comparison fails
};

export default useDepEffect;
