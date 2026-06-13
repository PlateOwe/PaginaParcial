(() => {
  const elTopics = document.getElementById('topics');
  const elContent = document.getElementById('topicArea');
  const elUserInfo = document.getElementById('userInfo');
  const elGrade = document.getElementById('globalGrade');
  const btnRefresh = document.getElementById('refreshGrade');

  let userId = localStorage.getItem('userId') || null;

  function setUser(u) {
    if (!u) return;
    userId = u.id;
    localStorage.setItem('userId', u.id);
    elUserInfo.textContent = `Usuario: ${u.id}`;
  }

  async function loadTopics() {
    const res = await fetch('/api/topics');
    const topics = await res.json();
    if (!topics || !topics.length) {
      elTopics.innerHTML = '<p>No hay temas disponibles.</p>';
      return;
    }
    elTopics.innerHTML = topics
      .map((t) => `<button class="topic-btn" data-id="${t.id}">${t.title}</button>`)
      .join('');
    document.querySelectorAll('.topic-btn').forEach((b) => {
      b.addEventListener('click', (ev) => showTopic(ev.target.dataset.id));
    });
  }

  async function showTopic(id) {
    const res = await fetch('/api/topics/' + id);
    if (!res.ok) return;
    const t = await res.json();
    elContent.innerHTML = `
      <h2>${t.title}</h2>
      <p>${t.content}</p>
      <div class="exercise">
        <label>Puntaje obtenido (0-${t.maxScore}): <input id="score" type="number" min="0" max="${t.maxScore}" value="${Math.floor(t.maxScore * 0.8)}"></label>
        <button id="submitScore">Enviar calificación</button>
      </div>
    `;
    document.getElementById('submitScore').addEventListener('click', async () => {
      const score = Number(document.getElementById('score').value);
      const body = { topicId: id, score };
      if (userId) body.userId = userId;
      const r = await fetch('/api/attempts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      const data = await r.json();
      if (data.user) setUser(data.user);
      elGrade.textContent = 'Nota global: ' + data.grade + '%';
    });
  }

  async function loadGlobal() {
    if (!userId) {
      const r = await fetch('/api/users/random');
      const u = await r.json();
      setUser(u);
    }
    const res = await fetch('/api/users/' + userId + '/grade-global');
    const json = await res.json();
    elGrade.textContent = 'Nota global: ' + json.grade + '%';
  }

  btnRefresh.addEventListener('click', loadGlobal);

  loadTopics().then(() => {
    if (userId) elUserInfo.textContent = 'Usuario: ' + userId;
    loadGlobal();
  });
})();
