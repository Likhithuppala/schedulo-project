import { Button } from 'antd'
import type { ButtonProps } from 'antd'
import './button.css'

interface GlossyButtonProps extends ButtonProps {
  className?: string
  children: React.ReactNode
}

const GlossyButton: React.FC<GlossyButtonProps> = ({
  className,
  children,
  ...rest
}) => {
  return (
    <Button
      className={`glossy-button ${className || ''}`}
      {...rest}
    >
      {children}
    </Button>
  )
}

export default GlossyButton