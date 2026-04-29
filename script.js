const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content'); 

tabBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {

        const dataTab = e.target.dataset.tab;

        tabBtns.forEach((btnI) => {
            btnI.classList.remove('active');
        });

        btn.classList.add('active');

        tabContents.forEach((content) => {
            content.classList.remove('active');
        });

        document.getElementById(dataTab).classList.add('active');
    });
});
