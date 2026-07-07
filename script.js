document.addEventListener('DOMContentLoaded', () => {
    const boardContainer = document.querySelector('.board-container');
    const modal = document.getElementById('card-modal');
    const submitCardBtn = document.getElementById('modal-submit-btn');
    const cancelModalBtn = document.getElementById('modal-cancel-btn');
    
    let activeCardsContainer = null; // Track karega kis list me card add ho raha hai

    // Default lists and components creation
    function createList(titleText) {
        const listDiv = document.createElement('div');
        listDiv.classList.add('list');

        const header = document.createElement('div');
        header.classList.add('list-header');
        header.innerText = titleText;
        listDiv.appendChild(header);

        const cardsContainer = document.createElement('div');
        cardsContainer.classList.add('cards-container');
        listDiv.appendChild(cardsContainer);

        const addCardBtn = document.createElement('button');
        addCardBtn.classList.add('add-card-btn');
        addCardBtn.innerText = '+ Add another card';
        listDiv.appendChild(addCardBtn);

        // Open Modal Event
        addCardBtn.addEventListener('click', () => {
            activeCardsContainer = cardsContainer;
            modal.classList.remove('hidden');
        });

        setupListDragEvents(cardsContainer);
        return listDiv;
    }

    function createCard(text, tagColor, dateString) {
        const cardDiv = document.createElement('div');
        cardDiv.classList.add('card');
        cardDiv.draggable = true;

        // Dynamic Tag Color Mapping Text
        let tagName = 'Tag';
        if (tagColor === '#e67e22') tagName = 'Marketing';
        if (tagColor === '#2980b9') tagName = 'Design';
        if (tagColor === '#27ae60') tagName = 'Legal';
        if (tagColor === '#8e44ad') tagName = 'Production';
        if (tagColor === '#0984e3') tagName = 'New';

        // Format Date nicely (e.g., "Sep 20")
        let formattedDate = dateString;
        if(dateString) {
            const dateObj = new Date(dateString);
            if(!isNaN(dateObj)) {
                formattedDate = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
            }
        } else {
            formattedDate = 'No date';
        }

        cardDiv.innerHTML = `
            <span class="card-tag" style="background-color: ${tagColor}">${tagName}</span>
            <div class="card-title">${text}</div>
            <div class="card-date">🗓️ ${formattedDate}</div>
        `;

        // Drag events
        cardDiv.addEventListener('dragstart', () => cardDiv.classList.add('dragging'));
        cardDiv.addEventListener('dragend', () => cardDiv.classList.remove('dragging'));

        return cardDiv;
    }

    // Modal Close handlers
    cancelModalBtn.addEventListener('click', () => modal.classList.add('hidden'));
    
    submitCardBtn.addEventListener('click', () => {
        const textInput = document.getElementById('modal-card-text');
        const tagInput = document.getElementById('modal-card-tag');
        const dateInput = document.getElementById('modal-card-date');

        if (textInput.value.trim() && activeCardsContainer) {
            const newCard = createCard(textInput.value, tagInput.value, dateInput.value);
            activeCardsContainer.appendChild(newCard);
            
            // Clear inputs and hide
            textInput.value = '';
            modal.classList.add('hidden');
        }
    });

    // Drag and Drop implementation
    function setupListDragEvents(container) {
        container.addEventListener('dragover', (e) => {
            e.preventDefault();
            const draggingCard = document.querySelector('.dragging');
            const afterElement = getDragAfterElement(container, e.clientY);
            if (afterElement == null) {
                container.appendChild(draggingCard);
            } else {
                container.insertBefore(draggingCard, afterElement);
            }
        });
    }

    function getDragAfterElement(container, y) {
        const draggableElements = [...container.querySelectorAll('.card:not(.dragging)')];
        return draggableElements.reduce((closest, child) => {
            const box = child.getBoundingClientRect();
            const offset = y - box.top - box.height / 2;
            if (offset < 0 && offset > closest.offset) {
                return { offset: offset, element: child };
            } else {
                return closest;
            }
        }, { offset: Number.NEGATIVE_INFINITY }).element;
    }

    // Initialize layout default list view
    const upcomingList = createList('Upcoming');
    const inProgressList = createList('In Progress');
    const doneList = createList('Done');

    boardContainer.appendChild(upcomingList);
    boardContainer.appendChild(inProgressList);
    boardContainer.appendChild(doneList);

    // Initial dummy cards injection matching your photo
    upcomingList.querySelector('.cards-container').appendChild(createCard('Plan marketing campaign', '#e67e22', '2026-09-20'));
    upcomingList.querySelector('.cards-container').appendChild(createCard('Approve legal agreement', '#27ae60', '2026-09-25'));
    upcomingList.querySelector('.cards-container').appendChild(createCard('nasir', '#0984e3', new Date().toISOString().split('T')[0]));

    inProgressList.querySelector('.cards-container').appendChild(createCard('Collect design assets', '#2980b9', '2026-03-23'));
    inProgressList.querySelector('.cards-container').appendChild(createCard('Create T-Shirt Options', '#8e44ad', '2026-08-26'));

    doneList.querySelector('.cards-container').appendChild(createCard('Review legal agreement', '#27ae60', '2026-06-30'));
    doneList.querySelector('.cards-container').appendChild(createCard('Customer Survey', '#e67e22', '2026-06-03'));
});