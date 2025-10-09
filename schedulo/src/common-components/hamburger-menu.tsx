import { MenuOutlined, ShareAltOutlined, LogoutOutlined, SendOutlined } from '@ant-design/icons'
import { Menu } from 'antd'
import { useState, useRef, useEffect } from 'react'
import { useAuth } from '../context/auth-context'
import { useNavigate } from 'react-router-dom'
import './hamburger-menu.css'

interface HamburgerMenuProps {
  className?: string
  onClickOutside?: () => void
  isOpen?: boolean
  setIsOpen?: (open: boolean) => void
}

const HamburgerMenu: React.FC<HamburgerMenuProps> = ({
  className,
  onClickOutside,
  isOpen: propIsOpen,
  setIsOpen: setPropIsOpen,
}) => {
  const [open, setOpen] = useState(propIsOpen || false)
  const { logout } = useAuth()
  const navigate = useNavigate()
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false)
        if (onClickOutside) onClickOutside()
        navigate('/dashboard')
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [onClickOutside, navigate])

  return (
    <div className={`hamburger-container ${className}`} ref={menuRef}>
      <MenuOutlined
        onClick={() => {
          setOpen(!open)
          if (setPropIsOpen) setPropIsOpen(!open)
        }}
        className="menu-icon"
      />
      {open && (
        <Menu mode="vertical" className="hamburger-menu">
          <Menu.Item key="share" onClick={() => { setOpen(false); navigate('/share-form'); }}>
            <ShareAltOutlined className="menu-icon-item" /> Share Form
          </Menu.Item>
          <Menu.Item key="broadcast" onClick={() => { setOpen(false); navigate('/broadcast-event'); }}>
            <SendOutlined className="menu-icon-item" /> Broadcast Event
          </Menu.Item>
          <Menu.Item key="logout" onClick={() => { logout(); navigate('/login') }} className="logout-item">
            <LogoutOutlined className="menu-icon-item" /> Logout
          </Menu.Item>
        </Menu>
      )}
    </div>
  )
}

export default HamburgerMenu