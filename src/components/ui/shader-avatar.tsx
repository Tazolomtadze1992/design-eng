"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const VERTEX_SHADER_SOURCE = `#version 300 es
precision mediump float;
layout(location = 0) in vec4 a_position;
void main() { gl_Position = a_position; }`;

const FRAGMENT_SHADER_SOURCE = `#version 300 es
precision mediump float;

uniform float u_time;
uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform vec4 u_colorBack;
uniform vec4 u_colorFront;

out vec4 fragColor;

#define TWO_PI 6.28318530718
#define PI 3.14159265358979323846

const int bayer8x8[64] = int[64](
   0, 32,  8, 40,  2, 34, 10, 42,
  48, 16, 56, 24, 50, 18, 58, 26,
  12, 44,  4, 36, 14, 46,  6, 38,
  60, 28, 52, 20, 62, 30, 54, 22,
   3, 35, 11, 43,  1, 33,  9, 41,
  51, 19, 59, 27, 49, 17, 57, 25,
  15, 47,  7, 39, 13, 45,  5, 37,
  63, 31, 55, 23, 61, 29, 53, 21
);

float getBayerValue(vec2 uv) {
  ivec2 pos = ivec2(mod(uv, 8.0));
  int index = pos.y * 8 + pos.x;
  return float(bayer8x8[index]) / 64.0;
}

void main() {
  float t = .5 * u_time;
  vec2 uv = gl_FragCoord.xy / u_resolution.xy;

  float pxSize = 1.00 * u_pixelRatio;
  vec2 pxSizeUv = gl_FragCoord.xy;
  pxSizeUv -= .5 * u_resolution;
  pxSizeUv /= pxSize;
  uv = floor(pxSizeUv) * pxSize / u_resolution.xy + .5 - .5;

  float r = 90.00 * PI / 180.;
  mat2 rot = mat2(cos(r), sin(r), -sin(r), cos(r));
  vec2 shape_uv = uv + vec2(0.00, 0.00);
  shape_uv *= u_resolution.xy / u_pixelRatio / 0.10;
  shape_uv = rot * shape_uv + .5;
  vec2 ditheringNoise_uv = uv * u_resolution;

  shape_uv *= 0.0018;
  float d = 1.0 - pow(length(shape_uv), 2.0);
  vec3 pos = vec3(shape_uv, sqrt(max(d, 0.0)));
  vec3 lightPos = normalize(vec3(cos(1.5 * t), 0.8, sin(1.25 * t)));
  float shape = 0.5 + 0.5 * dot(lightPos, pos);
  shape *= step(0.0, d);

  float dithering = getBayerValue(pxSizeUv) - 0.5;
  float res = step(.5, shape + dithering);

  vec3 fgColor = u_colorFront.rgb * u_colorFront.a;
  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  vec3 color = fgColor * res + bgColor * (1. - u_colorFront.a * res);
  float opacity = u_colorFront.a * res + u_colorBack.a * (1. - u_colorFront.a * res);

  fragColor = vec4(color, opacity);
}`;

function createShader(
  gl: WebGL2RenderingContext,
  type: number,
  source: string
) {
  const shader = gl.createShader(type);

  if (!shader) {
    return null;
  }

  gl.shaderSource(shader, source);
  gl.compileShader(shader);

  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    return shader;
  }

  gl.deleteShader(shader);
  return null;
}

function createProgram(gl: WebGL2RenderingContext) {
  const vertexShader = createShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SOURCE);
  const fragmentShader = createShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SOURCE);

  if (!vertexShader || !fragmentShader) {
    if (vertexShader) {
      gl.deleteShader(vertexShader);
    }

    if (fragmentShader) {
      gl.deleteShader(fragmentShader);
    }

    return null;
  }

  const program = gl.createProgram();

  if (!program) {
    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);
    return null;
  }

  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);
  gl.deleteShader(vertexShader);
  gl.deleteShader(fragmentShader);

  if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
    return program;
  }

  gl.deleteProgram(program);
  return null;
}

function parseCssColor(value: string): [number, number, number, number] {
  const channels = value.match(/[\d.]+/g);

  if (!channels || channels.length < 3) {
    return [0.07, 0.07, 0.08, 0.92];
  }

  const [r, g, b, a = "1"] = channels;

  return [
    Number.parseFloat(r) / 255,
    Number.parseFloat(g) / 255,
    Number.parseFloat(b) / 255,
    Number.parseFloat(a),
  ];
}

type ShaderAvatarProps = {
  className?: string;
};

export function ShaderAvatar({ className }: ShaderAvatarProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isSupported, setIsSupported] = useState(true);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;

    if (!wrapper || !canvas) {
      return;
    }

    const gl = canvas.getContext("webgl2", {
      alpha: true,
      antialias: true,
      premultipliedAlpha: true,
    });

    if (!gl) {
      setIsSupported(false);
      return;
    }

    const program = createProgram(gl);

    if (!program) {
      setIsSupported(false);
      return;
    }

    setIsSupported(true);

    const positionBuffer = gl.createBuffer();

    if (!positionBuffer) {
      gl.deleteProgram(program);
      setIsSupported(false);
      return;
    }

    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );
    gl.useProgram(program);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.clearColor(0, 0, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    const timeLocation = gl.getUniformLocation(program, "u_time");
    const resolutionLocation = gl.getUniformLocation(program, "u_resolution");
    const pixelRatioLocation = gl.getUniformLocation(program, "u_pixelRatio");
    const colorBackLocation = gl.getUniformLocation(program, "u_colorBack");
    const colorFrontLocation = gl.getUniformLocation(program, "u_colorFront");

    const frontColor = parseCssColor(getComputedStyle(wrapper).color);
    const pixelRatio = () => Math.min(window.devicePixelRatio || 1, 2);

    const resizeCanvas = () => {
      const rect = wrapper.getBoundingClientRect();
      const width = Math.max(1, Math.round(rect.width * pixelRatio()));
      const height = Math.max(1, Math.round(rect.height * pixelRatio()));

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }

      gl.viewport(0, 0, width, height);
    };

    resizeCanvas();

    const resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(wrapper);

    let frameId = 0;
    const startTime = performance.now();

    const render = (now: number) => {
      resizeCanvas();
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(program);
      gl.uniform1f(timeLocation, (now - startTime) / 1000);
      gl.uniform2f(resolutionLocation, canvas.width, canvas.height);
      gl.uniform1f(pixelRatioLocation, pixelRatio());
      gl.uniform4f(colorBackLocation, 0, 0, 0, 0);
      gl.uniform4f(
        colorFrontLocation,
        frontColor[0],
        frontColor[1],
        frontColor[2],
        0.52
      );
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      frameId = window.requestAnimationFrame(render);
    };

    frameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      gl.deleteBuffer(positionBuffer);
      gl.deleteProgram(program);
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      className={cn(
        "relative h-[44px] w-[44px] shrink-0 overflow-hidden rounded-full border border-border/40 bg-foreground/[0.01] text-foreground",
        className
      )}
      aria-hidden
    >
      {isSupported ? (
        <canvas ref={canvasRef} className="block h-full w-full" />
      ) : (
        <div className="h-full w-full bg-foreground/[0.04]" />
      )}
    </div>
  );
}
