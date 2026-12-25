'use client'

import { useState } from 'react'
import { useAsyncEffect } from 'ahooks'
import { useNavigate } from '@tanstack/react-router'
import { useQueryClient } from '@tanstack/react-query'
import { Spinner } from '@heroui/react'

import { accountUserQueryOptions } from '@/query/accountUserQuery'

import { TOP_PAGE_PATH } from '@/constants/menuPathConstants'
import { useAuthManagement } from '@/hooks/useAuthManagement'

export function AuthProvider({ children }: React.PropsWithChildren) {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { userAccount, authToken, updateAuthInfo, removeAuthInfo } =
    useAuthManagement()
  const [isAuthProcessEnd, setIsAuthProcessEnd] = useState<boolean>(false)

  useAsyncEffect(async () => {
    if (!isAuthProcessEnd) {
      if (authToken) {
        if (!userAccount) {
          try {
            const authUser = await queryClient.query(
              accountUserQueryOptions.authUser(authToken),
            )
            if (authUser?.id) {
              updateAuthInfo(authUser, authToken)
            } else {
              removeAuthInfo()
            }
          } catch (e) {
            removeAuthInfo()
            await navigate({
              to: TOP_PAGE_PATH,
            })
          }
        }
      } else {
        removeAuthInfo()
      }
      setIsAuthProcessEnd(true)
    }
  }, [authToken])

  if (!isAuthProcessEnd) {
    return (
      <div className="flex justify-center py-4">
        <Spinner size="xl" />
      </div>
    )
  }

  return <>{children}</>
}
