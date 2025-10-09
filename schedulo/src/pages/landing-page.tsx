import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import GlossyButton from '../common-components/button'
import './landing-page.css'

const Landing: React.FC = () => {
  const navigate = useNavigate()

  return (
    <motion.div
      className="landing-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseMove={(e) => {
        const ripple = document.querySelector('.ripple-shader') as HTMLElement
        if (ripple) {
          ripple.style.left = `${e.clientX - 100}px`
          ripple.style.top = `${e.clientY - 100}px`
        }
      }}
    >
      <div className="ripple-shader"></div>
      <video
        className="background-video"
        autoPlay
        loop
        muted
        src="/videos/landing-bg.mp4"
      >
        <source src="/videos/landing-bg.mp4" type="video/mp4" />
        Your browser does not support the video tag. Please use a modern browser.
      </video>
      <div className="content">
        <h1 className="landing-header">Schedulo</h1>
        <p className="subtitle">Manage your events with ease</p>
        <GlossyButton
          className="landing-button"
          onClick={() => navigate('/login')}
        >
          Get Started
        </GlossyButton>
      </div>
    </motion.div>
  )
}

export default Landing