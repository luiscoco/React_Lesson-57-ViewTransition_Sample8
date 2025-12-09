# React View Transition Router Demo

A minimal Vite + React 19 playground showing how to build router‑like navigation with the new View Transition helpers (`ViewTransition`, `startTransition`, and `addTransitionType`). The demo swaps between three mock routes and tags each navigation with a transition type so you can hook up animations.

## Features
- **Router-style navigation** between `home`, `settings`, and `about` without a router dependency.
- **Transition tagging**: `addTransitionType` labels the current navigation (`navigation-forward` / `navigation-back`) so `ViewTransition` can pick the right animation.
- **React 19 APIs**: Uses `startTransition` to ensure state updates participate in the view transition lifecycle.
- **Animation-ready hooks**: CSS classes (`vt-slide-left`, `vt-slide-right`) are provided as targets for your `::view-transition-old/new` definitions.

### Core view/transition wiring
```jsx
import { ViewTransition, addTransitionType, startTransition, useState } from 'react';

const routes = ['home', 'settings', 'about'];

function RouterLikeDemo() {
  const [routeIndex, setRouteIndex] = useState(0);

  function navigate(nextIndex, navigationType) {
    startTransition(() => {
      addTransitionType(`navigation-${navigationType}`);
      setRouteIndex(nextIndex);
    });
  }

  const route = routes[routeIndex];

  return (
    <>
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
    </>
  );
}
```

### Styling targets for custom animations
```css
/* Add your ::view-transition-old/new rules for these names */
.vt-slide-left { }
.vt-slide-right { }
```

## Run It
```sh
# install deps
npm install

# start dev server
npm run dev

# production build
npm run build

# preview the production build
npm run preview
```

Open the dev server URL (printed in the terminal) and click the nav buttons to see the route swap and transition class names applied.
