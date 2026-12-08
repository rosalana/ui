import { section, type Article } from "../schema";

export default {
  title: "Sandbox",
  description:
    "A lightweight WebGL wrapper for shader effects: gradients, ambient backgrounds and animated GLSL, with playback, uniforms, modules, textures and frame export.",
  links: [
    { label: "Full documentation on GitHub", href: "https://github.com/rosalana/sandbox#readme", icon: "mdi:github" },
    { label: "npm", href: "https://www.npmjs.com/package/@rosalana/sandbox", icon: "mdi:npm" },
  ],
  sections: [
    section(
      "overview",
      "What Sandbox is",
      "Sandbox comes from @rosalana/sandbox and @rosalana/ui re-exports all of it, so apps import it from @rosalana/ui and don't install it on their own. It draws a fragment shader on a fullscreen quad and handles the WebGL context, the render loop, uniforms and textures. It runs on WebGL1 and WebGL2 and picks the version from the shader. By design it has no multi-pass rendering, no 3D scene graph and no custom geometry. This page covers what an app needs most often; the README on GitHub documents every method and option.",
    ),
    section(
      "usage",
      "Create it in a component",
      "Sandbox needs a canvas and WebGL, so create it in onMounted (the server has neither) and destroy it in onUnmounted to free the GPU resources and listeners. Keep the instance in a shallowRef so Vue doesn't make the WebGL context reactive. A fragment shader is enough, the vertex shader is built in, and autoplay starts the render loop right away.",
      `<script setup lang="ts">
import { onMounted, onUnmounted, ref, shallowRef } from "vue";
import { Sandbox } from "@rosalana/ui";

const canvas = ref<HTMLCanvasElement>();
const sandbox = shallowRef<Sandbox>();

const fragment = \`precision mediump float;
uniform vec2 u_resolution;
uniform float u_time;

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution;
  gl_FragColor = vec4(uv, 0.5 + 0.5 * sin(u_time), 1.0);
}\`;

onMounted(() => {
  sandbox.value = Sandbox.create(canvas.value!, { fragment });
});

onUnmounted(() => sandbox.value?.destroy());
</script>

<template>
  <canvas ref="canvas" class="size-full rounded-2xl" @click="sandbox?.toggle()" />
</template>`,
      "vue",
    ),
    section(
      "playback",
      "Playback and static frames",
      "play, pause and toggle control the loop and isPlaying tells whether it runs. playAt starts from a given second and pauseAt stops on one, handy for an intro that should settle. For a still image (a thumbnail, a gradient background) turn autoplay off and draw one frame with render, or renderAt for the same frame every time. The loop pauses on its own while the canvas is out of view (pauseWhenHidden) and fps caps the frame rate. Every method returns the instance, so calls chain.",
      `sandbox.play();
sandbox.pause();
sandbox.toggle();

sandbox.playAt(2.5);  // play from 2.5 s
sandbox.pauseAt(10);  // stop at 10 s

// One deterministic frame, no loop
const still = Sandbox.create(canvas, { fragment, autoplay: false });
still.renderAt(1.5);

sandbox.setUniforms({ u_color: [1, 0, 0] }).time(2.5).render();`,
    ),
    section(
      "uniforms",
      "Uniforms",
      "u_resolution (vec2), u_time (float), u_delta (float), u_mouse (vec2) and u_frame (int) are filled every frame and available everywhere, imported module functions included, without declaring them. Your own uniforms are declared in GLSL and set from JavaScript, one by one or in bulk, or upfront with the uniforms option. Numbers are always floats, arrays become vectors.",
      `sandbox.setUniform<number>("u_intensity", 0.8);
sandbox.setUniforms({ u_intensity: 0.75, u_color: [1, 0.2, 0.3] });

const intensity = sandbox.getUniform<number>("u_intensity");`,
    ),
    section(
      "hooks",
      "Hooks",
      "hook runs a callback every frame, before or after the render. It receives the clock state (time, delta, frame, running and a smoothed fps) and returns a function that removes it. A hook that returns false removes itself, which is how pauseAt works. Use a before hook to compute values on the CPU and an after hook to sync state with Vue. onBeforeRender and onAfterRender in the options do the same from creation.",
      `sandbox.hook(({ time }) => {
  sandbox.setUniform("u_intensity", (Math.sin(time) + 1) / 2);
}, "before");

const remove = sandbox.hook(({ fps }) => console.log(fps), "after");
remove();

// Runs for 5 seconds, then removes itself
sandbox.hook(({ time }) => {
  if (time > 5) return false;
}, "after");`,
    ),
    section(
      "modules",
      "Shader modules",
      "Modules are reusable GLSL snippets imported into a shader with #import. Sandbox pulls in the function with the helpers and uniforms it needs and namespaces all of it, so imports never collide. It ships a built-in \"sandbox\" module (still in beta, it may change) and defineModule registers your own, once per name. A module can declare options that map friendly names to uniforms: reference one with @function.option in GLSL and set it with module() from JavaScript. availableModules lists the registered modules and compile shows the final GLSL.",
      [
        {
          filename: "shader.frag",
          language: "glsl",
          code: `#version 300 es
precision mediump float;
out vec4 fragColor;
in vec2 v_texcoord;

#import hex from "sandbox"
#import glow from "effects"

void main() {
  vec3 base = hex(0xFF5733);
  fragColor = vec4(glow(base, @glow.intensity), 1.0);
}`,
        },
        {
          filename: "setup.ts",
          language: "ts",
          code: `import { Sandbox } from "@rosalana/ui";

Sandbox.defineModule("effects", effectsSource, {
  glow: {
    intensity: { uniform: "u_intensity", default: 0.5 },
  },
});

const sandbox = Sandbox.create(canvas, { fragment: shaderSource });
sandbox.module("glow", { intensity: 0.8 });

Sandbox.availableModules();
Sandbox.compile(shaderSource); // the GLSL after imports`,
        },
      ],
    ),
    section(
      "textures",
      "Textures",
      "setTexture binds an image, canvas or video to a sampler2D uniform and picks a texture unit by itself. Options set the wrapping (clamp, repeat, mirror), the filters (linear, nearest) and flipY. A video re-uploads its pixels every frame; an animated canvas does so with dynamic: true. removeTexture frees the GPU memory. Textures can also be passed upfront with the textures option.",
      `sandbox.setTexture("u_photo", image);
sandbox.setTexture("u_mask", mask, { wrap: "repeat", minFilter: "nearest" });
sandbox.setTexture("u_video", video);                       // dynamic by default
sandbox.setTexture("u_canvas", canvas, { dynamic: true });

sandbox.removeTexture("u_mask");`,
    ),
    section(
      "export",
      "Export and streaming",
      "exportAsURL, exportAsBlob and exportAsImage capture the current frame, reliably right after render or renderAt. To capture while the loop runs, turn on preserveDrawingBuffer. stream returns a MediaStream of the canvas for recording or a WebRTC call.",
      `const url = sandbox.renderAt(1.5).exportAsURL("image/png");

const blob = await sandbox.renderAt(1.5).exportAsBlob("image/jpeg", 0.9);
await fetch("/upload", { method: "POST", body: blob });

const recorder = new MediaRecorder(sandbox.stream(30));
recorder.start();`,
    ),
    section(
      "errors",
      "Errors",
      "Shader and WebGL errors go to the onError callback (console.error by default) instead of throwing. The error has a code from the table below, and compile errors carry the shaderType and the lines that failed. Show a static fallback when the context can't be created.",
      `Sandbox.create(canvas, {
  fragment,
  onError: (error) => {
    if (error.code === "CONTEXT_ERROR") showFallback.value = true;
    else console.error(error.message, error.lines);
  },
});`,
      "ts",
      {
        table: {
          columns: ["Code", "When"],
          rows: [
            ["`CONTEXT_ERROR`", "WebGL isn't supported or the context couldn't be created"],
            ["`SHADER_ERROR`", "A shader failed to compile, its version doesn't match, an import has a syntax error or a function is missing"],
            ["`PROGRAM_ERROR`", "The shader program failed to link"],
            ["`VALIDATION_ERROR`", "The vertex and fragment shaders have different versions"],
            ["`MODULE_ERROR`", "A module or a function in it doesn't exist, its name is reserved or it's defined twice"],
            ["`TEXTURE_ERROR`", "A texture couldn't be created or there are no texture units left"],
            ["`UNKNOWN_ERROR`", "An unexpected error in a callback (onLoad, a hook)"],
          ],
        },
      },
    ),
  ],
} satisfies Article;
