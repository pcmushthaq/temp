import { Game } from './game/Game';

async function main() {
    try {
        const canvas = document.getElementById('gameCanvas') as HTMLCanvasElement;
        const errorDiv = document.getElementById('error') as HTMLDivElement;
        
        if (!canvas) {
            throw new Error('Canvas element not found');
        }

        // Check WebGPU support
        if (!navigator.gpu) {
            throw new Error('WebGPU is not supported in this browser');
        }

        const game = new Game(canvas);
        await game.initialize();
        game.start();
        
    } catch (error) {
        console.error('Failed to initialize game:', error);
        const errorDiv = document.getElementById('error') as HTMLDivElement;
        errorDiv.style.display = 'block';
        errorDiv.innerHTML = `
            <h3>Error Starting Game</h3>
            <p>${error instanceof Error ? error.message : 'Unknown error'}</p>
            <p>Please make sure you're using a WebGPU-compatible browser.</p>
        `;
    }
}

main();