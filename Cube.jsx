import { useRef } from "react"
import { useFrame, useLoader } from "@react-three/fiber"
import { TextureLoader } from "three"

export default function Cube() {

  const mesh = useRef()

  useFrame((state, delta) => {
    mesh.current.rotation.x += delta * 0.4
    mesh.current.rotation.y += delta * 0.4
    mesh.current.rotation.z += delta * 0.4
  })

  const texture1 = useLoader(TextureLoader, "/assets/img1.jpg")
  const texture2 = useLoader(TextureLoader, "/assets/img2.jpg")
  const texture3 = useLoader(TextureLoader, "/assets/img3.jpg")
  const texture4 = useLoader(TextureLoader, "/assets/img4.jpg")
  const texture5 = useLoader(TextureLoader, "/assets/img5.jpg")
  const texture6 = useLoader(TextureLoader, "/assets/img6.jpg")

  return (
    <mesh ref={mesh}>
      <boxGeometry args={[2.5,2.5,2.5]} />

      <meshStandardMaterial attach="material-0" map={texture1} />
      <meshStandardMaterial attach="material-1" map={texture2} />
      <meshStandardMaterial attach="material-2" map={texture3} />
      <meshStandardMaterial attach="material-3" map={texture4} />
      <meshStandardMaterial attach="material-4" map={texture5} />
      <meshStandardMaterial attach="material-5" map={texture6} />

    </mesh>
  )
}