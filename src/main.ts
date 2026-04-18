import './style.css';
import { assert, assertType } from './lib/util.js';
import { Engine } from './engine/engine.ts';
import init, { greet } from '../pkg/wasm_lib.js';
import { vec2 } from './lib/vec2.ts';
import { Circle } from './engine/circle.ts';
import { Renderer } from './engine/renderer.ts';
import { Camera } from './engine/camera.ts';

const canvas = assertType(HTMLCanvasElement, document.querySelector('#canvas'));
canvas.width = 670;
canvas.height = 420;

const circle = new Circle(vec2(0, 0), 1, 12);
const camera = new Camera(vec2(0, 0), 50);
const rr = new Renderer(canvas, camera);
// to compile rust wasm-pack build --target web
const update = (dt: number) => {
    //
};

const render = () => {
    rr.drawCircle(circle);
    rr.render();
};

async function run() {
    await init();
    const msg = greet('hello world');
    console.log(msg);
}

// await run();

const engine = new Engine(60, update, render);
engine.start();
