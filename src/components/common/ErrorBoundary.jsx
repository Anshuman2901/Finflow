import { Component } from 'react'

/**
 * ErrorBoundary
 * Catches JavaScript errors anywhere in the child component tree.
 * Shows a friendly fallback UI instead of crashing the whole app.
 * 
 * Viva point: "I added an ErrorBoundary to gracefully handle unexpected
 * runtime errors without crashing the entire application."
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, info) {
    console.error('ErrorBoundary caught:', error, info)
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null })
    window.location.href = '/dashboard'
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-dark-900 flex items-center justify-center p-6">
          <div className="text-center max-w-sm animate-slide-up">
            <div className="text-5xl mb-4">⚠️</div>
            <h1 className="text-xl font-bold text-white mb-2">Something went wrong</h1>
            <p className="text-sm text-gray-500 mb-2">
              An unexpected error occurred in the application.
            </p>
            <p className="text-xs font-mono text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl p-3 mb-6 text-left break-all">
              {this.state.error?.message || 'Unknown error'}
            </p>
            <button
              onClick={this.handleReset}
              className="bg-primary-500 hover:bg-primary-600 text-white text-sm font-semibold px-6 py-2.5 rounded-xl transition-colors"
            >
              ← Back to Dashboard
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}
