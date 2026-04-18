import { rot2, vec2, type Vec2 } from '../lib/vec2';

export class Rect {
    rot: Vec2;
    pos: Vec2;
    ext: Vec2;
    constructor(pos: Vec2, ext: Vec2) {
        this.pos = pos;
        this.ext = ext;
        this.rot = rot2();
    }

    draw(ctx: OffscreenCanvasRenderingContext2D) {}
}
