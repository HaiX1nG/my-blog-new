import { type FC } from 'react'

export interface HeaderProps {
  title?: string
  subtitle?: string
}

/**
 * 页面头部组件
 */
export const Header: FC<HeaderProps> = ({
  title = '我的博客',
  subtitle = '基于 React + TypeScript + Tailwind CSS 构建',
}) => {
  return (
    <header className='bg-white shadow-sm border-b border-gray-200'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6'>
        <h1 className='text-3xl font-bold text-gray-900 tracking-tight'>{title}</h1>
        {subtitle && <p className='mt-2 text-lg text-gray-600'>{subtitle}</p>}
      </div>
    </header>
  )
}

export default Header
