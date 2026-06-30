const BASE_URL = "https://6a23de52420469ff067a9a68.mockapi.io/api/movies"

const moviesContainer = document.getElementById('movies');
const addBtn = document.getElementById('addBtn');
const titleInput = document.getElementById('title');
const ratingInput = document.getElementById('rating');

const loadingEl = document.getElementById('loading');
const errorEl = document.getElementById('error');

function setLoading(state) {
  loadingEl.innerText = state ? 'Загрузка...' : '';
}

function setError(message = '') {
  errorEl.innerText = message;
}

async function addMovie() {
  const title = titleInput.value.trim();
  const rating = Number(ratingInput.value);

  if (!title || !rating) return;

  const newData = JSON.stringify({
    title,
    rating,
    watched:false
  });

  try {
    const response = await fetch(BASE_URL, {
      headers: { 'Content-Type': 'application/json' },
      method: 'POST',
      body: newData,
    });

    if (!response.ok) {
      throw new Error(`Ошибка ${response.status}`);
    }
    titleInput.value = "";
    ratingInput.value = "";
    getMovies()
  } catch (error) {
    setError(error.message);
  }
}

async function getMovies() {
  
  setError('');
  try {
    const response = await fetch(BASE_URL);

    if (!response.ok) {
      throw new Error(`Ошибка ${response.status}`);
    }

    const movies = await response.json();
    renderMovies(movies);
  } catch (error) {
    setError(error.message);
  }finally{
    setLoading(false)
  }
}

addBtn.addEventListener("click",addMovie)



function renderMovies(movies) {
  moviesContainer.innerHTML = '';

  movies.forEach((movie) => {
    const card = document.createElement('div');
    card.className = 'card';

    card.innerHTML = `<h3>${movie.title}</h3>
    <div class="rating">
      Рейтинг:
      <input type="number" value="${movie.rating}" min="1" max="10" />
    </div>
    <div class="watched">
      <input type="checkbox" ${movie.watched ? 'checked' : ''} />
      <label>Просмотрен</label>
    </div>
    <button class="delete">Удалить</button>`;

    moviesContainer.appendChild(card);
  });
}

getMovies();