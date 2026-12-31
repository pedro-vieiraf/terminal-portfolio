import Projects from '@/components/pages/Projects';
import { pageMetadata } from '@/content';

export const metadata = pageMetadata('pt', 'projects');

export default function Page() {
  return <Projects lang="pt" />;
}
