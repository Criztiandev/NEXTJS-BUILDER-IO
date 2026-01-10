import { notFound } from 'next/navigation'
import { builder } from '@builder.io/sdk'
import { RenderBuilderContent } from '@/components/builder'

// Builder Public API Key set in .env file
builder.init(process.env.NEXT_PUBLIC_BUILDER_API_KEY!)

export const revalidate = 10

interface PageProps {
  params: Promise<{
    page: string[]
  }>
}

export default async function Page(props: PageProps) {
  const builderModelName = 'page'

  const content = await builder
    // Get the page content from Builder with the specified options
    .get(builderModelName, {
      userAttributes: {
        // Use the page path specified in the URL to fetch the content
        urlPath: '/' + ((await props?.params)?.page?.join('/') || ''),
      },
    })
    // Convert the result to a promise
    .toPromise()

  if (!content) {
    notFound()
  }

  return (
    <>
      {/* Render the Builder page */}
      <RenderBuilderContent content={content} model={builderModelName} />
    </>
  )
}
