import { useSelector } from '@tanstack/react-store'
import { createStore } from '@tanstack/store'

import type { UserAccountInfoResponseType } from '@/query/accountUserQuery'

const AUTH_TOKEN_KEY = 'authToken'

const getInitialAuthToken = (): string | undefined => {
  if (typeof window === 'undefined') return undefined
  return localStorage.getItem(AUTH_TOKEN_KEY) ?? undefined
}

type AuthState = {
  userAccount: UserAccountInfoResponseType | undefined
  authToken: string | undefined
}

const initialState: AuthState = {
  userAccount: undefined,
  authToken: getInitialAuthToken(),
}

export const authStore = createStore(initialState, ({ setState }) => ({
  setUserAccount: (user: UserAccountInfoResponseType) => {
    setState((state) => ({ ...state, userAccount: user }))
  },
  setAuthToken: (token: string | undefined) => {
    setState((state) => ({ ...state, authToken: token }))
  },
  removeUserAccount: () => {
    setState((state) => ({ ...state, userAccount: undefined }))
  },
}))

export const useAuthStore = () => {
  const state = useSelector(authStore)
  return { ...state, ...authStore.actions }
}
