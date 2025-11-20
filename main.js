const images = document.querySelectorAll('.hero_figure');

function triggerAnimation(entries) {
    entries.forEach(entry => {
        const imgs = entry.target.querySelectorAll('img'); // NodeList const image
        //console.log(image);
        //true false
        imgs.forEach(image => {
            image.classList.toggle('unset', entry.isIntersecting); // toggle por elemento
        });
    });
};

const options = {
    root: null,
    rootMargin: '0px',
    threshold: 1
};

const observer = new IntersectionObserver(triggerAnimation, options);

images.forEach(image => {
    observer.observe(image);
});
