import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center space-y-4">
      <h2 className="text-4xl font-bold">404</h2>
      <p className="text-muted-foreground">Could not find requested resource.</p>
      <Link href="/dashboard">
        <Button>Return Dashboard</Button>
      </Link>
    </div>
  );
}