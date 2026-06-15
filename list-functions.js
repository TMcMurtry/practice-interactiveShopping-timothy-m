const itemList = document.getElementById("item-list");
const addbutton = document.getElementById("add-button")
const textBox = document.getElementById("text-box")

addbutton.addEventListener('click', () => {
    const addedText = textBox.value;
    const li = document.createElement('li');
    const span = document.createElement('span');
    span.textContent = addedText;
    const removeButton = document.createElement('button');
    removeButton.textContent = 'Remove';
    removeButton.addEventListener('click', () => {
        itemList.removeChild(li)        
    })
    const editButton = document.createElement('button');
    editButton.textContent = "Edit";
    editButton.addEventListener('click', () => {
        if(editButton.textContent === "Edit"){
            const editText = document.createElement('input');
            editText.type = 'text';
            editText.value = span.textContent;
            li.replaceChild(editText, span);
            editButton.textContent = 'Save'
        } else {
            const newText = li.querySelector('input');
            span.textContent = newText.value;
            li.replaceChild(span, newText);
            editButton.textContent = 'Edit';
        }
    })

    li.appendChild(removeButton);
    li.appendChild(editButton);
    li.appendChild(span);
    itemList.appendChild(li);
    textBox.value = '';
});

