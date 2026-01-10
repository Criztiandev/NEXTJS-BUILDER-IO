'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Menu } from 'lucide-react'
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from '@/components/atoms/sheet'
import { Button } from '@/components/atoms/button'
import { LinkItem } from './navigation-menu'
import { motion, AnimatePresence } from 'framer-motion'

export interface MobileMenuProps {
  links: LinkItem[]
  contactText?: string
  contactUrl?: string
  ctaText?: string
  ctaUrl?: string
}

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const item = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1 },
}

export const MobileMenu = ({
  links,
  contactText = 'Contact Us',
  contactUrl = '/contact',
  ctaText = 'Platform Login',
  ctaUrl = '/login',
}: MobileMenuProps) => {
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-6 w-6" />
          <span className="sr-only">Toggle menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[300px] p-4 sm:w-[400px]">
        <SheetTitle className="mb-6 text-left text-lg font-bold">
          Menu
        </SheetTitle>
        <motion.nav
          className="flex flex-col gap-6"
          variants={container}
          initial="hidden"
          animate={open ? 'show' : 'hidden'}
        >
          {links?.map((link, index) => (
            <motion.div
              key={index}
              variants={item}
              className="flex flex-col gap-2"
            >
              {link.type === 'dropdown' ? (
                <div className="flex flex-col gap-3">
                  <h4 className="text-foreground font-semibold tracking-tight">
                    {link.label}
                  </h4>
                  <div className="border-muted ml-1 flex flex-col gap-2 border-l-2 pl-4">
                    {link.subLinks?.map((subLink, subIndex) => (
                      <Link
                        key={subIndex}
                        href={subLink.href || '#'}
                        onClick={() => setOpen(false)}
                        className="text-muted-foreground hover:text-foreground py-1 text-sm transition-colors"
                      >
                        {subLink.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  href={link.href || '#'}
                  onClick={() => setOpen(false)}
                  className="text-foreground hover:text-primary font-semibold tracking-tight transition-colors"
                >
                  {link.label}
                </Link>
              )}
            </motion.div>
          ))}

          <motion.div
            variants={item}
            className="mt-4 flex flex-col gap-4 border-t pt-6"
          >
            <Button variant="outline" className="w-full justify-center" asChild>
              <Link href={contactUrl} onClick={() => setOpen(false)}>
                {contactText}
              </Link>
            </Button>
            <Button className="w-full justify-center" asChild>
              <Link href={ctaUrl} onClick={() => setOpen(false)}>
                {ctaText}
              </Link>
            </Button>
          </motion.div>
        </motion.nav>
      </SheetContent>
    </Sheet>
  )
}
