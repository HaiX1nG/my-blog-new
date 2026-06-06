import { type FC } from 'react'
import Header from '@/components/Header'
import Card from '@/components/Card'
import Button from '@/components/Button'
import { useCounter } from '@/hooks'

/**
 * 首页页面组件
 */
const HomePage: FC = () => {
  const { count, increment, decrement, reset } = useCounter(0)

  const samplePosts = [
    {
      title: 'React 19 新特性详解',
      description:
        '深入了解 React 19 带来的全新特性和改进，包括新的 Hooks、性能优化以及更好的开发体验。',
      tags: ['React', 'Frontend'],
      date: '2026-06-01',
    },
    {
      title: 'TypeScript 5.0 最佳实践',
      description: '探索 TypeScript 5.0 中的新功能和最佳实践，提升代码质量和开发效率。',
      tags: ['TypeScript', 'Best Practices'],
      date: '2026-05-28',
    },
    {
      title: 'Tailwind CSS v4 快速入门',
      description:
        '学习如何使用 Tailwind CSS v4 构建现代化的用户界面，包括新的配置方式和性能优化。',
      tags: ['CSS', 'Tailwind'],
      date: '2026-05-20',
    },
  ]

  return (
    <div className='min-h-screen bg-gray-50'>
      <Header />

      {/* 计数器演示区域 */}
      <section className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
        <div className='bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8'>
          <h2 className='text-2xl font-bold text-gray-900 mb-4'>计数器演示</h2>
          <p className='text-gray-600 mb-4'>
            当前计数：<span className='text-2xl font-bold text-blue-600'>{count}</span>
          </p>
          <div className='flex flex-wrap gap-3'>
            <Button onClick={increment} variant='primary'>
              增加
            </Button>
            <Button onClick={decrement} variant='secondary'>
              减少
            </Button>
            <Button onClick={reset} variant='outline'>
              重置
            </Button>
          </div>
        </div>
      </section>

      {/* 文章列表 */}
      <section className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12'>
        <h2 className='text-2xl font-bold text-gray-900 mb-6'>最新文章</h2>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {samplePosts.map((post, index) => (
            <Card key={index} {...post} />
          ))}
        </div>
      </section>

      {/* 页脚 */}
      <footer className='bg-white border-t border-gray-200 mt-auto'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6'>
          <p className='text-center text-gray-500 text-sm'>
            &copy; {new Date().getFullYear()} My Blog. Built with React + TypeScript + Tailwind CSS.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default HomePage
