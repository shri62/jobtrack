# JobTrack – Job Application Tracker

JobTrack helps you keep track of the jobs you apply for.

You create a **job search** (for example "Frontend Jobs 2027") and add your **job applications** to it.
Each application has a stage: **Wishlist, Applied, Interview, Offer, or Rejected**.
You can move an application from one stage to another on a board.

It follows the Pro-Tasker idea: **Job Search = Project** and **Application = Task**.



## Live Links

- Frontend (the website): https://jobtrack-app-45vc.onrender.com
- Backend (the API): https://jobtrack-i5b5.onrender.com
- GitHub: https://github.com/shri62/jobtrack

Note: the backend is on Render's free plan. If nobody has used it for a while, the first load can take about 50 seconds.

## What You Can Do

- Sign up, log in and log out
- Create, edit and delete job searches
- Add, edit and delete job applications
- Change the stage of an application
- See only your own data (other users cannot see or change it)
- Use it on a computer, tablet or phone

## Tools Used

- **Backend:** Node.js, Express, MongoDB Atlas, Mongoose, JWT, bcryptjs
- **Frontend:** React (Vite), React Router, Context API
- **Hosting:** Render

## How to Run It on Your Computer

### 1. Backend

command
cd backend
npm install


Make a file called `backend/.env` with:


PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=any_long_secret_text
CLIENT_URL=http://localhost:5173


Start the backend:

command
npm run dev


The backend runs at http://localhost:3000

### 2. Frontend

Open a second terminal:


cd frontend
npm install


Make a file called `frontend/.env` with:


VITE_API_URL=http://localhost:3000/api


Start the frontend:

command
npm run dev

Open http://localhost:5173 in your browser.

## API Endpoints

Routes marked **Yes** need you to be logged in. Send the token like this:
`Authorization: Bearer <token>`

### Users

| Method | URL | What it does | Login needed |

| POST | /api/users/register | Create an account | No |
| POST | /api/users/login | Log in | No |
| GET | /api/users/me | Get my details | Yes |

### Job Searches

| Method | URL | What it does | Login needed |

| GET | /api/searches | Get all my job searches | Yes |
| POST | /api/searches | Create a job search | Yes |
| GET | /api/searches/:id | Get one job search | Yes |
| PUT | /api/searches/:id | Edit a job search | Yes |
| DELETE | /api/searches/:id | Delete a job search | Yes |

### Applications

| Method | URL | What it does | Login needed |

| GET | /api/searches/:searchId/applications | Get all applications in a job search | Yes |
| POST | /api/searches/:searchId/applications | Add an application | Yes |
| GET | /api/searches/:searchId/applications/:id | Get one application | Yes |
| PUT | /api/searches/:searchId/applications/:id | Edit an application or change its stage | Yes |
| DELETE | /api/searches/:searchId/applications/:id | Delete an application | Yes |

## Security

- Passwords are scrambled with bcrypt before they are saved.
- After login you get a JWT token, and the server checks it on every private route.
- Every route checks that the job search belongs to you. If not, you get "403 Forbidden".
- Secret values (database password, JWT secret) are kept in `.env` files, which are not uploaded to GitHub.

## Ideas for Later

- Invite a friend or mentor to see a job search
- Drag and drop cards between columns
- AI help with cover letters and interview practice
