'use client'

import type { FC } from 'react'

import { UserAccountLoginComponent } from '@/components/userAccount/UserAccountLoginComponent'
import { UserAccountRegisterComponent } from '@/components/userAccount/UserAccountRegisterComponent'

export const NotLoginTopComponent: FC = ({}) => {
  return (
    <div className="flex flex-col gap-3">
      <UserAccountLoginComponent />
      <UserAccountRegisterComponent />
    </div>
  )
}
