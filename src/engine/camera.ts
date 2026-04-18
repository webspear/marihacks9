import type { Vec2 } from '../lib/vec2';

export class Camera {
    pos: Vec2;
    scale: number;
    constructor(pos: Vec2, scale: number) {
        this.pos = pos;
        this.scale = scale;
    }
}
