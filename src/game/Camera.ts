import { mat4, vec3 } from 'gl-matrix';

export class Camera {
    private position: vec3 = vec3.create();
    private target: vec3 = vec3.create();
    private up: vec3 = vec3.fromValues(0, 1, 0);
    
    // Camera parameters
    private readonly distance = 8.0; // Distance behind boat
    private readonly height = 4.0; // Height above boat
    private readonly fov = Math.PI / 4; // 45 degrees
    private readonly nearPlane = 0.1;
    private readonly farPlane = 1000.0;
    
    // Smooth following
    private readonly followSpeed = 5.0;
    private currentBoatPosition: vec3 = vec3.create();
    private currentBoatRotation: number = 0;

    constructor() {
        // Initialize camera position
        vec3.set(this.position, 0, this.height, -this.distance);
        vec3.set(this.target, 0, 0, 0);
    }

    update(boatPosition: vec3, boatRotation: number): void {
        // Smoothly interpolate to new boat position and rotation
        vec3.lerp(this.currentBoatPosition, this.currentBoatPosition, boatPosition, 0.1);
        this.currentBoatRotation = this.lerpAngle(this.currentBoatRotation, boatRotation, 0.1);

        // Calculate desired camera position relative to boat
        const offsetX = Math.sin(this.currentBoatRotation + Math.PI) * this.distance;
        const offsetZ = Math.cos(this.currentBoatRotation + Math.PI) * this.distance;
        
        const desiredPosition = vec3.fromValues(
            this.currentBoatPosition[0] + offsetX,
            this.currentBoatPosition[1] + this.height,
            this.currentBoatPosition[2] + offsetZ
        );

        // Smoothly move camera to desired position
        vec3.lerp(this.position, this.position, desiredPosition, 0.1);

        // Look at the boat
        vec3.copy(this.target, this.currentBoatPosition);
        this.target[1] += 1.0; // Look slightly above the boat
    }

    private lerpAngle(from: number, to: number, t: number): number {
        // Handle angle wrapping for smooth rotation
        let diff = to - from;
        while (diff > Math.PI) diff -= 2 * Math.PI;
        while (diff < -Math.PI) diff += 2 * Math.PI;
        return from + diff * t;
    }

    getViewMatrix(): mat4 {
        const viewMatrix = mat4.create();
        mat4.lookAt(viewMatrix, this.position, this.target, this.up);
        return viewMatrix;
    }

    getProjectionMatrix(aspectRatio: number): mat4 {
        const projectionMatrix = mat4.create();
        mat4.perspective(projectionMatrix, this.fov, aspectRatio, this.nearPlane, this.farPlane);
        return projectionMatrix;
    }

    getPosition(): vec3 {
        return vec3.clone(this.position);
    }
}