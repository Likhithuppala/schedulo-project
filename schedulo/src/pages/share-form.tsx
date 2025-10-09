import { Input, List } from 'antd'
import { SearchOutlined, SendOutlined } from '@ant-design/icons'
import { useEvents } from '../context/event-context'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useState } from 'react'
import BackButton from '../common-components/back-button'
import './share-form.css'
import GlossyButton from '../common-components/button'

const ShareForm: React.FC = () => {
  const { sharedForms, shareForm } = useEvents()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [search, setSearch] = useState('')

  const handleShare = () => {
    shareForm(
      {
        profilePhoto: 'https://example.com/photo.jpg',
        title: 'Shared Event',
        date: '2025-10-01',
        time: '10:00',
        description: 'Shared desc',
        email,
        reminders: [],
      },
      email
    )
    setEmail('')
  }

  const filteredForms = sharedForms.filter((s) =>
    s.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <motion.div
      className="share-form-container"
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '-100%' }}
    >
    <BackButton className="back-button" to="/dashboard" />
      <div className="form-container">
        <h2 className="share-header">Share Form</h2>
        <div className="email-section">
          <Input
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input-field"
            prefix={<SendOutlined />}
          />
          <SendOutlined className="share-icon" onClick={handleShare} />
        </div>
        <Input
          placeholder="Search shared forms"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input-field"
          prefix={<SearchOutlined />}
        />
        <div className="empty-space">
          {filteredForms.length === 0 ? (
            <p>No shared forms yet.</p>
          ) : (
            <List
              className="event-list"
              dataSource={filteredForms}
              renderItem={(form) => (
                <List.Item className="event-item">
                  <img src={form.profilePhoto} alt="photo" className="event-photo" />
                  <div className="event-details">
                    <h3>{form.title}</h3>
                    <p>{form.date} {form.time}</p>
                    <p>Receiver: {form.email}</p>
                    <p>Reminders: {form.reminders.map((r) => r.time).join(', ')}</p>
                  </div>
                  <GlossyButton
                    onClick={() => navigate(`/event-editor/create?formId=${form.id}`)}
                    className="set-reminder-button"
                  >
                    Set Remainder
                  </GlossyButton>
                </List.Item>
              )}
            />
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default ShareForm