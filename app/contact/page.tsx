import Contact from '@/components/pages/Contact';
import { pageMetadata } from '@/content';

export const metadata = pageMetadata('en', 'contact');

export default function Page() {
  return <Contact lang="en" />;
}
