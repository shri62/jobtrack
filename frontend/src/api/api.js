// The backend address, read from frontend/.env
const API_URL = import.meta.env.VITE_API_URL;

// One function for every call to the backend.
// path:   the ending, e.g. '/users/login'
// method: GET, POST, PUT or DELETE (GET if not given)
// body:   the data to send (optional)
// token:  the login token (optional)
export const apiRequest = async (path, { method = 'GET', body, token } = {}) => {
  // 1. Headers: say we're sending JSON
  const headers = { 'Content-Type': 'application/json' };

  // 2. If logged in, attach the token like Postman did: "Bearer <token>"
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  // 3. Send the request to the backend
  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined, // turn the object into JSON text
  });

  // 4. Read the answer. If there's no JSON, use an empty object
  const data = await response.json().catch(() => ({}));

  // 5. If the status is not OK (not 200-299), throw the server's message
  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong');
  }

  // 6. Success: give the data back to the page
  return data;
};
