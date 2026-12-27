import type BaseCamera from "./BaseCamera";
import FlyCamera from "./FlyCamera";
import OrbitCamera from "./OrbitCamera";

export type CameraType = "orbit" | "fly";

export default class CameraManager {
  private readonly cameras: { orbit: OrbitCamera; fly: FlyCamera };
  private mode: CameraType = "orbit";

  constructor(orbit = new OrbitCamera()) {
    this.cameras = { orbit, fly: new FlyCamera() };
  }

  public get currentMode(): CameraType {
    return this.mode;
  }

  public get activeCamera(): BaseCamera {
    return this.cameras[this.mode];
  }

  public switchCamera(next: CameraType): void {
    if (next === this.mode) return;

    const current = this.activeCamera;
    const destination = this.cameras[next];
    destination.yaw = current.yaw;
    destination.pitch = current.pitch;

    const { orbit, fly } = this.cameras;
    if (next === "fly") {
      fly.localPosition = orbit.getEye();
    } else {
      // Place the orbit pivot along the current sightline to preserve the view.
      orbit.target = fly.getForward(orbit.cameraDistance).add(fly.localPosition);
    }
    this.mode = next;
  }
}
