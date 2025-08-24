

const API_URL = 'http://localhost:5000/api';

export default async function customFetch(url : RequestInfo, init : RequestInit) : Promise<Response> {

  const authInit : RequestInit = {
    ...init,
    headers : {
      ...(init.headers || {}),
      'Content-Type' : 'application/json',
    },
    credentials : 'include'
  }

  const response = await fetch(url, authInit);

  if (response.status == 401) {
    const refresh = await refreshAccessToken();

    if (refresh) {
      const retryInit : RequestInit = {
        ...init,
        headers : {
          ...(init.headers || {}),
          'Content-type' : 'application/json',
        },
        credentials : 'include'
      }

      const retry = await fetch(url, retryInit);

      return retry;
    }
  }

  return response;
}

async function refreshAccessToken() : Promise<boolean> {
  try {
    const response = await fetch(`${API_URL}/auth/refreshAccessToken`, {
      method : "POST",
      credentials : 'include'
    });
  
    if (!response.ok) {
      return false;
    }
  
    return true;
  } catch (error : any) {
    console.log(error?.message || 'Error with refresh token');
    return false;
  }
}