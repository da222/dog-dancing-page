import Layout from './components/Layout.jsx'
import DancingDog from './components/DancingDog.jsx'
import AnimationControls from './components/AnimationControls.jsx'
import useAnimation from './hooks/useAnimation.js'

export default function App() {
  const anim = useAnimation()

  return (
    <Layout>
      <DancingDog
        isPlaying={anim.isPlaying}
        dance={anim.dance}
        speed={anim.speed}
        treats={anim.treats}
        onToggle={anim.toggle}
      />
      <AnimationControls {...anim} />
    </Layout>
  )
}
