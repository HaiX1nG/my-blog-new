import { useState, useCallback } from 'react'

/**
 * 通用计数器 Hook
 * @param initialValue - 初始值，默认为 0
 * @returns 计数器状态和操作方法
 */
export const useCounter = (initialValue = 0) => {
  const [count, setCount] = useState(initialValue)

  const increment = useCallback(() => setCount(c => c + 1), [])
  const decrement = useCallback(() => setCount(c => c - 1), [])
  const reset = useCallback(() => setCount(initialValue), [initialValue])
  const setValue = useCallback((value: number) => setCount(value), [])

  return {
    count,
    increment,
    decrement,
    reset,
    setValue,
  }
}

/**
 * 本地存储 Hook
 * @param key - 存储键名
 * @param initialValue - 初始值
 * @returns 存储值和设置方法
 */
export const useLocalStorage = <T>(key: string, initialValue: T) => {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? (JSON.parse(item) as T) : initialValue
    } catch {
      return initialValue
    }
  })

  const setValue = useCallback(
    (value: T | ((val: T) => T)) => {
      try {
        const valueToStore = value instanceof Function ? value(storedValue) : value
        setStoredValue(valueToStore)
        window.localStorage.setItem(key, JSON.stringify(valueToStore))
      } catch (error) {
        console.error('useLocalStorage error:', error)
      }
    },
    [key, storedValue]
  )

  const removeValue = useCallback(() => {
    try {
      window.localStorage.removeItem(key)
      setStoredValue(initialValue)
    } catch (error) {
      console.error('useLocalStorage remove error:', error)
    }
  }, [key, initialValue])

  return { value: storedValue, setValue, removeValue }
}
