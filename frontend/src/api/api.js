//  backend address, read from frontend/.env
const API_URL = import.meta.env.VITE_API_URL;

// One function for every call to the backend.
// path:   the ending, e.g. '/users/login'
// method: GET, POST, PUT or DELETE (GET if not given)
// body:   the data to send (optional)
// token:  the login token (optional)
export const apiRequest = async (path, { method = 'GET', body, token } = {}) => {
  //  Headers: say we're sending JSON
  const headers = { 'Content-Type': 'application/json' };

  // if logged in, attach the token like Postman did: "Bearer <token>"
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  // send the request to the backend
  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined, // turn the object into JSON text
  });

  //read the answer. If there's no JSON, use an empty object
  const data = await response.json().catch(() => ({}));

  // if the status is not OK (not 200-299), throw the server's message
  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong');
  }

  //   give the data back to the page
  return data;
};
