const docs = [
  {
    id: "WI-001",
    title: "Work Instruction Sample",
    type: "WI",
    file: "docs/wi_sample.pdf"
  },
  {
    id: "IR-001",
    title: "Inspection Report Sample",
    type: "IR",
    file: "docs/ir_sample.pdf"
  },
  {
    id: "SOP-001",
    title: "SOP Template Sample",
    type: "SOP",
    file: "docs/sop_sample.pdf"
  }
];

const list = document.getElementById("list");
const pdf = document.getElementById("pdf");
const title = document.getElementById("title");

const search = document.getElementById("search");
const filter = document.getElementById("filter");

function render() {
  list.innerHTML = "";

  const text = search.value.toLowerCase();
  const type = filter.value;

  docs
    .filter(d =>
      (type === "all" || d.type === type) &&
      d.title.toLowerCase().includes(text)
    )
    .forEach(d => {
      const div = document.createElement("div");
      div.className = "doc";
      div.innerHTML = `<b>${d.id}</b><br>${d.title}`;

      div.onclick = () => {
        title.innerText = d.title;
        pdf.src = d.file;
      };

      list.appendChild(div);
    });
}

search.oninput = render;
filter.onchange = render;

render();