export const saveToken = (token: string | undefined) => {
    localStorage.setItem('token', token || '');
}

export const getToken = (): string | undefined => {
    return localStorage.getItem('token') || undefined;
}

