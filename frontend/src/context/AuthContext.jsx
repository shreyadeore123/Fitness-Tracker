import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { unauthenticatedPost } from '../api/client';
const AuthContext = createContext(undefined);
function decodeJwt(token) {
    try {
        const [, payload] = token.split('.');
        const base64 = payload.replace(/-/g, '+').replace(/_/g, '/');
        const json = decodeURIComponent(atob(base64)
            .split('')
            .map((c) => `%${`00${c.charCodeAt(0).toString(16)}`.slice(-2)}`)
            .join(''));
        return JSON.parse(json);
    }
    catch {
        return null;
    }
}
function isTokenExpired(token) {
    if (!token)
        return true;
    const payload = decodeJwt(token);
    if (!payload?.exp)
        return true;
    const nowSeconds = Date.now() / 1000;
    // Small safety margin to avoid using tokens about to expire
    return payload.exp < nowSeconds + 30;
}
function loadStoredTokens() {
    const access = localStorage.getItem('ft_access_token');
    const refresh = localStorage.getItem('ft_refresh_token') ?? undefined;
    if (!access)
        return null;
    return { access, refresh };
}
export const AuthProvider = ({ children }) => {
    const [accessToken, setAccessToken] = useState(null);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const stored = loadStoredTokens();
        if (stored && (!isTokenExpired(stored.access) || !isTokenExpired(stored.refresh ?? null))) {
            setAccessToken(stored.access);
        }
        else {
            localStorage.removeItem('ft_access_token');
            localStorage.removeItem('ft_refresh_token');
            localStorage.removeItem('ft_username');
        }
        setLoading(false);
    }, []);
    const persistTokens = (tokens, username) => {
        localStorage.setItem('ft_access_token', tokens.access);
        if (tokens.refresh) {
            localStorage.setItem('ft_refresh_token', tokens.refresh);
        }
        localStorage.setItem('ft_username', username);
        setAccessToken(tokens.access);
    };
    const login = async (username, password) => {
        const { data, error } = await unauthenticatedPost('/token/', {
            username,
            password,
        });
        if (error || !data?.access) {
            return {
                ok: false,
                error: error?.message ?? 'Unable to sign in. Please try again.',
            };
        }
        persistTokens({ access: data.access, refresh: data.refresh }, username);
        return { ok: true };
    };
    const register = async (data) => {
        const { error } = await unauthenticatedPost('/register/', data);
        if (error) {
            return {
                ok: false,
                error: error.message,
                fieldErrors: error.fieldErrors,
            };
        }
        return { ok: true };
    };
    const logout = () => {
        localStorage.removeItem('ft_access_token');
        localStorage.removeItem('ft_refresh_token');
        localStorage.removeItem('ft_username');
        setAccessToken(null);
    };
    const value = useMemo(() => ({
        accessToken,
        isAuthenticated: !!accessToken,
        loading,
        login,
        register,
        logout,
    }), [accessToken, loading]);
    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return ctx;
}
