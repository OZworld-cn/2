/**
 * ========================================
 * 认证状态管理
 * ========================================
 * 
 * 【功能说明】
 * 使用Zustand管理用户认证状态
 * 
 * 【状态】
 * - token: JWT Token
 * - userInfo: 用户信息
 * - isAuthenticated: 是否已认证
 * 
 * 【方法】
 * - login: 登录
 * - logout: 登出
 * - updateUserInfo: 更新用户信息
 * 
 * @author 智能种植管理系统
 * @since 1.0.0
 * ========================================
 */

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// 用户信息接口
export interface UserInfo {
  id: number
  username: string
  realName: string
  role: 'ADMIN' | 'OPERATOR'
  avatar?: string
  phone?: string
  email?: string
}

// 认证状态接口
interface AuthState {
  // 状态
  token: string | null
  userInfo: UserInfo | null
  isAuthenticated: boolean
  
  // 方法
  login: (token: string, userInfo: UserInfo) => void
  logout: () => void
  updateUserInfo: (userInfo: Partial<UserInfo>) => void
}

// 创建状态管理
export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      // 初始状态
      token: null,
      userInfo: null,
      isAuthenticated: false,
      
      // 登录
      login: (token, userInfo) => {
        set({
          token,
          userInfo,
          isAuthenticated: true,
        })
      },
      
      // 登出
      logout: () => {
        set({
          token: null,
          userInfo: null,
          isAuthenticated: false,
        })
      },
      
      // 更新用户信息
      updateUserInfo: (partialInfo) => {
        const currentInfo = get().userInfo
        if (currentInfo) {
          set({
            userInfo: { ...currentInfo, ...partialInfo },
          })
        }
      },
    }),
    {
      name: 'auth-storage', // localStorage的key
      partialize: (state) => ({ 
        token: state.token, 
        userInfo: state.userInfo,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
)

// 判断是否为管理员
export const isAdmin = () => {
  const { userInfo } = useAuthStore.getState()
  return userInfo?.role === 'ADMIN'
}
