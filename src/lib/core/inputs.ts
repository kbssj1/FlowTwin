import type { BaseCamera } from "./camera";
import { Vec3 } from "./math/vec3";

export default class Inputs {
  private readonly keys = new Set<string>();
  private readonly controller = new AbortController();

  constructor(canvas: HTMLCanvasElement, private readonly camera: () => BaseCamera) {
    const { signal } = this.controller;
    let dragging = false;
    const reset = () => {
      this.keys.clear();
      dragging = false;
    };

    canvas.addEventListener("keydown", event => {
      if (!event.metaKey && !event.ctrlKey && !event.altKey) this.keys.add(event.code);
    }, { signal });
    canvas.addEventListener("keyup", event => this.keys.delete(event.code), { signal });
    // Clear input state when focus is lost, as keyup or pointerup events may be missed.
    canvas.addEventListener("blur", reset, { signal });
    window.addEventListener("blur", reset, { signal });

    canvas.addEventListener("wheel", event => {
      if (event.ctrlKey || !event.deltaY) return;
      event.preventDefault();
      this.camera().onZoom(Math.sign(event.deltaY) * 0.05);
    }, { signal, passive: false });

    canvas.addEventListener("pointerdown", event => {
      if (event.button !== 0 || !event.isPrimary) return;
      canvas.focus({ preventScroll: true });
      canvas.setPointerCapture(event.pointerId);
      dragging = true;
    }, { signal });
    canvas.addEventListener("pointermove", event => {
      if (dragging && canvas.hasPointerCapture(event.pointerId)) {
        this.camera().onRotate(event.movementX, event.movementY);
      }
    }, { signal });
    canvas.addEventListener("lostpointercapture", () => { dragging = false; }, { signal });
  }

  public update(deltaSeconds: number): void {
    if (!this.keys.size) return;
    const pressed = (code: string) => Number(this.keys.has(code));
    const direction = new Vec3([
      pressed("KeyD") - pressed("KeyA"),
      pressed("KeyE") - pressed("KeyQ"),
      pressed("KeyW") - pressed("KeyS"),
    ]);
    if (direction.squaredLength()) {
      this.camera().onMove(direction, deltaSeconds, this.keys.has("ShiftLeft") || this.keys.has("ShiftRight"));
    }
  }

  public dispose(): void {
    this.controller.abort();
  }
}
