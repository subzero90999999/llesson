
  const form = document.getElementById('userForm');
  const usersList = document.getElementById('usersList');

  form.addEventListener('submit', function(event) {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();

    const li = document.createElement('li');
    li.textContent = `Имя: ${name} | Email: ${email} | Телефон: ${phone}`;
    

    usersList.appendChild(li);

    form.reset();
  });
const formn = document.getElementById('artForm');
const output = document.getElementById('output');

form.addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('artName').value.trim();
  const year = document.getElementById('artYear').value.trim();
  const file = document.getElementById('artFile').files[0];

  if (!file) {
    alert("Пожалуйста, выберите файл картины!");
    return;
  }

  const reader = new FileReader();
  reader.onload = function(event) {
    output.innerHTML = `
      <h3>${name || "Без названия"} (${year || "Неизвестен"})</h3>
      <img src="${event.target.result}" alt="${name}" style="max-width:100%; border-radius:8px;">
    `;
  };

  reader.readAsDataURL(file);
});
