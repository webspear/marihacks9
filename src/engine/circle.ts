import { Vec2 } from '../lib/vec2';
import { Renderer } from './renderer';

export class Circle {
    pos: Vec2;
    ppos: Vec2;
    radius: number;
    mass: number;
    v: Vec2;
    constructor(pos: Vec2, radius: number, mass: number) {
        this.pos = pos;
        this.ppos = pos;

        this.radius = radius;
        this.mass = mass;

        this.v = new Vec2(0, 0);
    }

    update(dt: number) {
        this.pos.Add(this.v);
    }
}
