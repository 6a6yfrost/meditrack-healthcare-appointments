import { Link } from 'react-router-dom';
import { PublicLayout } from '../../components/layout/PublicLayout';
import { Button } from '../../components/ui/Button';

export function NotFound() {
  return (
    <PublicLayout>
      <div className="max-w-md mx-auto text-center py-24">
        <h1 className="text-6xl font-bold text-primary-600 mb-4">404</h1>
        <p className="text-slate-600 mb-6">This page does not exist.</p>
        <Link to="/"><Button>Back home</Button></Link>
      </div>
    </PublicLayout>
  );
}