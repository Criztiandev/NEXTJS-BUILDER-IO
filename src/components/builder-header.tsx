import { builder } from '@builder.io/sdk'
import { RenderBuilderContent } from '../components/builder'

builder.init(process.env.NEXT_PUBLIC_BUILDER_API_KEY!)
export async function BuilderHeader() {
  const content = await builder
    .get('header', {
      userAttributes: {
        urlPath: '/', // Header usually appears on all paths
      },
    })
    .toPromise()
  // if (!content) return null
  return <RenderBuilderContent content={content} model="header" />
}
