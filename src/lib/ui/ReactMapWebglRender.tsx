import { useEffect, useRef } from "react";
import { createBuildingScene } from "../core/webgl/createBuildingScene";
import WebGLRenderer from "../core/webgl/webGLRenderer";

interface PropsType {
  width: number;
  height: number;
}

function ReactMapWebglRender({ width, height }: PropsType) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let cancelled = false;
    let renderer: WebGLRenderer | undefined;

    async function run(canvas: HTMLCanvasElement) {
      const { scene, cameraManager } = await createBuildingScene();
      if (cancelled) return;

      renderer = new WebGLRenderer(canvas, scene, cameraManager);
      renderer.start();
    }

    run(canvas);

    return () => {
      cancelled = true;
      renderer?.dispose();
    };
  }, []);

  return (
    <canvas
      id="c"
      ref={canvasRef}
      width={width}
      height={height}
      tabIndex={0}
      aria-label="3D 건물 뷰어"
      style={{ touchAction: "none" }}
    />
  );
}

export default ReactMapWebglRender;
