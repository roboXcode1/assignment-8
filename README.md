# SkillSphere

<div align="center">

**A modern online learning platform for discovering, enrolling in, and learning in-demand skills.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20SkillSphere-6366f1?style=for-the-badge&logo=vercel)](https://assignment-8-nine-zeta.vercel.app/)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=nextdotjs)](https://nextjs.org/)
[![Better Auth](https://img.shields.io/badge/Better%20Auth-Enabled-orange?style=for-the-badge)](https://better-auth.com/)

[Live Application](https://assignment-8-nine-zeta.vercel.app/) · [GitHub Repository](https://github.com/roboXcode1/assignment-8)

</div>

## Overview

**SkillSphere** is a responsive course discovery platform built for the Assignment Category A8-Orange. It helps learners explore development, design, marketing, programming, and data science courses, review course details, and manage their learning profile.

The project uses the Next.js App Router and provides secure authentication, protected course details, profile updates, course search, animated interfaces, and MongoDB-backed user data.

## Key Features

- Responsive navigation and persistent footer
- Email/password registration and login
- Google social authentication
- Protected course details pages
- Automatic redirect back after authentication
- Search courses by title
- Popular and trending course sections
- Top instructors and learning tips
- Logged-in profile with editable name and image
- Logout and pending-session states
- Loading states and custom not-found page
- Toast notifications for user actions
- Motion-powered reveal animations
- Secure environment variable configuration

## Application Routes

| Route | Description |
|---|---|
| `/` | Home page with hero, popular courses, learning tips, and instructors |
| `/course` | All courses with title search |
| `/course/[id]` | Protected course details and curriculum |
| `/login` | Email/password and Google login |
| `/register` | Account registration |
| `/myProfile` | Logged-in user profile |
| `/myProfile/update` | Update profile name and image |

## Tech Stack

- **Framework:** Next.js 16 with App Router
- **Language:** JavaScript / JSX
- **Styling:** Tailwind CSS 4 and DaisyUI
- **Authentication:** Better Auth
- **Database:** MongoDB
- **Animations:** Motion
- **Notifications:** React Toastify
- **Icons:** React Icons
- **Forms:** React Hook Form
- **Deployment:** Vercel

## NPM Packages

```json
{
  "dependencies": {
    "@better-auth/mongo-adapter": "^1.7.29",
    "better-auth": "^1.7.29",
    "mongodb": "^7.10.0",
    "motion": "^14.14.0",
    "next": "16.4.6",
    "react": "19.3.0",
    "react-dom": "19.3.0",
    "react-hook-form": "^7.92.0",
    "react-icons": "^5.7.0",
    "react-toastify": "^11.2.0"
  }
}
```

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm
- MongoDB database
- Google OAuth credentials

### Installation

```bash
git clone https://github.com/roboXcode1/assignment-8.git
cd assignment-8/skillsphere
npm install
```

### Environment Variables

Create a `.env.local` file in the project root:

```env
BETTER_AUTH_SECRET=your_better_auth_secret
BETTER_AUTH_URL=http://localhost:3000
MONGO_URI=your_mongodb_connection_string
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

Never commit real credentials or `.env` files to GitHub.

### Run Locally

```bash
npm run dev
```

Open `http://localhost:3000`.

### Production Build

```bash
npm run lint
npm run build
npm start
```

## Deployment

The application is deployed on Vercel:

**https://assignment-8-nine-zeta.vercel.app/**

For deployment, add the environment variables above in the Vercel project settings and use `https://assignment-8-nine-zeta.vercel.app/` as `BETTER_AUTH_URL`.
