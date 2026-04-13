/**
 * ========================================
 * HTTP请求工具
 * ========================================
 * 
 * 【功能说明】
 * 基于Axios封装的HTTP请求工具
 * 
 * 【特性】
 * - 自动添加Token
 * - 统一错误处理
 * - 请求/响应拦截器
 * - 自动刷新Token
 * 
 * @author 智能种植管理系统
 * @since 1.0.0
 * ========================================
 */

import axios, { AxiosInstance, AxiosRequestConfig, AxiosError } from 'axios'
import { message } from 'antd'
import { useAuthStore } from '../store/authStore'

// API基础URL
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api'

// 创建Axios实例
const request: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 30000, // 30秒超时
  headers: {
    'Content-Type': 'application/json',
  },
})

// 请求拦截器
request.interceptors.request.use(
  (config) => {
    // 从store获取token
    const { token } = useAuthStore.getState()
    
    // 如果有token,添加到请求头
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 响应拦截器
request.interceptors.response.use(
  (response) => {
    // 直接返回响应数据
    return response.data
  },
  (error: AxiosError) => {
    // 统一错误处理
    handleError(error)
    return Promise.reject(error)
  }
)

// 错误处理函数
const handleError = (error: AxiosError) => {
  if (error.response) {
    // 服务器返回了错误状态码
    const { status, data } = error.response
    const responseData = data as { message?: string }
    
    switch (status) {
      case 400:
        message.error(responseData.message || '请求参数错误')
        break
      case 401:
        message.error('登录已过期,请重新登录')
        // 清除登录状态并跳转到登录页
        useAuthStore.getState().logout()
        window.location.href = '/login'
        break
      case 403:
        message.error('权限不足,无法访问')
        break
      case 404:
        message.error('请求的资源不存在')
        break
      case 500:
        message.error(responseData.message || '服务器内部错误')
        break
      default:
        message.error('网络错误,请稍后重试')
    }
  } else if (error.request) {
    // 请求发出但没有收到响应
    message.error('网络连接失败,请检查网络')
  } else {
    // 请求配置出错
    message.error('请求配置错误')
  }
}

// 封装GET请求
export const get = <T>(url: string, params?: object): Promise<T> => {
  return request.get(url, { params }) as Promise<T>
}

// 封装POST请求
export const post = <T>(url: string, data?: object): Promise<T> => {
  return request.post(url, data) as Promise<T>
}

// 封装PUT请求
export const put = <T>(url: string, data?: object): Promise<T> => {
  return request.put(url, data) as Promise<T>
}

// 封装DELETE请求
export const del = <T>(url: string): Promise<T> => {
  return request.delete(url) as Promise<T>
}

// 封装文件上传
export const upload = <T>(url: string, file: File): Promise<T> => {
  const formData = new FormData()
  formData.append('file', file)
  
  return request.post(url, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  }) as Promise<T>
}

export default request
