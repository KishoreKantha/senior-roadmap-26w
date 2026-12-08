import { describe, it, expect } from 'vitest';

describe('Hoisting', () => {
    it('function declaration can be called before its line', () => {
        const result = sayHello();          // called BEFORE the declaration
        function sayHello() { return 'hello'; }
        expect(result).toBe('hello');
    });

    it('reading let before its line throws ReferenceError (TDZ)', () => {
        const readTooEarly = () => {
            const value = x;                  // x is in the TDZ here
            let x = 5;
            return value;
        };
        expect(readTooEarly).toThrow(ReferenceError);
    });
});