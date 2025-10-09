import { Form, Input, Button } from 'antd'
import { EyeOutlined, EyeInvisibleOutlined } from '@ant-design/icons'
import { useAuth } from '../context/auth-context'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import GlossyButton from '../common-components/button'
import BackButton from '../common-components/back-button'
import './login-page.css'
import { useState } from 'react'

const Login: React.FC = () => {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)

  const onFinish = (values: { username: string; password: string }) => {
    if (login(values.username, values.password)) {
      navigate('/dashboard')
    }
  }

  return (
    <motion.div
      className="login-container"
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
        <h1 className="login-header">Login</h1>
        <Form onFinish={onFinish} layout="vertical" className="form-content">
          <Form.Item
            name="username"
            rules={[{ required: true, message: 'Please input your username!' }]}
          >
            <Input placeholder="Username" className="input-field" />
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
              className="login-button"
            >
              Login
            </GlossyButton>
          </Form.Item>
          <p className="link-message">
            Don't have an account?{' '}
            <span className="gradient-link" onClick={() => navigate('/signup')}>
              Sign up
            </span>
          </p>
        </Form>
      </div>
    </motion.div>
  )
}

export default Login