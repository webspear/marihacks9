import { unwrap } from '../lib/util';
import { Vec2 } from '../lib/vec2';
import type { Camera } from './camera';
import type { Circle } from './circle';

export class Renderer {
    displayCtx: CanvasRenderingContext2D;
    ctx: OffscreenCanvasRenderingContext2D;
    camera: Camera;
    constructor(canvas: HTMLCanvasElement, camera: Camera) {
        this.displayCtx = unwrap(canvas.getContext('2d'));
        this.ctx = unwrap(new OffscreenCanvas(1280, 720).getContext('2d'));
        this.camera = camera;
    }

    ctxsInOrder(): OffscreenCanvasRenderingContext2D[] {
        return [this.ctx];
    }

    drawCircle(circle: Circle) {
        const { pos, radius } = circle;
        this.ctx.beginPath();
        this.ctx.arc(pos.x, pos.y, radius, 0, 2 * Math.PI);
        this.ctx.fillStyle = 'red';
        this.ctx.fill();
        console.log('filled');
    }

    resize(size: Vec2) {
        for (const ctx of this.ctxsInOrder()) {
            ctx.canvas.width = size.x;
            ctx.canvas.height = size.y;
        }
        this.ctx.canvas;
    }

    render() {
        this.displayCtx.resetTransform();
        this.displayCtx.clearRect(
            0,
            0,
            this.displayCtx.canvas.width,
            this.displayCtx.canvas.height,
        );
        for (const ctx of this.ctxsInOrder()) {
            ctx.resetTransform();
            this.camera.transform(ctx);
            this.displayCtx.drawImage(
                ctx.canvas,
                0,
                0,
                ctx.canvas.width,
                ctx.canvas.height,
                0,
                0,
                this.displayCtx.canvas.width,
                this.displayCtx.canvas.height,
            );
        }
    }
}
