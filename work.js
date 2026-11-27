// ================= ЗАДАЧА 1. Тема =================
var themeBtn = document.getElementById('themeBtn');
var page = document.getElementById('page');
var isDark = false;

themeBtn.addEventListener('click', function () {
  isDark = !isDark;
  if (isDark === true) {
    page.classList.add('dark');
    themeBtn.textContent = 'Светлая тема';
  } else {
    page.classList.remove('dark');
    themeBtn.textContent = 'Тёмная тема';
  }
});


// ================= ЗАДАЧА 3. Список дел =================
var todoInput = document.getElementById('todoInput');
var todoAddBtn = document.getElementById('todoAddBtn');
var todoList = document.getElementById('todoList');

todoAddBtn.addEventListener('click', function () {
  var text = todoInput.value.trim();
  if (text === '') {
    return;
  }

  var li = document.createElement('li');
  li.textContent = text + ' ';

  var delBtn = document.createElement('button');
  delBtn.textContent = 'Удалить';
  delBtn.addEventListener('click', function () {
    li.remove();
  });

  li.appendChild(delBtn);
  todoList.appendChild(li);

  todoInput.value = '';
});


// ================= ЗАДАЧА 4. Фильтр =================
var search = document.getElementById('search');
var allCards = document.querySelectorAll('.card');

search.addEventListener('input', function () {
  var query = search.value.toLowerCase();

  for (var i = 0; i < allCards.length; i++) {
    var card = allCards[i];
    var text = card.textContent.toLowerCase();

    if (text.indexOf(query) !== -1) {
      card.hidden = false;
    } else {
      card.hidden = true;
    }
  }
});


// ================= ЗАДАЧА 6. Форма =================
var myForm = document.getElementById('myForm');
var nameInput = document.getElementById('nameInput');
var emailInput = document.getElementById('emailInput');
var nameError = document.getElementById('nameError');
var emailError = document.getElementById('emailError');
var successMsg = document.getElementById('successMsg');

myForm.addEventListener('submit', function (e) {
  e.preventDefault();

  var ok = true;

  if (nameInput.value.trim() === '') {
    nameError.textContent = 'Введите имя';
    ok = false;
  } else {
    nameError.textContent = '';
  }

  var email = emailInput.value.trim();
  if (email.indexOf('@') === -1 || email.indexOf('.') === -1) {
    emailError.textContent = 'Email должен содержать @ и точку';
    ok = false;
  } else {
    emailError.textContent = '';
  }

  if (ok === true) {
    successMsg.hidden = false;
  } else {
    successMsg.hidden = true;
  }
});


// ================= ЗАДАЧА 8. Таймер =================
var startBtn = document.getElementById('startBtn');
var stopBtn = document.getElementById('stopBtn');
var timer = document.getElementById('timer');

var seconds = 10;
var timerId = null;

startBtn.addEventListener('click', function () {
  if (timerId !== null) {
    return;
  }

  if (seconds === 0) {
    seconds = 10;
    timer.textContent = seconds;
    timer.classList.remove('finished');
  }

  timerId = setInterval(function () {
    seconds = seconds - 1;
    timer.textContent = seconds;

    if (seconds === 0) {
      clearInterval(timerId);
      timerId = null;
      timer.textContent = 'Время вышло!';
      timer.classList.add('finished');
    }
  }, 1000);
});

stopBtn.addEventListener('click', function () {
  clearInterval(timerId);
  timerId = null;
});