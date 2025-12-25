import { redirect } from 'next/navigation';

export default function PaymentsRootPage() {
  redirect('/payments/pending');
}
