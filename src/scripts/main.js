'use strict';

const firstPromise = new Promise((resolve, reject) => {
  document.addEventListener('click', (e) => {
    resolve();
  });

  setTimeout(() => {
    reject(new Error('error'));
  }, 3000);
});

firstPromise.then(() => {
  createNotification('success', 'First promise was resolved');
});

firstPromise.catch(() => {
  createNotification('error', 'First promise was rejected');
});

const secondPromise = new Promise((resolve) => {
  document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    resolve();
  });
});

secondPromise.then(() => {
  createNotification('success', 'Second promise was resolved');
});

const thirdPromise = new Promise((resolve, reject) => {
  const clickTheSides = [false, false];

  document.addEventListener('click', (e) => {
    clickTheSides[0] = true;

    if (clickTheSides[0] && clickTheSides[1]) {
      resolve();
    }
  });

  document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    clickTheSides[1] = true;

    if (clickTheSides[0] && clickTheSides[1]) {
      resolve();
    }
  });
});

thirdPromise.then(() => {
  createNotification('success', 'Third promise was resolved');
});

function createNotification(notification, text) {
  const div = document.createElement('div');

  div.dataset.qa = 'notification';

  div.classList.add(notification);

  div.textContent = text;

  document.body.append(div);
}
