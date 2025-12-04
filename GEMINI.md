# GEMINI.md

## Project Overview

This is a Next.js-based blog project. The main purpose of this project is to display blog posts that are written in simple text files. The application is styled using Tailwind CSS.

The project is structured as follows:

*   `app/page.tsx`: The main page of the application, which displays a list of all blog posts.
*   `components/PostList.tsx`: A component that renders the list of blog posts.
*   `pages/post/[postId].tsx`: A dynamic route that renders a single blog post. The content of the post is fetched from a text file.
*   `public/posts`: A directory containing the blog posts as text files.
*   `scraper.py`: A Python script for scraping content.
*   `venv`: A virtual environment for Python.

## Building and Running

To build and run this project, you need to have Node.js and npm (or yarn/pnpm/bun) installed.

1.  **Install dependencies:**
    ```bash
    npm install
    ```

2.  **Run the development server:**
    ```bash
    npm run dev
    ```
    This will start the development server on [http://localhost:3000](http://localhost:3000).

3.  **Build for production:**
    ```bash
    npm run build
    ```

4.  **Start the production server:**
    ```bash
    npm run start
    ```

5.  **Lint the code:**
    ```bash
    npm run lint
    ```

## Development Conventions

*   **Styling:** The project uses Tailwind CSS for styling. Utility classes are used directly in the components.
*   **Components:** Reusable UI components are located in the `components` directory.
*   **Data Fetching:** The blog posts are fetched from the `public/posts` directory using `fs` and `path` modules. The pages are statically generated using `getStaticPaths` and `getStaticProps`.
*   **Linting:** The project uses ESLint for linting. The configuration is in `.eslintrc.json`.
