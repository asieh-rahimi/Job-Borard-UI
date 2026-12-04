//MENIU
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobileMenu');
hamburger.addEventListener('click', () => mobileMenu.classList.toggle('open'));




//RISET
const searchBox  = document.getElementById('searchBox');
const minSalary  = document.getElementById('minSalary');
const resetBtn   = document.querySelector('.btnfilter');
const cards      = document.querySelectorAll('.mainDiv');




function filterJobs() { 
    const q        = searchBox.value.toLowerCase().trim();
    const minSal   = Number(minSalary.value) || 0; 



    const types  = [...document.querySelectorAll('input[name="type"]:checked')]
                    .map(c => c.value.toLowerCase());
    const levels = [...document.querySelectorAll('input[name="level"]:checked')]
                    .map(c => c.value.toLowerCase());

    let visible = 0;

    //LOOP
     cards.forEach(card => {
        const title    = card.dataset.title.toLowerCase();
        const salary   = Number(card.dataset.salary);
        const type     = card.dataset.type.toLowerCase();
        const level    = card.dataset.level.toLowerCase();
        const location = card.dataset.location.toLowerCase();

        //CONDITION

        const matchSearch   = !q   || title.includes(q) || location.includes(q);
        const matchSalary   = salary >= minSal;
        const matchType     = types.length  === 0 || types.includes(type);
        const matchLevel    = levels.length === 0 || levels.includes(level);

        const show = matchSearch && matchSalary && matchType && matchLevel;


        card.classList.toggle('hidden', !show);
        if (show) visible++;
    });


    //MASAGE
      const noResult = document.getElementById('noResult');
    if (noResult) noResult.classList.toggle('hidden', visible > 0);
}


//EVENT
searchBox.addEventListener('input', filterJobs);
minSalary.addEventListener('input', filterJobs);

document.querySelectorAll('input[type="checkbox"]')
        .forEach(cb => cb.addEventListener('change', filterJobs));


    resetBtn.addEventListener('click', () => {
    searchBox.value = '';
    minSalary.value = '';
    document.querySelectorAll('input[type="checkbox"]')
            .forEach(cb => cb.checked = false);
    filterJobs();
});


//APPLY
document.querySelectorAll('.apply').forEach(btn => {
    btn.addEventListener('click', ()=> {
        alert(`we will contact you soon.`);
    });
});


//BTN ICONE
document.querySelectorAll('.saveBtn').forEach(btn => {
    btn.addEventListener('click', () => {
        btn.classList.toggle('saved');
        alert('Job saved!');
    });
});
