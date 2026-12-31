import Link from 'next/link';
import PageLayout from '@/components/PageLayout';
import TerminalLine from '@/components/TerminalLine';
import { linkClass } from '@/content/links';

export default function NotFoundPage() {
  return (
    <PageLayout lang="en">
      <h1 className="sr-only">Page not found</h1>
      <TerminalLine prefix="system" text="pedro has joined the chat" />
      <TerminalLine prefix="pedro" text="huh… i have no idea how you got here" />
      <TerminalLine prefix="pedro" text="looks like this page doesn't exist :(" />
      <TerminalLine
        prefix="pedro"
        text={<>maybe head back to the <Link href="/" className={linkClass}>homepage</Link>?</>}
      />
      <TerminalLine prefix="pedro" text={'{\\__/}\n( •-•)\n/つ┌──────────┐\n   │ERROR 404 │\n   └──────────┘'} />
    </PageLayout>
  );
}
