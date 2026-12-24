const API_BASE = `${(import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '')}/api`;
function getAccessToken() {
    return localStorage.getItem('ft_access_token');
}
async function parseJsonSafe(response) {
    const contentType = response.headers.get('content-type') ?? '';
    if (!contentType.includes('application/json')) {
        return null;
    }
    try {
        return await response.json();
    }
    catch {
        return null;
    }
}
async function refreshAccessToken() {
    const refresh = localStorage.getItem('ft_refresh_token');
    if (!refresh)
        return null;
    const response = await fetch(`${API_BASE}/token/refresh/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refresh }),
    });
    if (!response.ok)
        return null;
    const { access } = await response.json();
    localStorage.setItem('ft_access_token', access);
    return access;
}
export async function apiFetch(path, options = {}) {
    const token = getAccessToken();
    const headers = {
        'Content-Type': 'application/json',
        ...(options.headers ?? {}),
    };
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }
    let response = await fetch(`${API_BASE}${path}`, {
        ...options,
        headers,
    });
    if (response.status === 401) {
        const access = await refreshAccessToken();
        if (access) {
            headers['Authorization'] = `Bearer ${access}`;
            response = await fetch(`${API_BASE}${path}`, { ...options, headers });
        }
    }
    const status = response.status;
    const payload = await parseJsonSafe(response);
    if (response.ok) {
        return {
            data: (payload ?? null),
            error: null,
            status,
        };
    }
    const baseError = {
        status,
        message: 'Unexpected error',
    };
    if (payload) {
        if (typeof payload.detail === 'string') {
            baseError.message = payload.detail;
        }
        else if (typeof payload.message === 'string') {
            baseError.message = payload.message;
        }
        else if (status === 400) {
            baseError.message = 'Please fix the highlighted fields.';
            baseError.fieldErrors = payload;
        }
        else if (status === 401) {
            baseError.message = 'Your session has expired or you are not authenticated.';
        }
        else if (status === 403) {
            baseError.message = 'You do not have permission to perform this action.';
        }
    }
    else {
        if (status === 400) {
            baseError.message = 'Bad request.';
        }
        else if (status === 401) {
            baseError.message = 'Unauthorized.';
        }
        else if (status === 403) {
            baseError.message = 'Forbidden.';
        }
    }
    // Clear tokens on 401/403 so the app can redirect to login.
    if (status === 401) {
        localStorage.removeItem('ft_access_token');
        localStorage.removeItem('ft_refresh_token');
        localStorage.removeItem('ft_username');
        window.location.assign('/login');
    }
    return {
        data: null,
        error: baseError,
        status,
    };
}
export async function unauthenticatedPost(path, body) {
    const response = await fetch(`${API_BASE}${path}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
    });
    const status = response.status;
    const payload = await parseJsonSafe(response);
    if (response.ok) {
        return {
            data: (payload ?? null),
            error: null,
            status,
        };
    }
    const baseError = {
        status,
        message: 'Unexpected error',
    };
    if (payload) {
        if (typeof payload.detail === 'string') {
            baseError.message = payload.detail;
        }
        else if (typeof payload.message === 'string') {
            baseError.message = payload.message;
        }
        else if (status === 400) {
            baseError.message = 'Please fix the highlighted fields.';
            baseError.fieldErrors = payload;
        }
        else if (status === 401) {
            baseError.message = 'Invalid credentials.';
        }
    }
    else if (status === 400) {
        baseError.message = 'Bad request.';
    }
    return {
        data: null,
        error: baseError,
        status,
    };
}
