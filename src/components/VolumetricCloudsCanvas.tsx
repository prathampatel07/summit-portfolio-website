import { useEffect, useRef } from "react";

interface VolumetricCloudsCanvasProps {
  layer: "back" | "front";
  progressRef: React.MutableRefObject<number>;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
  className?: string;
}

const VERTEX_SHADER = `
  attribute vec2 aPosition;
  varying vec2 vUv;
  void main() {
    vUv = aPosition * 0.5 + 0.5;
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;

  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform float uProgress;
  uniform float uLayer; // 0.0 = back sky cumulus, 1.0 = live swirling peak clouds

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float val = 0.0;
    float amp = 0.52;
    mat2 rot = mat2(0.82, 0.57, -0.57, 0.82);
    for (int i = 0; i < 6; i++) {
      val += amp * noise(p);
      p = rot * p * 2.03 + vec2(1.7, 9.2);
      amp *= 0.5;
    }
    return val;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);

    vec2 parallax = uMouse * (uLayer < 0.5 ? 0.014 : 0.032);
    vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5) + parallax;

    // Mountain peak sits centered around rel.x = -0.02 * aspect, y ~ 0.74 (in gl UV where 1=top)
    vec2 peakPos = vec2(-0.02 * aspect, 0.16);
    float drift = uTime * (uLayer < 0.5 ? 0.035 : 0.058);
    float swirl = uTime * 0.026;

    // Domain-warped organic cloud billows
    vec2 q = vec2(
      fbm(p * 1.9 + vec2(drift * 0.85, swirl * 0.35)),
      fbm(p * 1.9 + vec2(-drift * 0.45, swirl * 0.65) + vec2(5.2, 1.3))
    );

    float n1 = fbm(p * vec2(1.45, 2.25) + q * 1.35 + vec2(drift, 0.0));
    float n2 = fbm(p * vec2(3.1, 4.1) - q * 0.75 + vec2(drift * 1.65, swirl));
    float cloudShape = mix(n1, n2, 0.36);

    // Directional alpine sunlight shading (crisp sunlit rims, cool sky-blue cloud belly)
    float sunSample = fbm(p * vec2(1.45, 2.25) + q * 1.35 + vec2(drift, 0.065));
    float highlight = clamp((cloudShape - sunSample) * 3.1 + 0.58, 0.0, 1.0);

    vec3 shadowCol = vec3(0.83, 0.90, 0.98);
    vec3 litCol = vec3(0.99, 0.996, 1.0);
    vec3 col = mix(shadowCol, litCol, smoothstep(0.14, 0.84, highlight));

    if (uLayer < 0.5) {
      // BACK LAYER: Crisp sunlit cumulus horizon tucked behind flanks, keeping upper sky behind peak 100% clear
      float horizonBand = exp(-pow((uv.y - 0.48) / 0.16, 2.0));
      float density = smoothstep(0.38, 0.72, cloudShape + horizonBand * 0.28);
      float alpha = density * horizonBand * 0.86;
      alpha *= smoothstep(0.24, 0.40, uv.y) * smoothstep(0.68, 0.52, uv.y);
      gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.82));
    } else {
      // FRONT LAYER: Live volumetric clouds wrapping around the snow-capped flanks & waist without blurring the upper sky!
      vec2 rel = p - peakPos;

      // Dense flank clouds left & right of the mountain shoulders
      float flankCollar = exp(-pow((uv.y - 0.50) / 0.15, 2.0));
      // Lower valley drifting mist
      float valleyMist = exp(-pow((uv.y - 0.34) / 0.14, 2.0)) * 0.55;
      // Gentle side wisps framing the peak shoulders without clouding the sky above the peak
      float peakRing = exp(-pow((uv.y - 0.62) / 0.09, 2.0)) * exp(-pow(rel.x / 0.56, 2.0)) * 0.68;

      // Keep climbing line & peak spire clear
      float spineWindow = 1.0 - 0.42 * exp(-pow((rel.x - 0.01) / 0.11, 2.0)) * smoothstep(0.38, 0.68, uv.y);
      float scrollOpen = 1.0 - uProgress * 0.16 * exp(-pow(rel.x / 0.22, 2.0));

      float envelope = (flankCollar * 0.90 + valleyMist + peakRing) * spineWindow * scrollOpen;
      float billow = smoothstep(0.36, 0.70, cloudShape + envelope * 0.26);
      float alpha = billow * envelope * 0.80;

      // Strict upper fade below upper sky so sky behind peak remains crystal sharp and blue
      alpha *= smoothstep(0.06, 0.22, uv.y) * smoothstep(0.76, 0.58, uv.y);
      gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.76));
    }
  }
`;

export function VolumetricCloudsCanvas({
  layer,
  progressRef,
  mouseRef,
  reducedMotion,
  className = "",
}: VolumetricCloudsCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      premultipliedAlpha: false,
      antialias: false,
      powerPreference: "high-performance",
    });
    if (!gl) return;

    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "aPosition");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(program, "uTime");
    const uResolution = gl.getUniformLocation(program, "uResolution");
    const uMouse = gl.getUniformLocation(program, "uMouse");
    const uProgress = gl.getUniformLocation(program, "uProgress");
    const uLayer = gl.getUniformLocation(program, "uLayer");

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const scale = Math.min(window.devicePixelRatio || 1, 1.5) * 0.7;
      const w = Math.max(320, Math.floor(rect.width * scale));
      const h = Math.max(180, Math.floor(rect.height * scale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let rafId = 0;
    const start = performance.now();

    const draw = (now: number) => {
      const elapsed = reducedMotion ? 14.0 : (now - start) * 0.001;
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uResolution, canvas.width, canvas.height);
      gl.uniform2f(uMouse, mouseRef.current.x, mouseRef.current.y);
      gl.uniform1f(uProgress, progressRef.current);
      gl.uniform1f(uLayer, layer === "back" ? 0.0 : 1.0);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [layer, mouseRef, progressRef, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block h-full w-full ${className}`}
    />
  );
}
