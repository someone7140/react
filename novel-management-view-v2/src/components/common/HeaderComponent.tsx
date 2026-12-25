'use client'

import type { FC } from 'react'
import { Icon } from '@iconify/react'

import { MenuComponent } from '@/components/menu/MenuComponent'
import { useAuthManagement } from '@/hooks/useAuthManagement'

export const HeaderComponent: FC = ({}) => {
  const { userAccount } = useAuthManagement()

  return (
    <div className="sticky top-0 z-10 h-[65px] rounded-none bg-cyan-50 py-3">
      <div className="flex items-center justify-between text-blue-gray-900 w-[100%]">
        <div className="flex items-center gap-6 ml-4">
          {userAccount && <MenuComponent />}
          <div className="text-2xl font-semibold">小説管理ツール</div>
        </div>
        {userAccount && (
          <div className="flex items-center">
            {userAccount.imageUrl ? (
              <img
                src={userAccount.imageUrl}
                alt="サンプル画像"
                width={35}
                height={35}
                className="mr-3"
              />
            ) : (
              <Icon
                icon="mdi:account"
                width="35"
                height="35"
                style={{ color: '#000000' }}
              />
            )}
          </div>
        )}
      </div>
    </div>
  )
}
