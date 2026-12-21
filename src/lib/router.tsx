import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

interface RouterContextValue {
  pathname: string;
  search: string;
  hash: string;
  navigate: (to: string, options?: { replace?: boolean }) => void;
}

const RouterContext = createContext<RouterContextValue>({
  pathname: '/',
  search: '',
  hash: '',
  navigate: () => {},
});

function normalizePath(path: string): string {
  if (!path) return '/';
  const cleaned = path.replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned;
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [locationState, setLocationState] = useState(() => ({
    pathname: normalizePath(window.location.pathname),
    search: window.location.search,
    hash: window.location.hash,
  }));

  useEffect(() => {
    const handlePopState = () => {
      setLocationState({
        pathname: normalizePath(window.location.pathname),
        search: window.location.search,
        hash: window.location.hash,
      });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to: string, options?: { replace?: boolean }) => {
    if (/^(https?:|mailto:|tel:)/i.test(to)) {
      window.location.href = to;
      return;
    }

    const url = new URL(to, window.location.origin);
    const nextPathname = normalizePath(url.pathname);
    const nextSearch = url.search;
    const nextHash = url.hash;
    const full = `${nextPathname}${nextSearch}${nextHash}`;

    const isSamePath =
      nextPathname === normalizePath(window.location.pathname) &&
      nextSearch === window.location.search;

    if (options?.replace) {
      window.history.replaceState({}, '', full);
    } else if (`${window.location.pathname}${window.location.search}${window.location.hash}` !== full) {
      window.history.pushState({}, '', full);
    }

    setLocationState({
      pathname: nextPathname,
      search: nextSearch,
      hash: nextHash,
    });

    if (nextHash) {
      requestAnimationFrame(() => {
        const target = document.getElementById(nextHash.slice(1));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    } else if (!isSamePath) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      const mainEl = document.getElementById('main-content');
      if (mainEl) {
        mainEl.focus({ preventScroll: true });
      }
    }
  }, []);

  const value = useMemo(
    () => ({
      ...locationState,
      navigate,
    }),
    [locationState, navigate],
  );

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useRouter() {
  return useContext(RouterContext);
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  replace?: boolean;
}

export function Link({ to, replace, onClick, children, ...rest }: LinkProps) {
  const { navigate } = useRouter();

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.altKey ||
      event.ctrlKey ||
      event.shiftKey ||
      rest.target === '_blank'
    ) {
      return;
    }
    if (/^(https?:|mailto:|tel:)/i.test(to)) {
      return;
    }
    event.preventDefault();
    navigate(to, { replace });
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
