const fieldType = document.getElementById('field-type');
const fieldLabel = document.getElementById('field-label');
const addButton = document.getElementById('add-field-btn');
const formPreview = document.querySelector('.form-preview');
const optionbtn = document.querySelector(".option-btn")
addButton.addEventListener("click", ()=> {
    const selectedType = fieldType.value;
    const labelText = fieldLabel.value;

    if (labelText.trim() === '') {
        alert('Please enter a field label');
        return;
    }

    // div container for field in preview
    const fieldWrapper = document.createElement("div");
    fieldWrapper.classList.add("field");

    // label for field
    const label = document.createElement("label");
    label.textContent = labelText;

    // input for field
    const input = document.createElement("input");
    input.type = selectedType;

    // Append label and input to the wrapper
    fieldWrapper.appendChild(label);
    fieldWrapper.appendChild(input);

    // add wrapper to form preview
    formPreview.appendChild(fieldWrapper);

    // Clear input field
    fieldLabel.value = '';
})