import Home from '@/components/pages/Home';
import { pageMetadata } from '@/content';

export const metadata = pageMetadata('en', 'home');

export default function Page() {
  return <Home lang="en" />;
}
