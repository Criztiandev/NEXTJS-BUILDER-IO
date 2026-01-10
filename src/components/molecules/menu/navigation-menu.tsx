import Link from 'next/link'
import {
  NavigationMenu as ShadcnNavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/components/atoms/navigation-menu'
import { cn } from '@/lib/utils'
import { CircleCheckIcon, CircleHelpIcon, CircleIcon } from 'lucide-react'

export interface LinkItem {
  type: 'link' | 'dropdown'
  label: string
  href?: string
  subLinks?: LinkItem[]
}

export interface NavigationMenuProps {
  links: LinkItem[]
}

export const NavigationMenu = ({ links }: NavigationMenuProps) => {
  return (
    <ShadcnNavigationMenu>
      <NavigationMenuList>
        {links?.map((link, index) => (
          <NavigationMenuItem key={index}>
            {link.type === 'dropdown' ? (
              <>
                <NavigationMenuTrigger>{link.label}</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                    {link.subLinks?.map((subLink, subIndex) => (
                      <ListItem
                        key={subIndex}
                        title={subLink.label}
                        href={subLink.href || '#'}
                      ></ListItem>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </>
            ) : (
              <Link href={link.href || '#'} legacyBehavior passHref>
                <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                  {link.label}
                </NavigationMenuLink>
              </Link>
            )}
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </ShadcnNavigationMenu>
  )
}

function ListItem({
  title,
  children,
  href,
  ...props
}: React.ComponentPropsWithoutRef<'li'> & { href: string }) {
  return (
    <li {...props}>
      <NavigationMenuLink asChild>
        <Link href={href}>
          <div className="text-sm leading-none font-medium">{title}</div>
          <p className="text-muted-foreground line-clamp-2 text-sm leading-snug">
            {children}
          </p>
        </Link>
      </NavigationMenuLink>
    </li>
  )
}
