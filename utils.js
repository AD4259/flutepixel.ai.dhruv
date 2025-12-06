export function createPageUrl(name) {
  // Map page names used in Layout to actual routes in App
  const lower = (name || '').toLowerCase();
  switch (lower) {
    case 'landing':
      return '/';
    case 'chat':
      return '/chat';
    case 'generate':
      return '/generate';
    case 'subscription':
      return '/subscription';
    case 'admindashboard':
      return '/admindashboard';
    default:
      return '/';
  }
}

