import Base3DClass from "../base3DClass";
import { Mat4 } from "../math/mat4";
import { Vec3 } from "../math/vec3";

abstract class BaseCamera extends Base3DClass {
  public yaw: number = 0;
  public pitch: number = 0;

  constructor(position: Vec3, name: string) {
    super(position, name);
  }

  // Orbit angles describe the eye's offset from the target. Forward is its inverse.
  public getForward(distance = 1): Vec3 {
    const horizontal = distance * Math.cos(this.pitch);
    return new Vec3([
      -horizontal * Math.sin(this.yaw),
      -distance * Math.sin(this.pitch),
      -horizontal * Math.cos(this.yaw),
    ]);
  }

  protected rotate(dx: number, dy: number, sensitivity: number): void {
    const limit = 89 * Math.PI / 180;
    this.yaw -= dx * sensitivity;
    this.pitch = Math.max(-limit, Math.min(limit, this.pitch + dy * sensitivity));
  }

  public abstract onMove(direction: Vec3, deltaSeconds: number, fast: boolean): void;
  public abstract onZoom(delta: number): void;
  public abstract onRotate(deltaX: number, deltaY: number): void;
  public abstract getViewMatrix(): Mat4;
}

export default BaseCamera;
