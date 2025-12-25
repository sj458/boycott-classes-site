const classes = [
  {
    title: "Intro to Boycotts",
    date: "March 10, 2025",
    description: "History, theory, and modern examples of boycotts."
  },
  {
    title: "Strategic Consumer Power",
    date: "March 24, 2025",
    description: "How coordinated consumer action creates pressure."
  },
  {
    title: "Sustaining Long-Term Campaigns",
    date: "April 7, 2025",
    description: "Avoiding burnout and building momentum."
  }
];

const classList = document.getElementById("class-list");

classes.forEach(cls => {
  const div = document.createElement("div");
  div.className = "class-card";
  div.innerHTML = `
    <h3>${cls.title}</h3>
    <p><strong>Date:</strong> ${cls.date}</p>
    <p>${cls.description}</p>
  `;
  classList.appendChild(div);
});
