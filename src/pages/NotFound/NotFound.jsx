import { Link } from 'react-router-dom'
import Button from '../../components/common/Button'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-dark-900 flex items-center justify-center p-4">
      <div className="text-center animate-slide-up">
        <div className="text-7xl font-black text-white/5 mb-2">404</div>
        <div className="text-5xl mb-4">🗺️</div>
        <h1 className="text-xl font-bold text-white mb-2">Page Not Found</h1>
        <p className="text-sm text-gray-500 mb-8 max-w-xs mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link to="/dashboard">
          <Button size="lg">← Back to Dashboard</Button>
        </Link>
      </div>
    </div>
  )
}
