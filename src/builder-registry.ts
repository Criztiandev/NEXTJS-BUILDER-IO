'use client'
import { builder, Builder } from '@builder.io/react'
import MainHeader, {
  MainHeaderProps,
} from './components/organisms/header/main-header'

builder.init(process.env.NEXT_PUBLIC_BUILDER_API_KEY!)

Builder.registerComponent(MainHeader, {
  name: 'MainHeader',
  inputs: [
    {
      name: 'logo',
      type: 'image',
      defaultValue: '/logo.png',
    },
    {
      name: 'links',
      type: 'list',
      subFields: [
        {
          name: 'type',
          type: 'string',
          enum: ['link', 'dropdown'],
          defaultValue: 'link',
        },
        {
          name: 'label',
          type: 'string',
          defaultValue: 'New Link',
        },
        {
          name: 'href',
          type: 'string',
          defaultValue: '/',
          showIf: (options) => options.get('type') === 'link',
        },
        {
          name: 'subLinks',
          type: 'list',
          showIf: (options) => options.get('type') === 'dropdown',
          subFields: [
            {
              name: 'label',
              type: 'string',
              defaultValue: 'New Subrequest',
            },
            {
              name: 'href',
              type: 'string',
              defaultValue: '/',
            },
          ],
        },
      ],
    },
    {
      name: 'contactText',
      type: 'string',
      defaultValue: 'Contact Us',
    },
    {
      name: 'contactUrl',
      type: 'string',
      defaultValue: '/contact',
    },
    {
      name: 'ctaText',
      type: 'string',
      defaultValue: 'Platform Login',
    },
    {
      name: 'ctaUrl',
      type: 'string',
      defaultValue: '/login',
    },
  ],
})
