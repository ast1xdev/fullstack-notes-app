const form = document.getElementById('form');
const list = document.getElementById('list');

async function api(url, options) {
  const res = await fetch(url, { headers: { 'Content-Type': 'application/json' }, ...options });
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || res.statusText);
  return res.status === 204 ? null : res.json();
}

function render(notes) {
  list.replaceChildren();

  if (notes.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'empty';
    empty.textContent = 'No notes yet.';
    list.append(empty);
    return;
  }

  for (const note of notes) {
    const el = document.createElement('article');
    el.className = 'note';

    const title = document.createElement('h3');
    title.textContent = note.title;

    const content = document.createElement('p');
    content.textContent = note.content;

    const date = document.createElement('small');
    date.textContent = note.created_at;

    const del = document.createElement('button');
    del.textContent = 'Delete';
    del.addEventListener('click', async () => {
      await api(`/api/notes/${note.id}`, { method: 'DELETE' });
      load();
    });

    el.append(title, content, date, del);
    list.append(el);
  }
}

async function load() {
  render(await api('/api/notes'));
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const title = document.getElementById('title').value;
  const content = document.getElementById('content').value;
  await api('/api/notes', { method: 'POST', body: JSON.stringify({ title, content }) });
  form.reset();
  load();
});

load();
