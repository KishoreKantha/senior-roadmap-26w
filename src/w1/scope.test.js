import { describe, it, expect } from "vitest";
import { blockScopeDemo, readVarEarly, readLetEarly, shadow, getModuleLevel } from "./scope";

describe('scope', () => {
    it('var leaks out of a block, let does not', () => {
        expect(blockScopeDemo()).toEqual(['string', 'undefined']);
    });

    // In readVarEarly x is assigned before code runs but hoisting is done so var will be get memory with undifined so value will be undefined even after code run it not change.
    it('test readVarEarly(). What should it return?', () => {
        expect(readVarEarly()).toBe(undefined)
    });

    // here it will throw refrenece error beacause let value used before code run but hoisting is done
    it('test readLetEarly(). What should it return?', () => {
        expect(readLetEarly()).toBe("ReferenceError")
    });

    // in the first push it will push block level value then after function level value
    it('test shadow(). What array comes back?', () => {
        expect(shadow()).toEqual(["block", "function"]);
    });

    // shadow run will not affect global let value beacuse shadow have own function let with name so it consider function level only
    it('test that getModuleLevel() is still module after calling shadow()', () => {
        expect(getModuleLevel()).toBe("module")
    });
});