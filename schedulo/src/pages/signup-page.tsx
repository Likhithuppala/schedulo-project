import { Form, Input, Button } from 'antd'
import { EyeOutlined, EyeInvisibleOutlined } from '@ant-design/icons'
import { useAuth } from '../context/auth-context'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import GlossyButton from '../common-components/button'
import BackButton from '../common-components/back-button'
import './signup-page.css'
import { useState } from 'react'

const Signup: React.FC = () => {
  const { signup } = useAuth()
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)

  const onFinish = (values: { username: string; password: string; email: string }) => {
    if (signup(values.username, values.password, values.email)) {
      navigate('/dashboard')
    }
  }

  return (
    <motion.div
      className="signup-container"
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '-100%' }}
      transition={{ duration: 0.5 }}
    >
      <video
        className="background-video"
        autoPlay
        loop
        muted
        src="/videos/ripple.mp4"
      />
    <BackButton className="back-button" to="/landing-page" />
      <div className="form-container">
        <h1 className="signup-header">Sign Up</h1>
        <Form onFinish={onFinish} layout="vertical" className="form-content">
          <Form.Item
            name="username"
            rules={[{ required: true, message: 'Please input your username!' }]}
          >
            <Input placeholder="Username" className="input-field" />
          </Form.Item>
          <Form.Item
            name="email"
            rules={[{ required: true, message: 'Please input your email!', type: 'email' }]}
          >
            <Input placeholder="Email" className="input-field" />
          </Form.Item>
          <Form.Item
            name="password"
            rules={[{ required: true, message: 'Please input your password!' }]}
          >
            <Input
              placeholder="Password"
              type={showPassword ? 'text' : 'password'}
              className="input-field"
              suffix={
                <Button
                  type="link"
                  onClick={() => setShowPassword(!showPassword)}
                  icon={showPassword ? <EyeOutlined /> : <EyeInvisibleOutlined />}
                />
              }
            />
          </Form.Item>
          <Form.Item>
            <GlossyButton
              type="primary"
              htmlType="submit"
              className="signup-button"onClick={() => navigate('/login')}
            >
              Sign Up
            </GlossyButton>
          </Form.Item>
          <p className="link-message">
            Already have an account?{' '}
            <span className="gradient-link" onClick={() => navigate('/login')}>
              Login
            </span>
          </p>
        </Form>
      </div>
    </motion.div>
  )
}

export default Signup