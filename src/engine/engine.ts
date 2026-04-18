export class Engine {
    running: boolean;
    time: number;
    timeStamp: number;
    delta: number;
    fps: number;
    fpsCap: number;
    run: (time: number) => void;
    update: (dt: number) => void;
    render: () => void;
    animationRequest!: number;

    constructor(fps: number, update: (dt: number) => void, render: () => void) {
        this.running = false;

        this.time = 0;
        this.timeStamp = 0;
        this.delta = 0;
        this.update = update;
        this.render = render;
        this.fps = fps;
        this.fpsCap = 60;

        window.addEventListener('keydown', (e) => {
            if (e.code == 'Digit9' && this.fps > 1) {
                this.fps--;
            }
            if (e.code == 'Digit0' && this.fps < this.fpsCap) {
                this.fps++;
            }
        });

        this.run = (time) => {
            this.time = time;
            this.delta = (this.time - this.timeStamp) / 1;

            if (this.delta >= 1000 / (this.fps + 4)) {
                this.update(
                    // Prevent ridiculous delta time after leaving the app
                    this.delta > 2000 / this.fps ? 1 / this.fps : this.delta * 0.001,
                );
                this.render();

                this.timeStamp = time;
            }

            this.animationRequest = window.requestAnimationFrame(this.run);
        };
    }

    start() {
        this.running = true;
        this.animationRequest = window.requestAnimationFrame(this.run);
    }

    stop() {
        this.running = false;
        window.cancelAnimationFrame(this.animationRequest);
    }
}
