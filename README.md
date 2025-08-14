# Boat Racing Game - WebGPU

A 3D boat racing game built with WebGPU and TypeScript, featuring an infinite procedurally generated ocean with realistic waves.

## Features

- **WebGPU Rendering**: Modern GPU-accelerated graphics using WebGPU API
- **Infinite Ocean**: Procedurally generated ocean that extends infinitely in all directions
- **Realistic Waves**: Multiple octaves of sine waves create realistic water motion
- **3D Boat Model**: Detailed boat geometry with hull, deck, mast, and sail
- **Physics-Based Movement**: Realistic boat physics with acceleration, drag, and turning
- **Dynamic Camera**: Third-person camera that smoothly follows the boat
- **WASD Controls**: Intuitive keyboard controls for boat movement

## Controls

- **W** - Move forward
- **S** - Move backward  
- **A** - Turn left
- **D** - Turn right

## Technical Details

### Architecture

The game is built with a modular architecture:

- `Game.ts` - Main game loop and coordination
- `Renderer.ts` - WebGPU rendering context and utilities
- `Ocean.ts` - Infinite ocean generation and wave simulation
- `Boat.ts` - Boat geometry, physics, and rendering
- `Camera.ts` - Third-person camera system
- `InputManager.ts` - Keyboard input handling

### Shaders

- `ocean.wgsl` - Ocean vertex and fragment shaders with procedural waves
- `boat.wgsl` - Boat vertex and fragment shaders with lighting

### Key Technologies

- **TypeScript** - Type-safe development
- **WebGPU** - Modern graphics API for high-performance rendering
- **WGSL** - WebGPU Shading Language for GPU shaders
- **gl-matrix** - Matrix and vector math library
- **Vite** - Fast build tool and development server

## Requirements

- A modern browser with WebGPU support (Chrome 113+, Firefox with flags, Safari Technology Preview)
- Node.js 16+ for development

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

## Development

Start the development server:
```bash
npm run dev
```

The game will be available at `http://localhost:3000`

## Building

Build for production:
```bash
npm run build
```

Type checking:
```bash
npm run type-check
```

## Browser Support

WebGPU is currently supported in:
- Chrome 113+ (enabled by default)
- Firefox 110+ (requires `dom.webgpu.enabled` flag)
- Safari Technology Preview

## Performance

The game is optimized for performance with:
- Efficient vertex buffer management
- Minimal draw calls
- GPU-based wave calculations
- Frustum-based ocean tile generation

## Future Enhancements

Potential improvements could include:
- Multiple boats/AI opponents
- Wind effects on sail
- Particle effects for water spray
- Sound effects and music
- Collision detection with obstacles
- Racing checkpoints and timing
- Advanced lighting and shadows
- Texture mapping for more detailed visuals

## License

This project is open source and available under the MIT License.