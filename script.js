<!-- script.js -->
<script>
const models = [
  { name: "School Building", file: "models/school.glb" },
  { name: "Planet", file: "models/planet.glb" },
  { name: "Human Heart", file: "models/heart.glb" },
  { name: "Computer", file: "models/computer.glb" },
  { name: "Lab Equipment", file: "models/lab.glb" },
  { name: "Chair", file: "models/chair.glb" },
  { name: "Table", file: "models/table.glb" }
];

const gallery = document.getElementById("gallery");
const template = document.getElementById("card-template");

models.forEach(m => {
  const card = template.content.cloneNode(true);
  const mv = card.querySelector("model-viewer");
  const label = card.querySelector(".label");

  mv.src = m.file;
  label.textContent = m.name;
  gallery.appendChild(card);
});
</script>
