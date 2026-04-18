import { assert, lerp } from './util';

/**
 * Two-component vector class.
 * Methods with capitalized names are mutating, while other methods return a copy of the vector.
 */
export class Vec2 {
    x: number;
    y: number;
    constructor(x: number, y: number) {
        this.x = x;
        this.y = y;
    }

    clone(): Vec2 {
        return new Vec2(this.x, this.y);
    }

    Set(x: number, y: number): this {
        this.x = x;
        this.y = y;
        return this;
    }

    Copy(v: Vec2): this {
        return this.Set(v.x, v.y);
    }

    Add(v: Vec2): this {
        this.x += v.x;
        this.y += v.y;
        return this;
    }

    add(v: Vec2): Vec2 {
        return this.clone().Add(v);
    }

    Sub(v: Vec2): this {
        this.x -= v.x;
        this.y -= v.y;
        return this;
    }

    sub(v: Vec2): Vec2 {
        return this.clone().Sub(v);
    }

    Mul(v: Vec2 | number): this {
        if (typeof v === 'number') {
            this.x *= v;
            this.y *= v;
            return this;
        }
        this.x *= v.x;
        this.y *= v.y;
        return this;
    }

    mul(v: Vec2 | number): Vec2 {
        return this.clone().Mul(v);
    }

    Div(v: Vec2 | number): this {
        if (typeof v === 'number') {
            this.x /= v;
            this.y /= v;
            return this;
        }
        this.x /= v.x;
        this.y /= v.y;
        return this;
    }

    div(v: Vec2 | number): Vec2 {
        return this.clone().Div(v);
    }

    dot(v: Vec2): number {
        return this.x * v.x + this.y * v.y;
    }

    cross(v: Vec2): number {
        return this.x * v.y - this.y * v.x;
    }

    len2(): number {
        return this.x * this.x + this.y * this.y;
    }

    len(): number {
        return Math.sqrt(this.x * this.x + this.y * this.y);
    }

    dist2(p: Vec2): number {
        return (this.x - p.x) ** 2 + (this.y - p.y) ** 2;
    }

    dist(p: Vec2) {
        return Math.sqrt(this.dist2(p));
    }

    Normalize(): this {
        return this.Div(this.len());
    }

    normalize(): Vec2 {
        return this.clone().Normalize();
    }

    Sign(): this {
        if (!this.isFinite()) return this;
        this.Normalize();
        if (!this.isFinite()) return this.Set(0, 0);
        return this;
    }

    sign(): Vec2 {
        return this.clone().Sign();
    }

    arg(): number {
        return Math.atan2(this.y, this.x);
    }

    Conj(): this {
        this.y = -this.y;
        return this;
    }

    conj(): Vec2 {
        return this.clone().Conj();
    }

    CMul(z: Vec2): this {
        return this.Set(this.x * z.x - this.y * z.y, this.x * z.y + this.y * z.x);
    }

    cmul(z: Vec2): Vec2 {
        return this.clone().CMul(z);
    }

    /** Shorthand for `this.CMul(z.conj())`.*/
    CMulc(z: Vec2): this {
        return this.Set(this.x * z.x + this.y * z.y, this.y * z.x - this.x * z.y);
    }

    cmulc(z: Vec2): Vec2 {
        return this.clone().CMulc(z);
    }

    Reflect(n: Vec2): this {
        return this.Sub(n.clone().Mul((2 * this.dot(n)) / n.len2()));
    }

    Project(v: Vec2): this {
        return this.Copy(v.mul(v.dot(this)));
    }

    Map(f: (component: number) => number): this {
        this.x = f(this.x);
        this.y = f(this.y);
        return this;
    }

    map(f: (component: number) => number): Vec2 {
        return this.clone().Map(f);
    }

    Map2(f: (a: number, b: number) => number, b: Vec2): this {
        this.x = f(this.x, b.x);
        this.y = f(this.y, b.y);
        return this;
    }

    map2(f: (a: number, b: number) => number, b: Vec2): Vec2 {
        return this.clone().Map2(f, b);
    }

    Lerp(b: Vec2, t: number): this {
        return this.Set(lerp(this.x, b.x, t), lerp(this.y, b.y, t));
    }

    lerp(b: Vec2, t: number): Vec2 {
        return this.clone().Lerp(b, t);
    }

    Damp(b: Vec2, lambda: number, dt: number): this {
        return this.Lerp(b, 1 - Math.exp(-lambda * dt));
    }

    isFinite(): boolean {
        return Number.isFinite(this.x) && Number.isFinite(this.y);
    }

    toString(): string {
        return `(${this.x}, ${this.y})`;
    }

    [Symbol.iterator](): [number, number] {
        return [this.x, this.y];
    }
}

/** Utility function for constructing Vec2s */
export function vec2(x?: number, y?: number): Vec2 {
    if (y === undefined) {
        if (x === undefined) {
            return new Vec2(0, 0);
        }
        return new Vec2(x, x);
    }
    assert(typeof x === 'number');
    return new Vec2(x, y);
}

/** Complex number representing a rotation */
export function rot2(a: number = 0): Vec2 {
    return new Vec2(Math.cos(a), Math.sin(a));
}
