# Testing Plan

## Backend Testing

Backend tests use Jest, Supertest, and mongodb-memory-server.

Test cases include:

1. Registering a new user
2. Logging in and receiving a JWT token
3. Rejecting access to protected routes without a token
4. Creating a study goal and generating a plan
5. Submitting a quiz result
6. Fetching progress summary

## Frontend Testing

Frontend tests use Vitest and React Testing Library.

Test cases include:

1. Home page renders main heading
2. ProgressBar shows correct percentage
3. StudyPlanCard displays weekly tasks

## Manual Testing

Manual testing should include:

- Registering and logging in from the browser
- Creating a study goal
- Taking quizzes
- Checking dashboard updates
- Testing responsive layout on mobile size
- Testing deployed links

## Suggested Screenshots for Submission

- Login page
- Dashboard with study plan
- Quiz page
- Quiz result
- Postman API test
- Render backend deployment
- Vercel frontend deployment
