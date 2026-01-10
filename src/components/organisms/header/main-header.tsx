import Link from 'next/link'
import { Button } from '@/components/atoms/button'
import {
  LinkItem,
  NavigationMenu,
} from '@/components/molecules/menu/navigation-menu'
import Image from 'next/image'

export interface MainHeaderProps {
  logo?: string
  links?: LinkItem[]
  contactText?: string
  contactUrl?: string
  ctaText?: string
  ctaUrl?: string
}

const MainHeader = ({
  logo,
  links = [],
  contactText = 'Contact Us',
  contactUrl = '/contact',
  ctaText = 'Platform Login',
  ctaUrl = '/login',
}: MainHeaderProps) => {
  return (
    <div className="flex w-full items-center justify-between p-4">
      <div className="flex items-center gap-18">
        <Image
          src={logo || '/logo.png'}
          alt="Logo"
          width={100}
          height={42}
          className="border"
        />
        <NavigationMenu links={links} />
      </div>

      <div className="space-x-4">
        <Button variant="ghost" className="rounded-full" asChild>
          <Link href={contactUrl}>{contactText}</Link>
        </Button>
        <Button className="rounded-full" asChild>
          <Link href={ctaUrl}>{ctaText}</Link>
        </Button>
      </div>
    </div>
  )
}

export default MainHeader
