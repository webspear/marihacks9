export function unwrap<T>(x: T): NonNullable<T> {
    if (x == null) {
        throw new Error('Tried to unwrap null value');
    }
    return x;
}

export function assert(condition: boolean): asserts condition {
    if (!condition) throw new Error('Assertion failed');
}

export function assertType<T>(t: new (...args: any[]) => T, x: any): T {
    if (!(x instanceof t)) {
        console.error('Type assertion failed', t, x);
        throw new Error();
    }
    return x;
}

// Math functions

export function lerp(a: number, b: number, t: number): number {
    return a * (1 - t) + b * t;
}
export function damp(a: number, b: number, lambda: number, dt: number): number {
    const t = 1 - Math.exp(-lambda * dt);
    return a * (1 - t) + b * t;
}
