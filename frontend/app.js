const API_BASE_URL = "https://melofy-webapp.onrender.com";

document.getElementById("btnSearch").addEventListener("click", () => {
  const q = document.getElementById("search").value;
  load(q);
});

async function load(q = "") {
  const container = document.getElementById("songsList");
  container.innerHTML = "Loading...";

  try {
    const res = await fetch(`${API_BASE_URL}/api/songs?q=${encodeURIComponent(q)}`);
    
    if (!res.ok) throw new Error("Something went wrong: " + res.status);

    const songs = await res.json();

    container.innerHTML = "";

    if (!songs || songs.length === 0) {
      container.innerHTML = "<p>No songs found.</p>";
      return;
    }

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
  } catch (err) {
    console.error(err);
    container.innerHTML = "<p>Error loading songs. Please try again later.</p>";
  }
}

load();