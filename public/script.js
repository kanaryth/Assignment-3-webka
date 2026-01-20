const apiUrl = 'http://localhost:3000/api/blogs';

async function loadBlogs() {
  const res = await fetch(apiUrl);
  const blogs = await res.json();
  const list = document.getElementById('blogs');
  list.innerHTML = '';

  blogs.forEach(blog => {
    const li = document.createElement('li');
    li.style.cursor = 'pointer';

    li.innerHTML = `
      <strong>${blog.title}</strong> — ${blog.author}
      <p style="display:none; margin-top:5px;">${blog.body}</p>
    `;

    li.addEventListener('click', () => {
      const p = li.querySelector('p');
      p.style.display = p.style.display === 'none' ? 'block' : 'none';
    });

    list.appendChild(li);
  });
}

document.getElementById('blogForm').addEventListener('submit', async e => {
  e.preventDefault();

  const title = document.getElementById('title').value;
  const body = document.getElementById('body').value;
  const author = document.getElementById('author').value;

  await fetch(apiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, body, author })
  });

  e.target.reset(); // очистка формы
  loadBlogs();
});

loadBlogs();