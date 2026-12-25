'use client'

import type { FC } from 'react'
import { Icon } from '@iconify/react'
import { toast } from '@heroui/react'

import { TOP_PAGE_PATH } from '@/constants/menuPathConstants'
import { useAuthManagement } from '@/hooks/useAuthManagement'
import { menuStyle } from '@/styles/menuStyle'

type Props = {
  onCLickMenu: (path: string, reloadFlag?: boolean) => void
}

export const LoginMenuListComponent: FC<Props> = ({ onCLickMenu }) => {
  const { removeAuthInfo } = useAuthManagement()

  return (
    <div className="flex flex-col gap-3">
      <div
        className={menuStyle({ type: 'marginLeft' })}
        onClick={() => {
          onCLickMenu(TOP_PAGE_PATH)
        }}
      >
        <Icon
          icon="lucide:home"
          width="16"
          height="16"
          style={{ color: '#000000' }}
        />
        <div className="text-xl ml-3">Top</div>
      </div>
      <div
        className={menuStyle({ type: 'marginLeft' })}
        onClick={() => {
          removeAuthInfo()
          onCLickMenu(TOP_PAGE_PATH)
          toast.success('ログアウトしました。')
        }}
      >
        <Icon
          icon="material-symbols:logout"
          width="16"
          height="16"
          style={{ color: '#000000' }}
        />
        <div className="text-xl ml-3">ログアウト</div>
      </div>
    </div>
  )
}
