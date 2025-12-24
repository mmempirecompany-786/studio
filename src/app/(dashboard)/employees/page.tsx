import { redirect } from 'next/navigation';

export default function EmployeesRootPage() {
  redirect('/employees/list');
}
