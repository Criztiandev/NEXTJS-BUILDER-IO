'use client'
import { builder, Builder, withChildren } from '@builder.io/react'
import MainHeader from './components/organisms/header/main-header'
import HeroSection from './components/organisms/section/hero-section'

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

Builder.registerComponent(HeroSection, {
  name: 'HeroSection',
  inputs: [
    {
      name: 'badgeText',
      type: 'string',
      defaultValue: 'New',
    },
    {
      name: 'badgeDescription',
      type: 'string',
      defaultValue: 'AI integration for Automated Profile Generation',
    },
    {
      name: 'headline',
      type: 'string',
      defaultValue: 'Build a brand that is Owned by you!',
    },
    {
      name: 'subheadline',
      type: 'string',
      defaultValue:
        'Get you most important link to share everything you can create, curate, & sell from your social media accoutns; make everything you create your promote searchable.',
    },
    {
      name: 'ctaSubmitText',
      type: 'string',
      defaultValue: 'Claim your link',
    },
    {
      name: 'ctaPlaceholder',
      type: 'string',
      defaultValue: 'Pick a @username',
    },
    {
      name: 'infiniteScroll',
      type: 'boolean',
      defaultValue: true,
    },
    {
      name: 'images',
      type: 'list',
      subFields: [
        {
          name: 'type',
          type: 'string',
          enum: ['upload', 'url'],
          defaultValue: 'upload',
        },
        {
          name: 'image',
          type: 'image',
          showIf: (options) => options.get('type') === 'upload',
          defaultValue: 'https://placehold.co/100x100',
        },
        {
          name: 'url',
          type: 'string',
          showIf: (options) => options.get('type') === 'url',
          defaultValue: 'https://placehold.co/100x100',
        },
        {
          name: 'altText',
          type: 'string',
          defaultValue: 'Carousel Image',
        },
      ],
    },
  ],
})
