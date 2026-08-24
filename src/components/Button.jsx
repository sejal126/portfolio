import React from 'react'

export default function Button({children, variant = 'primary', as = 'button', ...props}){
  const Tag = as
  const cls = `btn ${variant === 'primary' ? 'btn-primary' : 'btn-ghost'}`
  return (
    <Tag className={cls} {...props}>{children}</Tag>
  )
}
