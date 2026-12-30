import Facade from './facade';
import { Macroable } from '../macro';

/**
 * Class Gate.
 */
class Gate extends Facade {
    /**
     * Get the registered name of the component.
     *
     * @static
     * @returns {string}
     */
    static getFacadeAccessor() {
        return 'gate';
    }
}

export default Macroable(Gate);
