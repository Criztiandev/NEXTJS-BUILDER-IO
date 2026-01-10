import Link from 'next/link'
import { Button } from '@/components/atoms/button'

export default function NotFound() {
  return (
    <div className="bg-background text-foreground flex h-screen w-full flex-col items-center justify-center gap-4">
      <h2 className="text-4xl font-bold">404 Not Found</h2>
      <p className="text-muted-foreground">Could not find requested resource</p>
      <Link href="/">
        <Button>Return Home</Button>
      </Link>
    </div>
  )
}
