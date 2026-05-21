import {
  ApolloClient,
  ApolloLink,
  HttpLink,
  InMemoryCache,
} from "@apollo/client";
import { CombinedGraphQLErrors } from "@apollo/client/errors";
import { SetContextLink } from "@apollo/client/link/context";
import { ErrorLink } from "@apollo/client/link/error";
import { Observable } from "rxjs";

import { useAuthStore } from "@/stores/auth";

const httpLink = new HttpLink({
  uri: import.meta.env.VITE_GRAPHQL_ENDPOINT_URL,
});

const authLink = new SetContextLink((prevContext) => {
  const token = useAuthStore.getState().token;

  return {
    headers: {
      ...prevContext.headers,
      ...(token ? { authorization: `Bearer ${token}` } : {}),
    },
  };
});

/**
 * Single in-flight refresh promise so N concurrent 401s
 * dedupe into ONE refresh call.
 */
let refreshInFlight: Promise<boolean> | null = null;

function refreshAccessToken(): Promise<boolean> {
  if (!refreshInFlight) {
    refreshInFlight = useAuthStore
      .getState()
      .refresh()
      .finally(() => {
        refreshInFlight = null;
      });
  }
  return refreshInFlight;
}

const errorLink = new ErrorLink(({ error, operation, forward }) => {
  if (!CombinedGraphQLErrors.is(error)) return;

  const isAuthError = error.errors.some(
    (err) => err.extensions?.code === "UNAUTHENTICATED",
  );
  if (!isAuthError) return;

  // The refresh call itself failing is fatal — log out.
  if (operation.operationName === "RefreshToken") {
    useAuthStore.getState().logout();
    return;
  }

  // Don't loop: only retry an operation once.
  const context = operation.getContext() as { _retriedAfterRefresh?: boolean };
  if (context._retriedAfterRefresh) {
    useAuthStore.getState().logout();
    return;
  }

  return new Observable((observer) => {
    refreshAccessToken()
      .then((ok) => {
        if (!ok) {
          useAuthStore.getState().logout();
          observer.complete();
          return;
        }
        operation.setContext({ ...context, _retriedAfterRefresh: true });
        forward(operation).subscribe({
          next: observer.next.bind(observer),
          error: observer.error.bind(observer),
          complete: observer.complete.bind(observer),
        });
      })
      .catch((err) => {
        useAuthStore.getState().logout();
        observer.error(err);
      });
  });
});

export const apolloClient = new ApolloClient({
  link: ApolloLink.from([errorLink, authLink, httpLink]),
  cache: new InMemoryCache(),
});
