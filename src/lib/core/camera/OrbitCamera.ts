import { Mat4 } from "../math/mat4";
import { Vec3 } from "../math/vec3";
import BaseCamera from "./BaseCamera";

class OrbitCamera extends BaseCamera {
  public cameraDistance: number = 10;
  public target: Vec3;

  constructor(target = new Vec3(), name = "camera") {
    super(new Vec3(), name);
    this.target = new Vec3(target.xyz);
  }

  public onMove(_position: Vec3): void {
    // Reserved for panning support.
  }

  public onZoom(delta: number): void {
    this.cameraDistance = Math.max(0.1, this.cameraDistance + delta);
  }

  public onRotate(deltaX: number, deltaY: number): void {
    this.rotate(deltaX, deltaY, 0.01);
  }

  public getEye(): Vec3 {
    return Vec3.difference(this.target, this.getForward(this.cameraDistance));
  }

  public getViewMatrix(): Mat4 {
    this.localPosition = this.getEye();
    return Mat4.lookAt(this.localPosition, this.target, Vec3.up);
  }
}

export default OrbitCamera;
