import Contact from '@/components/pages/Contact';
import { pageMetadata } from '@/content';

export const metadata = pageMetadata('pt', 'contact');

export default function Page() {
  return <Contact lang="pt" />;
}
