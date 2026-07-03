import Cookies from 'js-cookie';

export function getInitialToken() {
  return Cookies.get('accessToken') ?? null;
}

