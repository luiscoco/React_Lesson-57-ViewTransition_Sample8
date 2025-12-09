import { ViewTransition, addTransitionType, startTransition, useState } from 'react';

const routes = ['home', 'settings', 'about'];

export default function RouterLikeDemo() {
  const [routeIndex, setRouteIndex] = useState(0);

  function navigate(nextIndex, navigationType) {
    startTransition(() => {
      addTransitionType(`navigation-${navigationType}`);
      setRouteIndex(nextIndex);
    });
  }

  const route = routes[routeIndex];

  return (
    <div className="router-demo">
      <nav>
        {routes.map((r, i) => (
          <button
            key={r}
            disabled={i === routeIndex}
            onClick={() => navigate(i, i > routeIndex ? 'forward' : 'back')}
          >
            {r}
          </button>
        ))}
      </nav>

      <ViewTransition
        default={{
          'navigation-back': 'vt-slide-right',
          'navigation-forward': 'vt-slide-left',
        }}
      >
        <div className="route-view">
          <h1>{route.toUpperCase()}</h1>
          <p>This is the {route} page.</p>
        </div>
      </ViewTransition>
    </div>
  );
}
