import { Renderer } from './Renderer';
import { mat4, vec3 } from 'gl-matrix';
import oceanShader from './shaders/ocean.wgsl?raw';

export class Ocean {
    private renderer: Renderer;
    private pipeline!: GPURenderPipeline;
    private vertexBuffer!: GPUBuffer;
    private indexBuffer!: GPUBuffer;
    private uniformBuffer!: GPUBuffer;
    private bindGroup!: GPUBindGroup;
    private indexCount: number = 0;
    private time: number = 0;

    // Ocean grid parameters
    private readonly gridSize = 200; // Grid resolution
    private readonly tileSize = 100; // Size of each ocean tile
    private readonly renderDistance = 500; // How far to render ocean

    constructor(renderer: Renderer) {
        this.renderer = renderer;
    }

    async initialize(): Promise<void> {
        await this.createShaders();
        this.createGeometry();
        this.createUniforms();
    }

    private async createShaders(): Promise<void> {
        const shaderModule = this.renderer.createShaderModule(oceanShader);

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
                        arrayStride: 5 * 4, // 3 position + 2 uv
                        attributes: [
                            {
                                shaderLocation: 0,
                                offset: 0,
                                format: 'float32x3',
                            },
                            {
                                shaderLocation: 1,
                                offset: 3 * 4,
                                format: 'float32x2',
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
                        blend: {
                            color: {
                                srcFactor: 'src-alpha',
                                dstFactor: 'one-minus-src-alpha',
                            },
                            alpha: {
                                srcFactor: 'one',
                                dstFactor: 'one-minus-src-alpha',
                            },
                        },
                    },
                ],
            },
            primitive: {
                topology: 'triangle-list',
            },
            depthStencil: {
                depthWriteEnabled: true,
                depthCompare: 'less',
                format: 'depth24plus',
            },
        });
    }

    private createGeometry(): void {
        const vertices: number[] = [];
        const indices: number[] = [];

        // Generate grid centered around origin
        const halfGrid = this.gridSize / 2;
        const step = this.tileSize / this.gridSize;

        for (let z = 0; z <= this.gridSize; z++) {
            for (let x = 0; x <= this.gridSize; x++) {
                const worldX = (x - halfGrid) * step;
                const worldZ = (z - halfGrid) * step;

                // Position
                vertices.push(worldX, 0, worldZ);
                
                // UV coordinates
                vertices.push(x / this.gridSize, z / this.gridSize);
            }
        }

        // Generate indices for triangles
        for (let z = 0; z < this.gridSize; z++) {
            for (let x = 0; x < this.gridSize; x++) {
                const topLeft = z * (this.gridSize + 1) + x;
                const topRight = topLeft + 1;
                const bottomLeft = (z + 1) * (this.gridSize + 1) + x;
                const bottomRight = bottomLeft + 1;

                // First triangle
                indices.push(topLeft, bottomLeft, topRight);
                // Second triangle
                indices.push(topRight, bottomLeft, bottomRight);
            }
        }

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
        // Create uniform buffer (view matrix + projection matrix + time + boat position)
        const uniformBufferSize = 16 * 4 + 16 * 4 + 4 + 12 + 4; // Two mat4s + float + vec3 + padding
        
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

    update(deltaTime: number, boatPosition: vec3): void {
        this.time += deltaTime;
    }

    render(viewMatrix: mat4, projectionMatrix: mat4, boatPosition: vec3 = vec3.create()): void {
        // Update uniforms
        const uniformData = new ArrayBuffer(16 * 4 + 16 * 4 + 4 + 12 + 4);
        const floatView = new Float32Array(uniformData);

        // View matrix
        floatView.set(viewMatrix, 0);
        
        // Projection matrix
        floatView.set(projectionMatrix, 16);
        
        // Time
        floatView[32] = this.time;
        
        // Boat position
        floatView[33] = boatPosition[0];
        floatView[34] = boatPosition[1];
        floatView[35] = boatPosition[2];

        this.renderer.writeBuffer(this.uniformBuffer, uniformData);

        // Render
        const passEncoder = this.renderer.getRenderPassEncoder();
        passEncoder.setPipeline(this.pipeline);
        passEncoder.setBindGroup(0, this.bindGroup);
        passEncoder.setVertexBuffer(0, this.vertexBuffer);
        passEncoder.setIndexBuffer(this.indexBuffer, 'uint32');
        passEncoder.drawIndexed(this.indexCount);
    }
}