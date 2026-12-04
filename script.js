let isEditing = false;
let currentTargetImgId = null;

// Alternar entre as páginas da apresentação
function switchPage(pageId, btnElement) {
  document.querySelectorAll('.page-slide').forEach(slide => {
    slide.classList.remove('active');
  });
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.remove('active');
  });

  document.getElementById('page-' + pageId).classList.add('active');
  btnElement.classList.add('active');
}

// Ativar / desativar edição de textos
function toggleEditMode() {
  isEditing = !isEditing;
  const btn = document.getElementById('toggleEditBtn');
  const editables = document.querySelectorAll('.editable');

  editables.forEach(el => {
    el.contentEditable = isEditing;
  });

  if (isEditing) {
    btn.classList.add('active');
    btn.textContent = '✅ Salvar Textos';
  } else {
    btn.classList.remove('active');
    btn.textContent = '✏️ Editar Textos';
  }
}

// Evita abrir link enquanto edita o nome do botão social
function preventNavWhenEditing(e) {
  if (isEditing) {
    e.preventDefault();
    return false;
  }
  return true;
}

// Trocar qualquer imagem ao clicar nela
function triggerImageChange(imgId) {
  currentTargetImgId = imgId;
  document.getElementById('imageUploader').click();
}

document.getElementById('imageUploader').addEventListener('change', function(event) {
  const file = event.target.files[0];
  if (file && currentTargetImgId) {
    const reader = new FileReader();
    reader.onload = function(e) {
      document.getElementById(currentTargetImgId).src = e.target.result;
    };
    reader.readAsDataURL(file);
  }
  this.value = '';
});
