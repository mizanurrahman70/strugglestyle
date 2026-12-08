'use client';

import { NotFoundMessage } from '@/components/shared/NotFoundMessage';
import { Button } from '@/components/ui/Button/Button';

// Route-level error boundary: a failed page shows this instead of a blank screen.
export default function RouteError({ reset }) {
  return (
    <main>
      <NotFoundMessage title="Something went wrong" text="This page could not be loaded. Please try again.">
        <Button onClick={reset}>Try again</Button>
      </NotFoundMessage>
    </main>
  );
}
