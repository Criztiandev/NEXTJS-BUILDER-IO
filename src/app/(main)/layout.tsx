import { BuilderHeader } from '@/components/builder-header'

export default function MainLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <BuilderHeader />
      {children}
    </>
  )
}
