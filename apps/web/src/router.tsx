import { createRouter } from '@tanstack/react-router';
import { setupRouterSsrQueryIntegration } from '@tanstack/react-router-ssr-query';
import type { PropsWithChildren } from 'react';

import { QueryProvider, getContext } from '@/providers/query-provider';
import { routeTree } from '@/routeTree.gen';

// Create a new router instance
export const getRouter = () => {
  const rqContext = getContext();

  const router = createRouter({
    routeTree,
    context: { ...rqContext },
    defaultPreload: 'intent',
    Wrap: (props: PropsWithChildren) => {
      return <QueryProvider {...rqContext}>{props.children}</QueryProvider>;
    },
  });

  setupRouterSsrQueryIntegration({
    router,
    queryClient: rqContext.queryClient,
  });

  return router;
};
