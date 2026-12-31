import Home from '@/components/pages/Home';
import { pageMetadata } from '@/content';

export const metadata = pageMetadata('pt', 'home');

export default function Page() {
  return <Home lang="pt" />;
}
