import { makeVar } from '@apollo/client';

export const accessTokenVar = makeVar<string | null>(null);

export const getAccessToken = () => accessTokenVar();
export const setAccessToken = (token: string | null) => accessTokenVar(token);
