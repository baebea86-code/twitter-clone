const postInput = document.getElementById('postInput');
const postBtn = document.getElementById('postBtn');
const postsContainer = document.getElementById('postsContainer');
const themeToggle = document.getElementById('themeToggle');

function createPost(content) {
  const post = document.createElement('div');
  post.className = 'post';

  const now = new Date();
  const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  post.innerHTML = `
    <div class="post-header">
      <div class="profile small"></div>
      <div>
        <h4>You</h4>
        <span>@you · ${timeString}</span>
      </div>
    </div>
    <p>${content}</p>
  `;

  return post;
}

function addPost() {
  const content = postInput.value.trim();
  if (!content) return;

  const newPost = createPost(content);
  postsContainer.insertAdjacentElement('afterbegin', newPost);
  postInput.value = '';
  postInput.focus();
}

function toggleTheme() {
  const isLight = document.body.classList.toggle('light');
  themeToggle.innerHTML = isLight
    ? '<span class="material-symbols-outlined">dark_mode</span>'
    : '<span class="material-symbols-outlined">light_mode</span>';
}

postBtn.addEventListener('click', addPost);
postInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault();
    addPost();
  }
});

themeToggle.addEventListener('click', toggleTheme);

document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('light');
  themeToggle.innerHTML = '<span class="material-symbols-outlined">dark_mode</span>';
});