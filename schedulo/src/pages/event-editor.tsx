import { Form, Input, DatePicker, Upload, Button, Select } from 'antd'
import { useEvents } from '../context/event-context'
import type { IEvent, Reminder } from '../context/event-context'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { UploadOutlined } from '@ant-design/icons'
import GlossyButton from '../common-components/button'
import BackButton from '../common-components/back-button'
import './event-editor.css'

const EventEditor: React.FC = () => {
  const { events, addEvent, updateEvent, sharedForms } = useEvents()
  const { mode, id } = useParams<{ mode: string; id?: string }>()
  const [searchParams] = useSearchParams()
  const formId = searchParams.get('formId')
  const navigate = useNavigate()
  const [form] = Form.useForm()
  const [reminders, setReminders] = useState<string[]>([])
  const [fileList, setFileList] = useState<any[]>([])
  const [timeType, setTimeType] = useState('time')
  const [timeValue, setTimeValue] = useState(1)
  const [timeUnit, setTimeUnit] = useState('hours')
  const [dayValue, setDayValue] = useState(1)

  useEffect(() => {
    let event: IEvent | undefined
    if (formId) {
      event = sharedForms.find((f) => f.id === Number(formId))
    } else if (mode === 'edit' && id) {
      event = events.find((e: IEvent) => e.id === Number(id))
    }

    if (event) {
      form.setFieldsValue({
        title: event.title,
        dateTime: event.date + ' ' + event.time,
        description: event.description,
      })
      setReminders(event.reminders.map((r: Reminder) => r.time))
    }
  }, [mode, id, formId, events, sharedForms, form])

  const handleAddReminder = () => {
    let newReminder = ''
    if (timeType === 'time') {
      newReminder = `${timeValue} ${timeUnit} before`
    } else {
      newReminder = `${dayValue} days before`
    }
    setReminders((prev) => [...prev, newReminder])
    setTimeValue(1)
    setDayValue(1)
  }

  const onFinish = (values: any) => {
    const eventData = {
      profilePhoto: fileList.length ? fileList[0].url || fileList[0].thumbUrl : '',
      title: values.title,
      date: values.dateTime ? values.dateTime.format('YYYY-MM-DD') : '',
      time: values.dateTime ? values.dateTime.format('HH:mm') : '',
      description: values.description,
      reminders: reminders.map((time) => ({ time })),
    }
    if (mode === 'create') {
      addEvent(eventData)
    } else if (id) {
      updateEvent(Number(id), eventData)
    }
    navigate('/dashboard')
  }

  const handleUpload = ({ file }: any) => {
    const url = URL.createObjectURL(file)
    setFileList([{ url, thumbUrl: url, status: 'done' }])
    form.setFieldsValue({ profilePhoto: url })
  }

  const removeReminder = (index: number) => {
    setReminders((prev) => prev.filter((_, i) => i !== index))
  }

  return (
    <motion.div
      className="event-editor-container"
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '-100%' }}
    >
    <BackButton className="back-button" to="/dashboard" />
      <div className="form-container">
        <h1 className="event-header">{mode === 'create' ? 'Create Event' : 'Edit Event'}</h1>
        <Form form={form} onFinish={onFinish} layout="vertical">
          <Form.Item
            name="profilePhoto"
            label="Profile Photo/Video"
          >
            <Upload
              beforeUpload={() => false}
              onChange={handleUpload}
              fileList={fileList}
              maxCount={1}
              accept="image/*,video/*"
              className="upload-button"
            >
              <Button icon={<UploadOutlined />}>Upload</Button>
            </Upload>
          </Form.Item>
          <Form.Item
            name="title"
            label="Title"
            rules={[{ required: true, message: 'Please input the title!' }]}
          >
            <Input placeholder="Title" />
          </Form.Item>
          <Form.Item
            name="dateTime"
            label="Date and Time"
            rules={[{ required: true, message: 'Please select date and time!' }]}
          >
            <DatePicker showTime format="YYYY-MM-DD HH:mm" />
          </Form.Item>
          <Form.Item name="description" label="Description (Optional)">
            <Input.TextArea placeholder="Description" />
          </Form.Item>
          <h3 className="reminder-header">Set Remainder</h3>
          <p className="reminder-note">
            Set reminders to notify a WhatsApp group before the event.
          </p>
          <div className="remainder-options">
            <Select
              value={timeType}
              onChange={(value) => setTimeType(value)}
              className="remainder-select"
            >
              <Select.Option value="time">Set Time</Select.Option>
              <Select.Option value="days">Set Days</Select.Option>
            </Select>
            {timeType === 'time' ? (
              <div className="time-section">
                <Input
                  type="number"
                  value={timeValue}
                  onChange={(e) => setTimeValue(Number(e.target.value))}
                  className="time-value"
                />
                <Select
                  value={timeUnit}
                  onChange={(value) => setTimeUnit(value)}
                  className="time-unit"
                >
                  <Select.Option value="minutes">Minutes</Select.Option>
                  <Select.Option value="hours">Hours</Select.Option>
                </Select>
              </div>
            ) : (
              <Input
                type="number"
                value={dayValue}
                onChange={(e) => setDayValue(Number(e.target.value))}
                className="day-value"
              />
            )}
            <GlossyButton
              onClick={handleAddReminder}
              className="add-reminder-button"
            >
              Add Remainder
            </GlossyButton>
          </div>
          {reminders.map((reminder, index) => (
            <div key={index} className="reminder-box">
              <Input
                value={reminder}
                onChange={(e) => {
                  const newRem = [...reminders]
                  newRem[index] = e.target.value
                  setReminders(newRem)
                }}
              />
              <span
                className="cancel-reminder"
                onClick={() => removeReminder(index)}
              >
                ✕
              </span>
            </div>
          ))}
          <div className="form-actions">
            <GlossyButton
              onClick={() => navigate('/dashboard')}
              className="cancel-button"
            >
              Cancel
            </GlossyButton>
            <GlossyButton
              type="primary"
              htmlType="submit"
              className="save-button"
            >
              Save
            </GlossyButton>
          </div>
        </Form>
      </div>
    </motion.div>
  )
}

export default EventEditor