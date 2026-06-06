/**
 * 全局类型定义
 */

/** 通用 API 响应结构 */
export interface ApiResponse<T = unknown> {
  code: number
  data: T
  message: string
  success: boolean
}

/** 分页请求参数 */
export interface PaginationParams {
  page: number
  pageSize: number
}

/** 分页响应结构 */
export interface PaginationData<T> {
  list: T[]
  total: number
  page: number
  pageSize: number
}

/** 博客文章类型 */
export interface BlogPost {
  id: string
  title: string
  content: string
  summary: string
  cover?: string
  tags: string[]
  category: string
  author: string
  createdAt: string
  updatedAt: string
}

/** 用户信息类型 */
export interface UserInfo {
  id: string
  name: string
  email: string
  avatar?: string
  role: 'admin' | 'editor' | 'reader'
}
