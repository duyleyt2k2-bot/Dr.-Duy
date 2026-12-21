import { useInView } from '../hooks/useInView.js'

// Bọc bất kỳ nội dung nào để nó "trồi lên" khi cuộn tới
export default function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const [ref, inView] = useInView()
  return (
    <Tag ref={ref} className={`reveal ${inView ? 'in' : ''} ${className}`} {...rest}>
      {children}
    </Tag>
  )
}
