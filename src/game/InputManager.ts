import { InputState } from './Boat';

export class InputManager {
    private keys: Set<string> = new Set();
    
    constructor() {
        this.setupEventListeners();
    }

    private setupEventListeners(): void {
        document.addEventListener('keydown', (event) => {
            this.keys.add(event.code.toLowerCase());
        });

        document.addEventListener('keyup', (event) => {
            this.keys.delete(event.code.toLowerCase());
        });

        // Prevent default behavior for WASD keys
        document.addEventListener('keydown', (event) => {
            if (['KeyW', 'KeyA', 'KeyS', 'KeyD'].includes(event.code)) {
                event.preventDefault();
            }
        });
    }

    getInput(): InputState {
        return {
            forward: this.keys.has('keyw'),
            backward: this.keys.has('keys'),
            left: this.keys.has('keya'),
            right: this.keys.has('keyd'),
        };
    }

    isKeyPressed(key: string): boolean {
        return this.keys.has(key.toLowerCase());
    }
}