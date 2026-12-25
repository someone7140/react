'use client'

import type { FC } from 'react'
import { useState } from 'react'
import { Icon } from '@iconify/react'
import { Drawer } from '@heroui/react'
import { useNavigate } from '@tanstack/react-router'

import { LoginMenuListComponent } from './list/LoginMenuListComponent'

export const MenuComponent: FC = ({}) => {
  const [isOpen, setIsOpen] = useState(false)
  const navigate = useNavigate()

  const onCLickMenu = async (path: string, reloadFlag?: boolean) => {
    if (reloadFlag) {
      window.location.href = path
    } else {
      await navigate({
        to: path,
      })
    }
    setIsOpen(false)
  }

  return (
    <>
      <div
        onClick={() => {
          setIsOpen(true)
        }}
        className="cursor-pointer"
      >
        {isOpen ? (
          <Icon
            icon="material-symbols:close"
            width="30"
            height="30"
            style={{ color: '#000000' }}
          />
        ) : (
          <Icon
            icon="lucide:menu"
            width="30"
            height="30"
            style={{ color: '#000000' }}
          />
        )}
      </div>
      <Drawer.Backdrop isOpen={isOpen} onOpenChange={setIsOpen}>
        <Drawer.Content placement="left">
          <Drawer.Dialog>
            <Drawer.CloseTrigger />
            <Drawer.Header>
              <Drawer.Heading>Menu</Drawer.Heading>
            </Drawer.Header>
            <Drawer.Body>
              <LoginMenuListComponent onCLickMenu={onCLickMenu} />
            </Drawer.Body>
          </Drawer.Dialog>
        </Drawer.Content>
      </Drawer.Backdrop>
    </>
  )
}
