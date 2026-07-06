import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] grid place-items-center px-6">
      <div className="text-center">
        <div className="font-display text-8xl gold-text">404</div>
        <h1 className="mt-4 font-display text-3xl">Page not found</h1>
        <p className="mt-2 text-neutral-600">The page you’re looking for doesn’t exist or has been moved.</p>
        <Link to="/" className="mt-6 inline-flex items-center gap-2 rounded-full bg-neutral-900 hover:bg-neutral-800 text-white px-6 py-3.5 text-sm font-medium"><ArrowLeft className="h-4 w-4" /> Back to Home</Link>
      </div>
    </div>
  );
}
