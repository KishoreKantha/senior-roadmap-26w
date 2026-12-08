// Exercise 1 (worked example)
export function blockScopeDemo() {
    if (true) {
        var a = 'var';
        let b = 'let';
    }
    return [typeof a, typeof b];
}

// Exercise 2: reading too early
export function readVarEarly() {
    try {
        const value = x;
        var x = 5;
        return value;
    } catch (e) {
        return e.name;
    }
}

export function readLetEarly() {
    try {
        const value = y;
        let y = 5;
        return value;
    } catch (e) {
        return e.name;
    }
}

// Exercise 3: shadowing
let level = 'module';
export function getModuleLevel() { return level; }

export function shadow() {
    const log = [];
    let level = 'function';
    {
        let level = 'block';
        log.push(level);
    }
    log.push(level);
    return log;
}