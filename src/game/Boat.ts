import { Renderer } from './Renderer';
import { mat4, vec3 } from 'gl-matrix';
import boatShader from './shaders/boat.wgsl?raw';

export interface InputState {
    forward: boolean;
    backward: boolean;
    left: boolean;
    right: boolean;
}

export class Boat {
    private renderer: Renderer;
    private pipeline!: GPURenderPipeline;
    private vertexBuffer!: GPUBuffer;
    private indexBuffer!: GPUBuffer;
    private uniformBuffer!: GPUBuffer;
    private bindGroup!: GPUBindGroup;
    private indexCount: number = 0;

    // Boat state
    private position: vec3 = vec3.fromValues(0, 0, 0);
    private rotation: number = 0; // Y-axis rotation in radians
    private velocity: vec3 = vec3.create();
    private angularVelocity: number = 0;

    // Physics parameters
    private readonly maxSpeed = 15.0;
    private readonly acceleration = 8.0;
    private readonly deceleration = 4.0;
    private readonly turnSpeed = 2.0;
    private readonly drag = 0.95;
    private readonly angularDrag = 0.9;

    constructor(renderer: Renderer) {
        this.renderer = renderer;
    }

    async initialize(): Promise<void> {
        await this.createShaders();
        this.createGeometry();
        this.createUniforms();
    }

    private async createShaders(): Promise<void> {
        const shaderModule = this.renderer.createShaderModule(boatShader);

        const bindGroupLayout = this.renderer.createBindGroupLayout({
            entries: [
                {
                    binding: 0,
                    visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
                    buffer: { type: 'uniform' },
                },
            ],
        });

        this.pipeline = this.renderer.createRenderPipeline({
            layout: this.renderer.getDevice().createPipelineLayout({
                bindGroupLayouts: [bindGroupLayout],
            }),
            vertex: {
                module: shaderModule,
                entryPoint: 'vs_main',
                buffers: [
                    {
                        arrayStride: 9 * 4, // 3 position + 3 normal + 3 color
                        attributes: [
                            {
                                shaderLocation: 0,
                                offset: 0,
                                format: 'float32x3',
                            },
                            {
                                shaderLocation: 1,
                                offset: 3 * 4,
                                format: 'float32x3',
                            },
                            {
                                shaderLocation: 2,
                                offset: 6 * 4,
                                format: 'float32x3',
                            },
                        ],
                    },
                ],
            },
            fragment: {
                module: shaderModule,
                entryPoint: 'fs_main',
                targets: [
                    {
                        format: this.renderer.getFormat(),
                    },
                ],
            },
            primitive: {
                topology: 'triangle-list',
                cullMode: 'back',
            },
            depthStencil: {
                depthWriteEnabled: true,
                depthCompare: 'less',
                format: 'depth24plus',
            },
        });
    }

    private createGeometry(): void {
        // Simple boat geometry - a elongated hull with a sail
        const vertices: number[] = [];
        const indices: number[] = [];

        // Hull vertices (boat bottom)
        const hullVertices = [
            // Front point
            [0, 0.2, 2, 0, 1, 0, 0.8, 0.6, 0.4],
            
            // Front sides
            [-0.5, 0, 1.5, 0, 1, 0, 0.8, 0.6, 0.4],
            [0.5, 0, 1.5, 0, 1, 0, 0.8, 0.6, 0.4],
            
            // Middle sides (widest)
            [-0.8, 0, 0, 0, 1, 0, 0.6, 0.4, 0.2],
            [0.8, 0, 0, 0, 1, 0, 0.6, 0.4, 0.2],
            
            // Back sides
            [-0.6, 0, -1.5, 0, 1, 0, 0.8, 0.6, 0.4],
            [0.6, 0, -1.5, 0, 1, 0, 0.8, 0.6, 0.4],
            
            // Back point
            [0, 0.1, -2, 0, 1, 0, 0.8, 0.6, 0.4],
            
            // Deck vertices (boat top)
            [-0.4, 0.3, 1.2, 0, 1, 0, 0.9, 0.8, 0.6],
            [0.4, 0.3, 1.2, 0, 1, 0, 0.9, 0.8, 0.6],
            [-0.6, 0.3, 0, 0, 1, 0, 0.9, 0.8, 0.6],
            [0.6, 0.3, 0, 0, 1, 0, 0.9, 0.8, 0.6],
            [-0.4, 0.3, -1.2, 0, 1, 0, 0.9, 0.8, 0.6],
            [0.4, 0.3, -1.2, 0, 1, 0, 0.9, 0.8, 0.6],
            
            // Mast
            [0, 0.3, 0, 0, 1, 0, 0.4, 0.2, 0.1],
            [0, 2.5, 0, 0, 1, 0, 0.4, 0.2, 0.1],
            
            // Sail vertices
            [0.1, 2.3, 0.5, 0, 0, 1, 1, 1, 1],
            [0.1, 1, 0.5, 0, 0, 1, 1, 1, 1],
            [0.1, 2.3, -0.5, 0, 0, 1, 1, 1, 1],
            [0.1, 1, -0.5, 0, 0, 1, 1, 1, 1],
        ];

        // Add vertices to array
        for (const vertex of hullVertices) {
            vertices.push(...vertex);
        }

        // Hull triangles
        const hullIndices = [
            // Front face
            0, 1, 2,
            
            // Left side
            1, 3, 4, 1, 4, 2,
            3, 5, 6, 3, 6, 4,
            5, 7, 6,
            
            // Right side (mirrored)
            2, 4, 3, 2, 3, 1,
            4, 6, 5, 4, 5, 3,
            6, 7, 5,
            
            // Deck
            8, 10, 9, 9, 10, 11,
            10, 12, 11, 11, 12, 13,
            
            // Mast (simple line, rendered as thin triangles)
            14, 15, 14, // Degenerate triangle for mast
            
            // Sail
            16, 17, 18, 17, 19, 18,
        ];

        indices.push(...hullIndices);
        this.indexCount = indices.length;

        // Create vertex buffer
        this.vertexBuffer = this.renderer.createBuffer({
            size: vertices.length * 4,
            usage: GPUBufferUsage.VERTEX,
            mappedAtCreation: true,
        });

        new Float32Array(this.vertexBuffer.getMappedRange()).set(vertices);
        this.vertexBuffer.unmap();

        // Create index buffer
        this.indexBuffer = this.renderer.createBuffer({
            size: indices.length * 4,
            usage: GPUBufferUsage.INDEX,
            mappedAtCreation: true,
        });

        new Uint32Array(this.indexBuffer.getMappedRange()).set(indices);
        this.indexBuffer.unmap();
    }

    private createUniforms(): void {
        // Create uniform buffer (model matrix + view matrix + projection matrix + normal matrix)
        const uniformBufferSize = 16 * 4 * 4; // Four mat4s
        
        this.uniformBuffer = this.renderer.createBuffer({
            size: uniformBufferSize,
            usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
        });

        this.bindGroup = this.renderer.createBindGroup({
            layout: this.pipeline.getBindGroupLayout(0),
            entries: [
                {
                    binding: 0,
                    resource: {
                        buffer: this.uniformBuffer,
                    },
                },
            ],
        });
    }

    update(deltaTime: number, input: InputState): void {
        // Handle input
        let forwardInput = 0;
        let turnInput = 0;

        if (input.forward) forwardInput += 1;
        if (input.backward) forwardInput -= 1;
        if (input.left) turnInput -= 1;
        if (input.right) turnInput += 1;

        // Update angular velocity based on turn input
        this.angularVelocity += turnInput * this.turnSpeed * deltaTime;
        this.angularVelocity *= this.angularDrag;

        // Update rotation
        this.rotation += this.angularVelocity * deltaTime;

        // Calculate forward direction
        const forward = vec3.fromValues(
            Math.sin(this.rotation),
            0,
            Math.cos(this.rotation)
        );

        // Apply acceleration/deceleration
        if (forwardInput !== 0) {
            const force = vec3.create();
            vec3.scale(force, forward, forwardInput * this.acceleration * deltaTime);
            vec3.add(this.velocity, this.velocity, force);
        }

        // Apply drag
        vec3.scale(this.velocity, this.velocity, this.drag);

        // Limit max speed
        const speed = vec3.length(this.velocity);
        if (speed > this.maxSpeed) {
            vec3.normalize(this.velocity, this.velocity);
            vec3.scale(this.velocity, this.velocity, this.maxSpeed);
        }

        // Update position
        const deltaPos = vec3.create();
        vec3.scale(deltaPos, this.velocity, deltaTime);
        vec3.add(this.position, this.position, deltaPos);

        // Keep boat on water surface (y = 0 for now, could sample ocean height)
        this.position[1] = 0.5; // Slightly above water
    }

    render(viewMatrix: mat4, projectionMatrix: mat4): void {
        // Create model matrix
        const modelMatrix = mat4.create();
        mat4.translate(modelMatrix, modelMatrix, this.position);
        mat4.rotateY(modelMatrix, modelMatrix, this.rotation);

        // Create normal matrix (inverse transpose of model matrix)
        const normalMatrix = mat4.create();
        mat4.invert(normalMatrix, modelMatrix);
        mat4.transpose(normalMatrix, normalMatrix);

        // Update uniforms
        const uniformData = new ArrayBuffer(16 * 4 * 4);
        const floatView = new Float32Array(uniformData);

        // Model matrix
        floatView.set(modelMatrix, 0);
        
        // View matrix
        floatView.set(viewMatrix, 16);
        
        // Projection matrix
        floatView.set(projectionMatrix, 32);
        
        // Normal matrix
        floatView.set(normalMatrix, 48);

        this.renderer.writeBuffer(this.uniformBuffer, uniformData);

        // Render
        const passEncoder = this.renderer.getRenderPassEncoder();
        passEncoder.setPipeline(this.pipeline);
        passEncoder.setBindGroup(0, this.bindGroup);
        passEncoder.setVertexBuffer(0, this.vertexBuffer);
        passEncoder.setIndexBuffer(this.indexBuffer, 'uint32');
        passEncoder.drawIndexed(this.indexCount);
    }

    getPosition(): vec3 {
        return vec3.clone(this.position);
    }

    getRotation(): number {
        return this.rotation;
    }
}