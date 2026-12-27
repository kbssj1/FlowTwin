import { Mat4 } from "../math/mat4";
import { Vec3 } from "../math/vec3";
import BaseCamera from "./BaseCamera";

export default class FlyCamera extends BaseCamera {
  public moveSpeed = 3;
  public sensitivity = 0.005;

  constructor(position = new Vec3(), name = "camera") {
    super(new Vec3(position.xyz), name);
  }

  public onRotate(dx: number, dy: number): void {
    this.rotate(dx, dy, this.sensitivity);
  }

  public onZoom(delta: number): void {
    this.moveSpeed = Math.max(0.1, Math.min(100, this.moveSpeed * Math.exp(-2 * delta)));
  }

  public onMove(direction: Vec3, deltaSeconds: number, fast: boolean): void {
    const forward = this.getForward();
    const right = Vec3.cross(forward, Vec3.up).normalize();
    // Combine camera-relative travel and world elevation before normalizing.
    const movement = new Vec3([
      right.x * direction.x + forward.x * direction.z,
      direction.y + forward.y * direction.z,
      right.z * direction.x + forward.z * direction.z,
    ]).normalize();
    const distance = this.moveSpeed * deltaSeconds * (fast ? 3 : 1);
    this.localPosition = new Vec3(this.localPosition.xyz).add(new Vec3([
      movement.x * distance, movement.y * distance, movement.z * distance,
    ]));
  }

  public getViewMatrix(): Mat4 {
    return Mat4.lookAt(this.localPosition, this.getForward().add(this.localPosition), Vec3.up);
  }
}
