import Projects from '@/components/pages/Projects';
import { pageMetadata } from '@/content';

export const metadata = pageMetadata('en', 'projects');

export default function Page() {
  return <Projects lang="en" />;
}
