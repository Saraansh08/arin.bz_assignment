const authService = {
  login: async ({ email, password }) => {
    const response = await fetch('http://localhost:4000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.message || 'Login failed');
    }
    const data = await response.json();
    // Assuming the API returns { user: {}, token: '' }
    return data;
  },
  signup: async ({ username, email, password }) => {
    const response = await fetch('http://localhost:4000/api/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, email, password })
    });
    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.message || 'Signup failed');
    }
    const data = await response.json();
    // Assuming the API returns { user: {}, token: '' }
    return data;
  }
};

export default authService;
