'use client'

import { useAuthStore } from '@/hooks/globalStore/useAuthStore'
import type { UserAccountInfoResponseType } from '@/query/accountUserQuery'

const AUTH_TOKEN_KEY = 'authToken'

export const useAuthManagement = () => {
  const {
    userAccount,
    authToken,
    setUserAccount,
    setAuthToken,
    removeUserAccount,
  } = useAuthStore()

  const updateAuthInfo = (
    user: UserAccountInfoResponseType,
    authToken: string,
  ) => {
    setUserAccount(user)
    setAuthToken(authToken)
    localStorage.setItem(AUTH_TOKEN_KEY, authToken)
  }

  const removeAuthInfo = () => {
    removeUserAccount()
    setAuthToken(undefined)
    localStorage.removeItem(AUTH_TOKEN_KEY)
  }

  return {
    userAccount,
    authToken,
    updateAuthInfo,
    removeAuthInfo,
  }
}
