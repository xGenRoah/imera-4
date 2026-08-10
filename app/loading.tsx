import { Loader } from '@/components/ui/Loader';

/** Global route-level loading UI, shown by Next.js during server-rendered navigation. */
export default function Loading() {
  return (
    <div className="flex min-h-svh items-center justify-center">
      <Loader label="Loading" />
    </div>
  );
}
