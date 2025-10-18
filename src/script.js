import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

const canvas = document.querySelector('.webgl')
const scene = new THREE.Scene()

const count = 50
const positionsArray = new Float32Array(count * 3 * 3)
for (let i = 0; i < positionsArray.length; i++) {
  positionsArray[i] = (Math.random() - 0.5) * 4
}
const triangleGeometry = new THREE.BufferGeometry()
triangleGeometry.setAttribute('position', new THREE.BufferAttribute(positionsArray, 3))
const triangleWire = new THREE.WireframeGeometry(triangleGeometry)
const triangleMaterial = new THREE.LineBasicMaterial({ color: 0x00ff99 })
const triangleWireframe = new THREE.LineSegments(triangleWire, triangleMaterial)
scene.add(triangleWireframe)

const sphereGeometry = new THREE.SphereGeometry(0.8, 32, 32)
const sphereWire = new THREE.WireframeGeometry(sphereGeometry)
const sphereMaterial = new THREE.LineBasicMaterial({ color: 0x0000ff })
const sphereWireframe = new THREE.LineSegments(sphereWire, sphereMaterial)
scene.add(sphereWireframe)

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 100)
camera.position.z = 6
scene.add(camera)

const renderer = new THREE.WebGLRenderer({ canvas })
renderer.setSize(window.innerWidth, window.innerHeight)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

function tick() {
  triangleWireframe.rotation.x += 0.001
  triangleWireframe.rotation.y += 0.002
  sphereWireframe.rotation.x += 0.0015
  sphereWireframe.rotation.y += 0.0025
  controls.update()
  renderer.render(scene, camera)
  requestAnimationFrame(tick)
}
tick()
