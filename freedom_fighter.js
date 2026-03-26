// Store original order of images and their positions
const originalOrder = [];
let favoriteCount = 0;
let remainingCount = 6;

// Counter display element
const counterEl = document.createElement('p');
counterEl.id = 'counter';
counterEl.textContent = `Remaining images to select: ${remainingCount}`;

// Confirmation message element
const confirmationEl = document.createElement('p');
confirmationEl.id = 'confirmation';

window.addEventListener('DOMContentLoaded', function () {
  const picsDiv = document.getElementById('pics');
  const favoritesDiv = document.getElementById('favorites');
  const actionsList = document.getElementById('actions');

  // Insert counter and confirmation after the <p> click instruction
  const clickPara = document.querySelector('p');
  clickPara.insertAdjacentElement('afterend', counterEl);
  counterEl.insertAdjacentElement('afterend', confirmationEl);

  // Get all images in the pics div and store their original order
  const images = picsDiv.querySelectorAll('img.mandela');
  images.forEach(function (img, index) {
    // Store original index on the element
    img.dataset.index = index;
    img.dataset.favoriteNumber = '';
    originalOrder.push(img);

    // Style all images to be same size
    img.style.width = '100px';
    img.style.height = '100px';
    img.style.objectFit = 'cover';
    img.style.cursor = 'pointer';
    img.style.margin = '5px';
    img.style.border = '3px solid transparent';

    // Show number label above each image
    const label = document.createElement('span');
    label.textContent = index + 1;
    label.style.display = 'block';
    label.style.textAlign = 'center';
    label.style.fontWeight = 'bold';
    img.insertAdjacentElement('beforebegin', label);
    img.dataset.labelId = `label-${index}`;
    label.id = `label-${index}`;

    // Add click event to each image
    img.addEventListener('click', function () {
      handleImageClick(img, picsDiv, favoritesDiv, actionsList);
    });
  });

  // Style the favorites fieldset
  favoritesDiv.style.marginTop = '15px';
  favoritesDiv.style.minHeight = '120px';
  favoritesDiv.style.display = 'flex';
  favoritesDiv.style.flexWrap = 'wrap';
  favoritesDiv.style.alignItems = 'center';
});

function handleImageClick(img, picsDiv, favoritesDiv, actionsList) {
  // Prevent action if already in favorites
  if (img.dataset.inFavorites === 'true') {
    return;
  }

  // Move to favorites
  favoriteCount++;
  remainingCount--;
  img.dataset.inFavorites = 'true';
  img.dataset.favoriteNumber = favoriteCount;

  // Highlight with green border
  img.style.border = '3px solid green';

  // Hide the original number label in pics
  const label = document.getElementById(img.dataset.labelId);
  if (label) label.style.display = 'none';

  // Create a wrapper for the image in favorites (with number label + revert on click)
  const wrapper = document.createElement('div');
  wrapper.style.display = 'inline-block';
  wrapper.style.textAlign = 'center';
  wrapper.style.margin = '5px';
  wrapper.id = `wrapper-${img.dataset.index}`;

  const favLabel = document.createElement('span');
  favLabel.textContent = favoriteCount;
  favLabel.style.display = 'block';
  favLabel.style.fontWeight = 'bold';

  wrapper.appendChild(favLabel);
  wrapper.appendChild(img);
  favoritesDiv.appendChild(wrapper);

  // Add click listener on favorites image to revert
  img.addEventListener('click', function revertHandler() {
    handleRevert(img, picsDiv, favoritesDiv, actionsList, wrapper, label, revertHandler);
  });

  // Update actions list
  addActionItem(actionsList, `Moved ${img.src} to favorites`);

  // Confirmation message
  confirmationEl.textContent = `Image ${parseInt(img.dataset.index) + 1} selected as favorite number ${favoriteCount}.`;
  confirmationEl.style.color = 'green';
  confirmationEl.style.fontWeight = 'bold';

  // Update counter
  remainingCount = originalOrder.filter(i => i.dataset.inFavorites !== 'true').length;
  updateCounter();

  // Check if all selected
  if (remainingCount === 0) {
    confirmationEl.textContent = 'All images have been selected!';
  }
}

function handleRevert(img, picsDiv, favoritesDiv, actionsList, wrapper, label, revertHandler) {

  if (img.dataset.inFavorites !== 'true') return;
  img.dataset.inFavorites = 'false';
  img.dataset.favoriteNumber = '';
  img.style.border = '3px solid transparent';
  favoritesDiv.removeChild(wrapper);
  const originalIndex = parseInt(img.dataset.index);
  const children = Array.from(picsDiv.querySelectorAll('img.mandela'));
  let inserted = false;
  for (let i = 0; i < children.length; i++) {
    if (parseInt(children[i].dataset.index) > originalIndex) {
      picsDiv.insertBefore(img, children[i]);
      if (label) {
        picsDiv.insertBefore(label, img);
        label.style.display = 'block';
      }
      inserted = true;
      break;
    }
  }
  if (!inserted) {
    if (label) {
      picsDiv.appendChild(label);
      label.style.display = 'block';
    }
    picsDiv.appendChild(img);
  }
  img.removeEventListener('click', revertHandler);
  addActionItem(actionsList, `Reverted ${img.src} back to the main list`);
  remainingCount = originalOrder.filter(i => i.dataset.inFavorites !== 'true').length;
  updateCounter();

  confirmationEl.textContent = `Image ${parseInt(img.dataset.index) + 1} has been reverted.`;
  confirmationEl.style.color = 'orange';
}
function addActionItem(actionsList, message) {
  const li = document.createElement('li');
  li.textContent = message;
  actionsList.appendChild(li);
}
function updateCounter() {
  counterEl.textContent = `Remaining images to select: ${remainingCount}`;
}