import { type FC } from 'react'

export interface CardProps {
  title: string
  description: string
  tags?: string[]
  date?: string
}

/**
 * 文章卡片组件
 */
export const Card: FC<CardProps> = ({ title, description, tags = [], date }) => {
  return (
    <article className='bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100 overflow-hidden'>
      <div className='p-6'>
        <h3 className='text-xl font-semibold text-gray-900 mb-2 line-clamp-2'>{title}</h3>
        <p className='text-gray-600 mb-4 line-clamp-3 leading-relaxed'>{description}</p>
        <div className='flex items-center justify-between'>
          <div className='flex flex-wrap gap-2'>
            {tags.map(tag => (
              <span
                key={tag}
                className='inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700'
              >
                {tag}
              </span>
            ))}
          </div>
          {date && <time className='text-sm text-gray-400 flex-shrink-0 ml-4'>{date}</time>}
        </div>
      </div>
    </article>
  )
}

export default Card
