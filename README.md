**Redux Student List**

A small React + Redux sample project that demonstrates adding, editing, removing and searching students. Includes a simple client-side pagination implementation.

**Quick Start**
- **Install:**

```bash
npm install
```

- **Run (development):**

```bash
npm run dev
```

- **Build / Preview:**

```bash
npm run build
npm run preview
```

**Scripts**
- **dev:** runs the Vite dev server
- **build:** builds the production bundle
- **preview:** serve the production build locally

**Project Structure (key files)**
- **`src/App.jsx`**: main UI — add/edit form, search and pagination
- **`src/redux/action.js`**: action creators
- **`src/redux/reducer.js`**: reducer handling students
- **`src/redux/store.js`**: Redux store setup
- **`index.html`**, **`vite.config.js`**: app entry and dev tooling

**Features**
- Add a student (name + subject)
- Edit and remove students
- Search students by name (search is applied before pagination)
- Page navigation (client-side pagination, 10 items per page by default)

**Customization**
- Change items per page: open [src/App.jsx](src/App.jsx) and modify `perPagesStudent`.
- Pagination behavior: the app filters students first, then slices the filtered array for the current page.

**Troubleshooting**
- If the dev server fails, ensure Node.js (LTS) is installed.
- If you see React/Redux runtime errors, open the browser console and check `src/App.jsx` for mismatched state names (search, pagination variables).

If you'd like, I can update the README with screenshots, or add a short CHANGELOG and contribution notes.

