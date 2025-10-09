import { ArrowLeftOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'

interface BackButtonProps {
  className?: string
  to: string 
}

const BackButton: React.FC<BackButtonProps> = ({ className, to }) => {
  const navigate = useNavigate()
  return (
    <ArrowLeftOutlined
      onClick={() => navigate(to)} 
      className={className}
    />
  )
}

export default BackButton