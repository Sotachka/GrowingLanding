export function initProfile() {
/* ==========================================
   ЛАБОРАТОРНАЯ РАБОТА №8 (Базовый объект)
   ========================================== */

const developer = {
  name: "Алижан",
  position: "C++ разработчик",
  age: 18,
  projectCount: 5,
  monthsLearning: 1,
  isAvailable: false,
  contacts: {
    email: "tualkhsot@gmail.com",
    phone: "+996776362008",
    city: "Bishkek",
  },
};

// Задания 2-5: Вывод в консоль
console.log(developer.name);
console.log(developer.position);
console.log(typeof developer.age);
console.log(typeof developer.projectCount);
console.log(typeof developer.isAvailable);
console.log(developer.contacts.email);
console.log(developer.contacts.phone);
console.log(developer.contacts.city);
console.log(developer["name"]);
console.log(developer["contacts"]["city"]);

let targetKey = "name";
console.log(developer[targetKey]);

// Задание 6-7: Мутация данных
console.log(developer.position);
developer.position = "JavaScript Developer";
developer.projectCount += 1;
developer["monthsLearning"] += 2;
console.log(
  `${developer.position}\n${developer.projectCount}\n${developer.monthsLearning}`,
);

developer.status = "Учусь и работаю";
developer.contacts["telegram"] = "@Sotachka36";
console.log(`${developer.status}\n${developer.contacts["telegram"]}`);

// Задание 8-10: Проверки ключей и удаление
console.log(targetKey in developer);
console.log("portfolioUrl" in developer);
console.log("contacts" in developer);
console.log("email" in developer.contacts);

developer.middleName = undefined;
developer.contacts.telegram = null;
console.log("middleName" in developer);
console.log("telegram" in developer.contacts);
console.log(developer.middleName === developer.contacts.telegram);

developer.tempNote = undefined;
console.log("tempNote" in developer);
delete developer.tempNote;
console.log("tempNote" in developer);

// Задания 11-15: Внедрение базовых данных в DOM
document.querySelector("#developer-name").textContent = developer.name;
document.querySelector("#developer-position").textContent = developer.position;
document.querySelector("#developer-email").textContent =
  `Почта: ${developer.contacts.email}`;
document.querySelector("#developer-city").textContent =
  `Город: ${developer.contacts.city}`;
document.querySelector("#stat-projects").textContent = developer.projectCount;
document.querySelector("#stat-experience").textContent =
  developer.monthsLearning;

const devAvailability = document.querySelector("#developer-availability");
if (developer.isAvailable) {
  devAvailability.textContent = `Готов к новым проектам!`;
} else {
  devAvailability.textContent = `Не готов к новым проектам.`;
}

/* ==========================================
   ЛАБОРАТОРНАЯ РАБОТА №9 (Массивы и генерация)
   ========================================== */

// Задания 1-5: Создание массива и индексы
developer.skills = ["HTML", "CSS", "JavaScript", "Git", "Figma"];
console.log(developer.skills);
console.log(developer.skills[0]);
console.log(developer.skills[2]);
console.log(developer.skills[developer.skills.length - 1]);

let temp = developer.skills[2];
developer.skills[2] = "TypeScript";
console.log(temp);
console.log(developer.skills[2]);

// Задание 5: Вывод длины массива
const countElement = document.querySelector("#skill-count");
countElement.textContent = developer.skills.length;

// Задание 6: push()
developer.skills.push("React");
console.log(developer.skills.length);

// Задание 7: pop()
let removedElements = developer.skills.pop();
console.log(`Удален ${removedElements}`);
countElement.textContent = developer.skills.length;

// Задание 8-9: Циклы (for, while, for...of)
for (let i = 0; i < developer.skills.length; i++) {
  console.log(`Индекс ${i}: ${developer.skills[i]}`);
}

let j = 0;
while (j < developer.skills.length) {
  console.log(developer.skills[j]);
  j++;
}

for (const skill of developer.skills) {
  console.log(skill);
}


document.querySelector('#skills-list').replaceChildren();
for (const skill of developer.skills) {
 const tag = document.createElement('span'); tag.textContent = skill;
 document.querySelector('#skills-list').appendChild(tag);
}
document.querySelector('#greet-button').addEventListener('click', () => {
 const name = document.querySelector('#visitor-name').value.trim();
 document.querySelector('#greeting-message').textContent = name ? `Привет, ${name}! 👋` : 'Введите имя, чтобы познакомиться.';
});

}
