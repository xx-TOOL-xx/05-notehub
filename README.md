# 05-notehub

Homework 5 for the "React and client-side SPA architecture" course: NoteHub,
an app for keeping notes. It lists your notes page by page, searches them as
you type, creates new ones through a validated form and deletes them, all
against the course's NoteHub backend.

Live demo: https://05-notehub-phi-lake.vercel.app

## Stack

- React 19 and TypeScript, built with Vite
- TanStack Query for the server data: a query for the list, mutations for
  creating and deleting, cache invalidation after each change
- Formik and Yup for the note form, `use-debounce` for the search
- `axios`, `react-paginate`, `react-hot-toast`
- CSS Modules and `modern-normalize`; Prettier for formatting

## Running locally

The app needs a personal NoteHub token, which you can create in the backend
documentation: https://notehub-public.goit.study/api/docs

```bash
npm install
cp .env.example .env   # then put your token into VITE_NOTEHUB_TOKEN
npm run dev
```

Other scripts: `npm run build` (type check and production build),
`npm run preview`, `npm run format`.

The token is read from `VITE_NOTEHUB_TOKEN` and sent as
`Authorization: Bearer <token>`; it is never stored in the code. On Vercel it
is a project environment variable.

## Structure

```
src/
├── main.tsx                QueryClientProvider, modern-normalize
├── types/note.ts           Note, NoteTag, NewNote
├── services/noteService.ts fetchNotes, createNote, deleteNote and their types
└── components/
    ├── App/                page, search, modal state; the notes query
    ├── SearchBox/          controlled search input
    ├── Pagination/         React Paginate wrapper
    ├── NoteList/           the notes, with Delete (delete mutation)
    ├── Modal/              portal with Escape and backdrop closing
    ├── NoteForm/           Formik + Yup form (create mutation)
    ├── Loader/             loading status
    └── ErrorMessage/       error status
```

## Behaviour

- On load the first page of your notes is shown, 12 per page. `NoteList` is
  rendered only when there is at least one note, and `Pagination` only when
  there is more than one page.
- `SearchBox` is a controlled input. `App` debounces it with
  `useDebouncedCallback` (400 ms), so the backend gets one `search` request
  after you stop typing, and the search starts again from page 1.
- While the next page or search result loads, the current list stays on
  screen (`keepPreviousData`).
- "Create note +" opens `Modal` (rendered with `createPortal`, closed by
  Escape, a backdrop click or Cancel) with `NoteForm`. Validation: the title
  is required, 3 to 50 characters; the content is at most 500 characters; the
  tag is one of Todo, Work, Personal, Meeting, Shopping.
- Creating and deleting are TanStack Query mutations. On success they
  invalidate the `notes` queries, so the list is fetched again; on failure a
  toast explains what went wrong.

The component styles come from the course's
[react-notehub-styles](https://github.com/goitacademy/react-notehub-styles)
repository (branch `hw-05`).
