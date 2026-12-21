"use client"

import { useEffect, useRef, type RefObject } from "react"
import * as THREE from "three"

export type EarthPose = {
  progress: number
  intro: number
  opacity: number
  mobile: boolean
}

type EarthCanvasProps = {
  poseRef: RefObject<EarthPose>
  activeRef: RefObject<boolean>
  onFail: () => void
}

// Earth day map: NASA Blue Marble Next Generation, July 2004.
// Source: https://assets.science.nasa.gov/content/dam/science/esd/eo/images/bmng/bmng-base/july/world.200407.3x5400x2700.jpg
// Display grade lifts crushed ocean blacks so the globe reads against Raz navy.
// Cloud mask derived from NASA Blue Marble: Land Surface, Ocean Color, Sea Ice and Clouds.
// Source: https://commons.wikimedia.org/wiki/File:Land_ocean_ice_cloud_hires.jpg
// NASA imagery is generally not subject to copyright in the United States.
// Credit: NASA Goddard Space Flight Center. No NASA endorsement is implied.
// https://www.nasa.gov/nasa-brand-center/images-and-media/

const EARTH_VERT = `
out vec2 vUv;
out vec3 vWorldNormal;
out vec3 vWorldPos;
void main() {
  vUv = uv;
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  vWorldPos = (modelMatrix * vec4(position, 1.0)).xyz;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`

const EARTH_FRAG = `
uniform sampler2D uDayMap;
uniform vec3 uSunDirection;
uniform float uOpacity;
uniform float uGoldMix;
in vec2 vUv;
in vec3 vWorldNormal;
in vec3 vWorldPos;
out vec4 fragColor;
vec3 linearToSrgb(vec3 c) {
  return mix(c * 12.92, 1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), c));
}
void main() {
  vec3 day = texture(uDayMap, vUv).rgb;
  day = pow(max(day, vec3(0.0)), vec3(0.9)) * 1.12;
  vec3 normal = normalize(vWorldNormal);
  vec3 sun = normalize(uSunDirection);
  float ndotl = dot(normal, sun);
  float light = smoothstep(-0.18, 0.32, ndotl);
  vec3 night = day * vec3(0.2, 0.26, 0.4) + vec3(0.016, 0.03, 0.06);
  vec3 color = mix(night, day, light);
  vec3 viewDir = normalize(cameraPosition - vWorldPos);
  float fresnel = pow(1.0 - max(dot(viewDir, normal), 0.0), 2.4);
  float terminator = smoothstep(-0.18, 0.1, ndotl) * smoothstep(0.38, 0.02, ndotl);
  vec3 rim = mix(vec3(0.28, 0.52, 0.95), vec3(0.84, 0.70, 0.42), 0.22 + terminator * 0.55 + uGoldMix * 0.35);
  color += rim * fresnel * mix(0.12, 0.62, light);
  fragColor = vec4(linearToSrgb(color), uOpacity);
}
`

const CLOUD_FRAG = `
uniform sampler2D uCloudMap;
uniform vec3 uSunDirection;
uniform float uOpacity;
in vec2 vUv;
in vec3 vWorldNormal;
out vec4 fragColor;
void main() {
  float clouds = texture(uCloudMap, vUv).r;
  float light = smoothstep(-0.18, 0.38, dot(normalize(vWorldNormal), normalize(uSunDirection)));
  vec3 color = mix(vec3(0.22, 0.28, 0.38), vec3(0.96, 0.97, 0.99), light);
  color = mix(color * 12.92, 1.055 * pow(max(color, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), color));
  fragColor = vec4(color, clouds * uOpacity * 0.5);
}
`

const ATMOS_VERT = `
out vec3 vWorldNormal;
out vec3 vWorldPos;
void main() {
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  vWorldPos = (modelMatrix * vec4(position, 1.0)).xyz;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`

const ATMOS_FRAG = `
uniform vec3 uSunDirection;
uniform float uOpacity;
uniform float uGoldMix;
in vec3 vWorldNormal;
in vec3 vWorldPos;
out vec4 fragColor;
void main() {
  vec3 normal = normalize(vWorldNormal);
  vec3 viewDir = normalize(cameraPosition - vWorldPos);
  float fresnel = pow(1.0 - abs(dot(viewDir, normal)), 2.35);
  float sun = smoothstep(-0.35, 0.55, dot(normal, normalize(uSunDirection)));
  vec3 blue = vec3(0.28, 0.52, 0.95);
  vec3 gold = vec3(0.84, 0.70, 0.42);
  vec3 glow = mix(blue, gold, uGoldMix);
  glow = mix(glow * 12.92, 1.055 * pow(max(glow, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), glow));
  fragColor = vec4(glow, fresnel * mix(0.18, 0.72, sun) * uOpacity);
}
`

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)))
  return t * t * (3 - 2 * t)
}

function poseFromProgress(progress: number, intro: number, mobile: boolean) {
  const emerge = smoothstep(0.08, 0.88, intro)
  const settle = smoothstep(0.28, 0.46, progress)
  const aside = smoothstep(0.52, 0.7, progress)
  const hold = smoothstep(0.7, 0.86, progress)
  const exit = smoothstep(0.92, 1, progress)

  const scale = mobile
    ? lerp(1.12, 0.74, emerge) * lerp(1, 0.7, exit)
    : lerp(1.42, 1.02, emerge) * lerp(1, 0.92, settle) * lerp(1, 0.72, exit)

  const x = mobile ? 0 : lerp(0, 0.08, settle) + lerp(0, 0.62, aside) * (1 - exit * 0.35)
  const y = lerp(-0.38, mobile ? -0.04 : 0.02, emerge) + lerp(0, -0.12, exit)
  const rotY = lerp(2.35, 0.55, smoothstep(0.12, 0.7, progress)) + progress * 0.22
  const rotX = lerp(0.26, 0.14, emerge) + hold * 0.03
  const sunX = lerp(0.48, 0.28, emerge)
  const sunY = lerp(0.18, 0.26, emerge)
  const sunZ = lerp(0.78, 0.92, emerge)
  const goldMix = 0.22 + hold * 0.52

  return { scale, x, y, rotY, rotX, sunX, sunY, sunZ, goldMix }
}

export function EarthCanvas({ poseRef, activeRef, onFail }: EarthCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" })
    } catch {
      onFail()
      return
    }

    if (!renderer.getContext()) {
      renderer.dispose()
      onFail()
      return
    }

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 20)
    camera.position.set(0, 0, 3.15)

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    mount.appendChild(renderer.domElement)

    const loader = new THREE.TextureLoader()
    const dayMap = loader.load("/textures/earth/earth-day.jpg")
    const cloudMap = loader.load("/textures/earth/earth-clouds.jpg")
    dayMap.colorSpace = THREE.SRGBColorSpace
    dayMap.wrapS = THREE.RepeatWrapping
    dayMap.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy())
    cloudMap.wrapS = THREE.RepeatWrapping
    cloudMap.anisotropy = dayMap.anisotropy

    const sunUniform = { value: new THREE.Vector3(0.42, 0.28, 0.86) }
    const earthMat = new THREE.ShaderMaterial({
      uniforms: {
        uDayMap: { value: dayMap },
        uSunDirection: sunUniform,
        uOpacity: { value: 0 },
        uGoldMix: { value: 0.22 },
      },
      vertexShader: EARTH_VERT,
      fragmentShader: EARTH_FRAG,
      transparent: true,
      glslVersion: THREE.GLSL3,
    })
    const cloudMat = new THREE.ShaderMaterial({
      uniforms: {
        uCloudMap: { value: cloudMap },
        uSunDirection: sunUniform,
        uOpacity: { value: 0 },
      },
      vertexShader: EARTH_VERT,
      fragmentShader: CLOUD_FRAG,
      transparent: true,
      depthWrite: false,
      glslVersion: THREE.GLSL3,
    })
    const atmosMat = new THREE.ShaderMaterial({
      uniforms: {
        uSunDirection: sunUniform,
        uOpacity: { value: 0 },
        uGoldMix: { value: 0.22 },
      },
      vertexShader: ATMOS_VERT,
      fragmentShader: ATMOS_FRAG,
      transparent: true,
      side: THREE.BackSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      glslVersion: THREE.GLSL3,
    })

    const earth = new THREE.Mesh(new THREE.SphereGeometry(1, 96, 64), earthMat)
    const clouds = new THREE.Mesh(new THREE.SphereGeometry(1.018, 80, 56), cloudMat)
    const atmosphere = new THREE.Mesh(new THREE.SphereGeometry(1.12, 64, 48), atmosMat)
    const globe = new THREE.Group()
    globe.add(earth, clouds, atmosphere)
    scene.add(globe)

    const current = {
      scale: 1.6,
      x: 0,
      y: -0.7,
      rotY: 2.35,
      rotX: 0.42,
      sunX: 0.85,
      sunY: -0.15,
      sunZ: -0.45,
      goldMix: 0.22,
      opacity: 0,
    }

    let frame = 0
    let running = true
    const startedAt = performance.now()

    const resize = () => {
      const width = mount.clientWidth || window.innerWidth
      const height = mount.clientHeight || window.innerHeight
      camera.aspect = width / Math.max(height, 1)
      camera.updateProjectionMatrix()
      renderer.setSize(width, height, false)
    }

    const render = () => {
      if (!running) return
      frame = window.requestAnimationFrame(render)
      if (!activeRef.current) return

      const pose = poseRef.current
      if (!pose) return
      const target = poseFromProgress(pose.progress, pose.intro ?? 0, pose.mobile)
      const ease = 0.085
      current.scale = lerp(current.scale, target.scale, ease)
      current.x = lerp(current.x, target.x, ease)
      current.y = lerp(current.y, target.y, ease)
      current.rotY = lerp(current.rotY, target.rotY, ease)
      current.rotX = lerp(current.rotX, target.rotX, ease)
      current.sunX = lerp(current.sunX, target.sunX, ease)
      current.sunY = lerp(current.sunY, target.sunY, ease)
      current.sunZ = lerp(current.sunZ, target.sunZ, ease)
      current.goldMix = lerp(current.goldMix, target.goldMix, ease)
      current.opacity = lerp(current.opacity, pose.opacity, 0.12)

      const drift = ((performance.now() - startedAt) / 1000) * 0.012
      globe.scale.setScalar(current.scale)
      globe.position.set(current.x, current.y, 0)
      earth.rotation.set(current.rotX, current.rotY, 0)
      clouds.rotation.set(current.rotX, current.rotY + drift, 0)
      atmosphere.rotation.copy(earth.rotation)

      sunUniform.value.set(current.sunX, current.sunY, current.sunZ).normalize()
      earthMat.uniforms.uOpacity.value = current.opacity
      earthMat.uniforms.uGoldMix.value = current.goldMix
      cloudMat.uniforms.uOpacity.value = current.opacity
      atmosMat.uniforms.uOpacity.value = current.opacity
      atmosMat.uniforms.uGoldMix.value = current.goldMix

      renderer.render(scene, camera)
    }

    resize()
    render()
    window.addEventListener("resize", resize)

    return () => {
      running = false
      window.cancelAnimationFrame(frame)
      window.removeEventListener("resize", resize)
      earth.geometry.dispose()
      clouds.geometry.dispose()
      atmosphere.geometry.dispose()
      earthMat.dispose()
      cloudMat.dispose()
      atmosMat.dispose()
      dayMap.dispose()
      cloudMap.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [activeRef, onFail, poseRef])

  return <div ref={mountRef} className="hero-earth-canvas" />
}

export default EarthCanvas
