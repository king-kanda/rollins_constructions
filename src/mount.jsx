import { createRoot, hydrateRoot } from 'react-dom/client'

// The built site already has the page in its HTML. The dev server starts empty.
export function mount(page) {
  const root = document.getElementById('root')
  if (root.firstElementChild) hydrateRoot(root, page)
  else createRoot(root).render(page)
}
