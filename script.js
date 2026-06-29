const form = document.getElementById('mad-libs-form');
const formSection = document.getElementById('form-section');
const storySection = document.getElementById('story-section');
const storyOutput = document.getElementById('story-output');
const resetBtn = document.getElementById('reset-btn');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Gather inputs
    const adj1 = document.getElementById('adjective1').value.trim();
    const noun1 = document.getElementById('noun1').value.trim();
    const verb1 = document.getElementById('verb1').value.trim();
    const adv = document.getElementById('adverb').value.trim();
    const adj2 = document.getElementById('adjective2').value.trim();
    const noun2 = document.getElementById('noun2').value.trim();

    // Generate Story
    const storyHTML = `
        One day, a <span class="filled-word">${adj1}</span> 
        <span class="filled-word">${noun1}</span> 
        <span class="filled-word">${verb1}</span> 
        <span class="filled-word">${adv}</span> through the city streets. 
        It was looking for a <span class="filled-word">${adj2}</span> 
        <span class="filled-word">${noun2}</span> to save the world!
    `;

    storyOutput.innerHTML = storyHTML;

    // Toggle Sections
    formSection.classList.add('hidden');
    storySection.classList.remove('hidden');
});

resetBtn.addEventListener('click', () => {
    form.reset();
    storySection.classList.add('hidden');
    formSection.classList.remove('hidden');
});
