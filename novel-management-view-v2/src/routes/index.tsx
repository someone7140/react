import { createFileRoute } from '@tanstack/react-router'

import { NotLoginTopComponent } from '#/components/top/NotLoginTopComponent'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <>
      <NotLoginTopComponent />
    </>
  )
}
