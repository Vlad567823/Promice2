const delayedPromise = (value, delay) => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(value);
    }, delay);
  });
};

const allBtn = document.getElementById('allBtn');
const allResult = document.getElementById('allResult');

allBtn.addEventListener('click', () => {
  allResult.textContent = 'Виконання промісів...';

  const promises = [
    delayedPromise('Проміс 1', 1000),
    delayedPromise('Проміс 2', 2000),
    delayedPromise('Проміс 3', 1500),
    delayedPromise('Проміс 4', 500),
    delayedPromise('Проміс 5', 2500),
  ];

  Promise.all(promises)
    .then(results => {
      allResult.textContent =
        'Результати Promise.all:\n' + results.join('\n');
      console.log('Promise.all results:', results);
    });
});

/* =========================
   Завдання 2 — Promise.race
========================= */

const randomDelay = value => {
  const delay = Math.floor(Math.random() * (5000 - 1000 + 1) + 1000);

  return new Promise(resolve => {
    setTimeout(() => {
      resolve(`${value} (затримка ${delay}ms)`);
    }, delay);
  });
};

const raceBtn = document.getElementById('raceBtn');
const raceResult = document.getElementById('raceResult');

raceBtn.addEventListener('click', () => {
  raceResult.textContent = 'Очікуємо найшвидший проміс...';

  const promises = [
    randomDelay('Проміс A'),
    randomDelay('Проміс B'),
    randomDelay('Проміс C'),
    randomDelay('Проміс D'),
    randomDelay('Проміс E'),
  ];

  Promise.race(promises)
    .then(result => {
      raceResult.textContent =
        'Найшвидший результат:\n' + result;
      console.log('Promise.race winner:', result);
    });
});