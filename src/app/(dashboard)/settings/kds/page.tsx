import { redirect } from 'next/navigation';

export default function KdsRootPage() {
  redirect('/settings/kds/list');
}
