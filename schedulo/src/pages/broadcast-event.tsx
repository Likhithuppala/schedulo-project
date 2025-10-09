import { Input } from 'antd'
import { useEvents } from '../context/event-context'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useState } from 'react'
import GlossyButton from '../common-components/button'
import BackButton from '../common-components/back-button'
import './broadcast-event.css'

const BroadcastEvent: React.FC = () => {
  const { setBroadcastPath } = useEvents()
  const navigate = useNavigate()
  const [broadcastGroup, setBroadcastGroup] = useState('')
  const [selectedEventId, setSelectedEventId] = useState<number | null>(null)

  const handleBroadcast = () => {
    if (selectedEventId) {
      setBroadcastPath(selectedEventId, broadcastGroup)
      setBroadcastGroup('')
      navigate('/dashboard')
    }
  }

  return (
    <motion.div
      className="broadcast-event-container"
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '-100%' }}
    >
    <BackButton className="back-button" to="/dashboard" />
      <div className="form-container">
        <h2 className="broadcast-header">Broadcast Event</h2>
        <Input
          placeholder="Select Event ID"
          type="number"
          value={selectedEventId || ''}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSelectedEventId(Number(e.target.value))}
          className="input-field"
        />
        <Input
          placeholder="WhatsApp Group Name"
          value={broadcastGroup}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setBroadcastGroup(e.target.value)}
          className="input-field"
        />
        <GlossyButton
          onClick={handleBroadcast}
          className="set-path-button"
        >
          Set Path
        </GlossyButton>
      </div>
    </motion.div>
  )
}

export default BroadcastEvent