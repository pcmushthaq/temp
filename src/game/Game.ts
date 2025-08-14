import { Renderer } from './Renderer';
import { Ocean } from './Ocean';
import { Boat } from './Boat';
import { Camera } from './Camera';
import { InputManager } from './InputManager';

export class Game {
    private canvas: HTMLCanvasElement;
    private renderer!: Renderer;
    private ocean!: Ocean;
    private boat!: Boat;
    private camera!: Camera;
    private inputManager!: InputManager;
    private lastTime = 0;
    private isRunning = false;

    constructor(canvas: HTMLCanvasElement) {
        this.canvas = canvas;
    }

    async initialize(): Promise<void> {
        // Resize canvas to full screen
        this.resizeCanvas();
        window.addEventListener('resize', () => this.resizeCanvas());

        // Initialize WebGPU renderer
        this.renderer = new Renderer(this.canvas);
        await this.renderer.initialize();

        // Initialize game objects
        this.ocean = new Ocean(this.renderer);
        await this.ocean.initialize();

        this.boat = new Boat(this.renderer);
        await this.boat.initialize();

        this.camera = new Camera();
        this.inputManager = new InputManager();
    }

    start(): void {
        this.isRunning = true;
        this.lastTime = performance.now();
        this.gameLoop();
    }

    stop(): void {
        this.isRunning = false;
    }

    private resizeCanvas(): void {
        const devicePixelRatio = window.devicePixelRatio || 1;
        const displayWidth = Math.floor(window.innerWidth * devicePixelRatio);
        const displayHeight = Math.floor(window.innerHeight * devicePixelRatio);

        this.canvas.width = displayWidth;
        this.canvas.height = displayHeight;
        this.canvas.style.width = window.innerWidth + 'px';
        this.canvas.style.height = window.innerHeight + 'px';
    }

    private gameLoop = (): void => {
        if (!this.isRunning) return;

        const currentTime = performance.now();
        const deltaTime = (currentTime - this.lastTime) / 1000;
        this.lastTime = currentTime;

        // Update game objects
        this.update(deltaTime);
        
        // Render frame
        this.render();

        requestAnimationFrame(this.gameLoop);
    };

    private update(deltaTime: number): void {
        // Update boat based on input
        const input = this.inputManager.getInput();
        this.boat.update(deltaTime, input);

        // Update camera to follow boat
        this.camera.update(this.boat.getPosition(), this.boat.getRotation());

        // Update ocean (for animation)
        this.ocean.update(deltaTime, this.boat.getPosition());
    }

    private render(): void {
        const viewMatrix = this.camera.getViewMatrix();
        const projectionMatrix = this.camera.getProjectionMatrix(
            this.canvas.width / this.canvas.height
        );

        this.renderer.beginFrame();
        
        // Render ocean
        this.ocean.render(viewMatrix, projectionMatrix);
        
        // Render boat
        this.boat.render(viewMatrix, projectionMatrix);
        
        this.renderer.endFrame();
    }
}