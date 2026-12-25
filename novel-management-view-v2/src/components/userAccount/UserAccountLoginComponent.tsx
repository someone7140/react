'use client'

import { type FC } from 'react'
import { toast } from '@heroui/react'
import { useMutation } from '@tanstack/react-query'

import { AuthGoogleComponent } from '@/components/auth/AuthGoogleComponent'
import { useAuthManagement } from '@/hooks/useAuthManagement'
import { accountUserQueryOptions } from '@/query/accountUserQuery'
import { ApiError } from '@/query/queryUitl'

export const UserAccountLoginComponent: FC = () => {
  const { updateAuthInfo } = useAuthManagement()

  const createRegisterAccountUserMutation = useMutation({
    ...accountUserQueryOptions.loginAccountUser(),

    onSuccess: (result) => {
      updateAuthInfo(result, result.token)
      toast.success('ログインしました。')
    },
    onError: (error) => {
      if (error instanceof ApiError && error.status === 403) {
        toast.danger('すでに登録済みのユーザーです')
      } else {
        toast.danger('登録時に失敗しました')
      }
    },
  })

  const onAuthGoogle = async (authCode: string) => {
    createRegisterAccountUserMutation.mutate(authCode)
  }

  return (
    <>
      <AuthGoogleComponent
        onAuthGoogle={onAuthGoogle}
        disabledFlag={createRegisterAccountUserMutation.isPending}
        buttonName="ユーザー登録(Google認証)"
      />
    </>
  )
}
