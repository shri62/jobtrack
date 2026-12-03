# Capstone Proposal: JobTrack – Job Application Tracker

**Name:** [Shraddha Deobhankar]
**Stack:** MERN (MongoDB, Express, React, Node.js)

## What I want to build

For my capstone I want to build JobTrack, a job application tracker.

When I'm job hunting, I apply to a lot of places and it's easy to lose track of where I applied and what stage I'm at. JobTrack keeps everything in one place.

A user creates a "job search" (for example, "Frontend Developer Jobs 2027") and adds the jobs they apply for inside it. Each application has a stage: Wishlist, Applied, Interview, Offer, or Rejected. The user can move an application to the next stage as things change, and see everything on a board with one column per stage.

It follows the same structure as Pro-Tasker:
- Project → Job Search
- Task → Application
- To Do / In Progress / Done → Wishlist / Applied / Interview / Offer / Rejected

## Features

- Sign up, log in, and log out
- Passwords are hashed with bcrypt (in a pre-save hook) before they are saved
- Login uses JWT, and all private routes are protected with auth middleware
- Create, view, edit, and delete job searches
- A dashboard showing all my job searches
- A detail page for one job search, showing its applications in stage columns
- Add, edit, and delete applications (company, position, notes, job link, stage)
- Move an application to a different stage
- Users can only see and change their own data (ownership checks on every route)
- Loading and error messages so the user knows what's happening
- Works on desktop, tablet, and mobile

If I have time after deploying:
- Invite another user to view and update a job search
- Drag and drop cards between columns

## Technologies

- **Backend:** Node.js, Express, MongoDB Atlas, Mongoose, bcrypt, JWT, dotenv, cors
- **Frontend:** React with Vite, React Router, Context API, custom hooks, CSS
- **Deployment:** Render (backend as a web service, frontend as a static site)
- **Tools:** Git, GitHub, Postman

## Data

- **User:** name, email, password
- **JobSearch:** name, description, owner (linked to User)
- **Application:** company, position, description, job link, status, jobSearch (linked to JobSearch), owner (linked to User)

## API routes

- `POST /api/users/register` – sign up
- `POST /api/users/login` – log in
- `GET /api/users/me` – get the logged-in user
- `GET /api/searches` – get all my job searches
- `POST /api/searches` – create a job search
- `GET /api/searches/:id` – get one job search
- `PUT /api/searches/:id` – update a job search
- `DELETE /api/searches/:id` – delete a job search
- `GET /api/searches/:searchId/applications` – get all applications in a job search
- `POST /api/searches/:searchId/applications` – add an application
- `GET /api/searches/:searchId/applications/:id` – get one application
- `PUT /api/searches/:searchId/applications/:id` – update an application or change its stage
- `DELETE /api/searches/:searchId/applications/:id` – delete an application

## Timeline

I have one week. My goal is to finish the main app in 4 days so I have extra time for fixing bugs.

- **Day 1:** Backend – setup, models, sign up and login, auth middleware, all CRUD routes with ownership checks. Test everything in Postman.
- **Day 2:** Frontend – React setup, routing, auth context, login and sign up pages, dashboard.
- **Day 3:** Job search page with stage columns, application forms, loading and error states, mobile-friendly design, README.
- **Day 4:** Deploy backend and frontend on Render and test the live app.
- **Days 5–6:** Fix bugs, and add extra features if I have time.
- **Day 7:** Practice my presentation.

## What I will submit

- Public GitHub repo with frontend and backend
- Live backend and frontend links on Render
- README with project description, setup steps, and API routes
- A 5–10 minute live demo
