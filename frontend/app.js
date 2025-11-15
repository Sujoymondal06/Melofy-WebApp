document.getElementById("btnSearch").addEventListener("click", () => {
  const q = document.getElementById("search").value;
  load(q);
});

async function load(q = "") {
  const res = await fetch("http://localhost:5000/api/songs?q=" + encodeURIComponent(q));
  const songs = await res.json();

  const container = document.getElementById("songsList");
  container.innerHTML = "";

  songs.forEach(s => {
    const div = document.createElement("div");
    div.className = "song";

    div.innerHTML = `
      <b>${s.title}</b> - ${s.artist} (${s.duration})
      <br>
      <audio controls src="${s.url}"></audio>
    `;

    container.appendChild(div);
  });
}

load();
