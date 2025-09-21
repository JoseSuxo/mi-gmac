import zipfile
import os

# Crear estructura
os.makedirs("gaceta-municipal/docs", exist_ok=True)

# Archivos de texto
files = {
    "index.html": """<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Gaceta Municipal</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Gaceta Municipal</h1>
  <div class="search-container">
    <input type="text" id="searchInput" placeholder="Buscar por título o tipo...">
  </div>
  <table id="gacetaTable">
    <thead>
      <tr>
        <th>Código</th>
        <th>Tipo</th>
        <th>Título</th>
        <th>Fecha</th>
        <th>Tamaño</th>
        <th>Descarga</th>
      </tr>
    </thead>
    <tbody></tbody>
  </table>
  <script src="script.js"></script>
</body>
</html>""",

    "style.css": """body {
  font-family: Arial, sans-serif;
  background: #f7f7f7;
  margin: 0;
  padding: 20px;
}
h1 { text-align: center; margin-bottom: 20px; }
.search-container { text-align: center; margin-bottom: 15px; }
input[type="text"] { padding: 8px; width: 300px; font-size: 16px; }
table { width: 100%; border-collapse: collapse; background: white; box-shadow: 0 2px 5px rgba(0,0,0,0.1); }
th, td { padding: 12px 15px; border-bottom: 1px solid #ddd; text-align: left; }
th { background-color: #004a99; color: white; }
tr:hover { background-color: #f1f1f1; }
.download-btn { background-color: #007BFF; color: white; padding: 6px 12px; border-radius: 4px; text-decoration: none; }
@media (max-width: 600px) {
  table, thead, tbody, th, td, tr { display: block; }
  td { padding-left: 50%; position: relative; }
  td::before { content: attr(data-label); position: absolute; left: 10px; font-weight: bold; }
}""",

    "script.js": """let gacetaData = [];
fetch("gaceta.json")
  .then(res => res.json())
  .then(data => {
    gacetaData = data;
    renderTable(gacetaData);
  })
  .catch(err => console.error("Error JSON:", err));

function renderTable(data) {
  const tbody = document.querySelector("#gacetaTable tbody");
  tbody.innerHTML = "";
  data.forEach(item => {
    tbody.innerHTML += `
      <tr>
        <td data-label="Código">${item.codigo}</td>
        <td data-label="Tipo">${item.tipo}</td>
        <td data-label="Título">${item.titulo}</td>
        <td data-label="Fecha">${new Date(item.fecha).toLocaleDateString("es-BO")}</td>
        <td data-label="Tamaño">${item.tamano}</td>
        <td data-label="Descarga"><a class="download-btn" href="${item.archivo}" target="_blank">Descargar PDF</a></td>
      </tr>
    `;
  });
}

document.getElementById("searchInput").addEventListener("input", (e) => {
  const filtro = e.target.value.toLowerCase();
  const filtrados = gacetaData.filter(item =>
    item.codigo.toLowerCase().includes(filtro) ||
    item.tipo.toLowerCase().includes(filtro) ||
    item.titulo.toLowerCase().includes(filtro)
  );
  renderTable(filtrados);
});""",

    "gaceta.json": """[
  {
    "codigo": "GM-2025-001",
    "tipo": "Ley Municipal",
    "titulo": "Ajuste presupuestario 2025",
    "fecha": "2025-07-01",
    "tamano": "2 MB",
    "archivo": "docs/gm-2025-001.pdf"
  },
  {
    "codigo": "GM-2025-002",
    "tipo": "Ordenanza",
    "titulo": "Regulación de tránsito urbano",
    "fecha": "2025-06-25",
    "tamano": "1.5 MB",
    "archivo": "docs/gm-2025-002.pdf"
  },
  {
    "codigo": "GM-2025-003",
    "tipo": "Decreto Edil",
    "titulo": "Nombramiento Comisión de Cultura",
    "fecha": "2025-06-20",
    "tamano": "1 MB",
    "archivo": "docs/gm-2025-003.pdf"
  }
]"""
}

# Guardar archivos
for filename, content in files.items():
    with open(f"gaceta-municipal/{filename}", "w", encoding="utf-8") as f:
        f.write(content)

# Archivos PDF vacíos
for i in range(1, 4):
    with open(f"gaceta-municipal/docs/gm-2025-00{i}.pdf", "wb") as f:
        f.write(b"%PDF-1.4\n%Simulado\n")

# Crear ZIP
with zipfile.ZipFile("gaceta-municipal.zip", "w", zipfile.ZIP_DEFLATED) as zipf:
    for foldername, subfolders, filenames in os.walk("gaceta-municipal"):
        for filename in filenames:
            filepath = os.path.join(foldername, filename)
            zipf.write(filepath, os.path.relpath(filepath, "gaceta-municipal"))

print("ZIP creado: gaceta-municipal.zip")
