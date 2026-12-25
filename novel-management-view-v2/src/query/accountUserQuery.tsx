import { queryOptions, mutationOptions } from '@tanstack/react-query'
import z from 'zod'

import { env } from '@/env'
import { ApiError } from './queryUitl'

export const UserAccountResponseSchema = z.object({
  token: z.string(),
  id: z.string(),
  name: z.string(),
  imageUrl: z.string().nullable(),
  apiToken: z.string().nullable(),
})

export const UserAccountInfoResponseSchema = UserAccountResponseSchema.omit({
  token: true,
})

export type UserAccountInfoResponseType = z.infer<
  typeof UserAccountInfoResponseSchema
>

export type UserAccountResponseType = z.infer<typeof UserAccountResponseSchema>

export const accountUserQueryOptions = {
  // 会員登録
  registerAccountUser: () =>
    mutationOptions({
      mutationFn: async (authCode: string) => {
        const response = await fetch(`${env.VITE_PUBLIC_API_URL}/user/create`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ authCode: authCode }),
        })

        if (!response.ok) {
          throw new ApiError('Failed to create accountUser', response.status)
        }

        const parsed = UserAccountResponseSchema.safeParse(
          await response.json(),
        )

        if (!parsed.success) {
          throw new Error('Failed to parse accountUser response')
        }

        return parsed.data
      },
    }),
  // ログイン
  loginAccountUser: () =>
    mutationOptions({
      mutationFn: async (authCode: string) => {
        const response = await fetch(`${env.VITE_PUBLIC_API_URL}/user/login`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ authCode: authCode }),
        })

        if (!response.ok) {
          throw new ApiError('Failed to login accountUser', response.status)
        }

        const parsed = UserAccountResponseSchema.safeParse(
          await response.json(),
        )

        if (!parsed.success) {
          throw new Error('Failed to parse accountUser response')
        }

        return parsed.data
      },
    }),
  // 認証情報取得
  authUser: (authToken: string | undefined) =>
    queryOptions({
      queryKey: ['authUser'],
      queryFn: async () => {
        if (!authToken) {
          throw new Error('Authentication token is required')
        }

        const response = await fetch(`${env.VITE_PUBLIC_API_URL}/user/me`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${authToken}`,
          },
        })
        if (!response.ok) {
          throw new ApiError('Failed to get accountUser', response.status)
        }

        return response.json() as Promise<UserAccountResponseType>
      },
    }),
}
