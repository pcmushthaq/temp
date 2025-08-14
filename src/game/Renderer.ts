export class Renderer {
    private canvas: HTMLCanvasElement;
    private adapter!: GPUAdapter;
    private device!: GPUDevice;
    private context!: GPUCanvasContext;
    private format!: GPUTextureFormat;
    private depthTexture!: GPUTexture;
    private commandEncoder!: GPUCommandEncoder;
    private renderPassEncoder!: GPURenderPassEncoder;

    constructor(canvas: HTMLCanvasElement) {
        this.canvas = canvas;
    }

    async initialize(): Promise<void> {
        // Get WebGPU adapter
        const adapter = await navigator.gpu.requestAdapter();
        if (!adapter) {
            throw new Error('Failed to get WebGPU adapter');
        }
        this.adapter = adapter;

        // Get WebGPU device
        this.device = await this.adapter.requestDevice();

        // Get canvas context
        this.context = this.canvas.getContext('webgpu') as GPUCanvasContext;
        if (!this.context) {
            throw new Error('Failed to get WebGPU context');
        }

        // Configure canvas
        this.format = navigator.gpu.getPreferredCanvasFormat();
        this.context.configure({
            device: this.device,
            format: this.format,
            alphaMode: 'premultiplied',
        });

        // Create depth texture
        this.createDepthTexture();
    }

    private createDepthTexture(): void {
        if (this.depthTexture) {
            this.depthTexture.destroy();
        }

        this.depthTexture = this.device.createTexture({
            size: {
                width: this.canvas.width,
                height: this.canvas.height,
                depthOrArrayLayers: 1,
            },
            format: 'depth24plus',
            usage: GPUTextureUsage.RENDER_ATTACHMENT,
        });
    }

    beginFrame(): void {
        // Recreate depth texture if canvas size changed
        if (this.depthTexture.width !== this.canvas.width || 
            this.depthTexture.height !== this.canvas.height) {
            this.createDepthTexture();
        }

        this.commandEncoder = this.device.createCommandEncoder();
        
        const renderPassDescriptor: GPURenderPassDescriptor = {
            colorAttachments: [
                {
                    view: this.context.getCurrentTexture().createView(),
                    clearValue: { r: 0.0, g: 0.2, b: 0.4, a: 1.0 }, // Ocean blue
                    loadOp: 'clear',
                    storeOp: 'store',
                },
            ],
            depthStencilAttachment: {
                view: this.depthTexture.createView(),
                depthClearValue: 1.0,
                depthLoadOp: 'clear',
                depthStoreOp: 'store',
            },
        };

        this.renderPassEncoder = this.commandEncoder.beginRenderPass(renderPassDescriptor);
    }

    endFrame(): void {
        this.renderPassEncoder.end();
        this.device.queue.submit([this.commandEncoder.finish()]);
    }

    getRenderPassEncoder(): GPURenderPassEncoder {
        return this.renderPassEncoder;
    }

    getDevice(): GPUDevice {
        return this.device;
    }

    getFormat(): GPUTextureFormat {
        return this.format;
    }

    createShaderModule(code: string): GPUShaderModule {
        return this.device.createShaderModule({
            code: code,
        });
    }

    createBuffer(descriptor: GPUBufferDescriptor): GPUBuffer {
        return this.device.createBuffer(descriptor);
    }

    createBindGroup(descriptor: GPUBindGroupDescriptor): GPUBindGroup {
        return this.device.createBindGroup(descriptor);
    }

    createBindGroupLayout(descriptor: GPUBindGroupLayoutDescriptor): GPUBindGroupLayout {
        return this.device.createBindGroupLayout(descriptor);
    }

    createRenderPipeline(descriptor: GPURenderPipelineDescriptor): GPURenderPipeline {
        return this.device.createRenderPipeline(descriptor);
    }

    writeBuffer(buffer: GPUBuffer, data: ArrayBuffer | ArrayBufferView): void {
        this.device.queue.writeBuffer(buffer, 0, data as BufferSource);
    }
}