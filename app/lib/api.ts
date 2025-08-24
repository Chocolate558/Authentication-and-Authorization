const API_URL = 'http://localhost:5000/api';

type registerProp = {
  email : String,
  password : String,
  name?: String | null;
}


export const register = async (userData : registerProp) => {
  try {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
      credentials: 'include'
    });

    // First check if response exists
    if (!response) {
      throw new Error('No response from server');
    }

    // Check content type before parsing
    // have problem with this
    const contentType = response.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
      const text = await response.text();
      throw new Error(text || 'Server returned non-JSON response');
    }

    // Now safe to parse JSON
    const data = await response.json();

    if (!response.ok) {
      return { successful : false, error : data.error };
    }


    return { successful : true, ...data } // error??
  } catch (error : any) {
    console.error('Registration error:', error);
    throw new Error(error?.message || 'Registration failed');
  }
};

// Login user
export const login = async (userData : registerProp) => {
  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
      credentials: 'include', 
    });
  
    const data = await response.json();
  
    if (!response.ok) {
      return { successful : false, error : data.error };
    }
    
    console.log("data = ", data);
    return { successful : true, ...data };
  } catch (err : any) {
    console.error(err?.message || 'login error');
  }
};

// Get user profile
export const getMe = async (token : String) => {
  const response = await fetch(`${API_URL}/auth/me`, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'Something went wrong');
  }

  return data;
};