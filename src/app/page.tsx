import { personas } from '@/data/personas';
import { HomeClient } from './HomeClient';

export default function Home() {
  return <HomeClient personas={personas} />;
}
