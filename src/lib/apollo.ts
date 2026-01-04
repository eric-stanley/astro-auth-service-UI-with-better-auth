import { ApolloClient, InMemoryCache, createHttpLink, from, Observable } from '@apollo/client';
import { setContext } from '@apollo/client/link/context';
import { onError } from '@apollo/client/link/error';
import { getAccessToken, setAccessToken } from './auth-token';
import { ENV } from '../config/env';

const httpLink = createHttpLink({
    uri: ENV.GRAPHQL_ENDPOINT,
    credentials: 'include', // Important for HttpOnly refresh cookie
});

const authLink = setContext((_, { headers }) => {
    const token = getAccessToken();
    return {
        headers: {
            ...headers,
            authorization: token ? `Bearer ${token}` : "",
        }
    }
});

// Refresh Token Logic
// We need a separate function or client to avoid circular loop if we used the same client?
// Ideally, simple fetch is enough for refresh.
const refreshAccessToken = async () => {
    try {
        const response = await fetch(ENV.GRAPHQL_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            credentials: 'include', // Send the refresh token cookie
            body: JSON.stringify({
                query: `
          mutation RefreshToken {
            refreshToken {
              accessToken
            }
          }
        `
            }),
        });

        const result = await response.json();
        if (result.errors) {
            throw new Error(result.errors[0].message);
        }

        return result.data.refreshToken.accessToken;
    } catch (error) {
        console.error("Failed to refresh token", error);
        return null;
    }
};

const errorLink = onError(({ graphQLErrors, operation, forward }) => {
    if (graphQLErrors) {
        for (const err of graphQLErrors) {
            if (err.extensions?.code === 'UNAUTHENTICATED' || err.message.includes('Unauthorized')) {
                // Avoid infinite loop on refresh logic itself if it fails
                if (operation.operationName === 'RefreshToken') return;

                // Try to refresh
                return new Observable((observer) => {
                    refreshAccessToken()
                        .then((newToken) => {
                            if (!newToken) {
                                setAccessToken(null);
                                observer.error(err);
                                return;
                            }

                            setAccessToken(newToken);

                            // Retry the failed request with new token
                            const oldHeaders = operation.getContext().headers;
                            operation.setContext({
                                headers: {
                                    ...oldHeaders,
                                    authorization: `Bearer ${newToken}`,
                                },
                            });

                            const subscriber = {
                                next: observer.next.bind(observer),
                                error: observer.error.bind(observer),
                                complete: observer.complete.bind(observer),
                            };

                            forward(operation).subscribe(subscriber);
                        })
                        .catch((error) => {
                            observer.error(error);
                        });
                });
            }
        }
    }
});

export const client = new ApolloClient({
    link: from([errorLink, authLink, httpLink]),
    cache: new InMemoryCache(),
});
