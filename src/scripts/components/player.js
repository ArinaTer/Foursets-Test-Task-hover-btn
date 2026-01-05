export function player() {
    const videoWrappers = document.querySelectorAll('.person-card__gallery-video-wrapper');

    videoWrappers.forEach(wrapper => {
        const video = wrapper.querySelector('.person-card__gallery-video');
        const btn = wrapper.querySelector('.video-play-btn-wrapper');

        btn.addEventListener('click', () => {
            if (video.paused) {
                video.play();

                btn.style.display = 'none';
                video.setAttribute('controls', '');
            }
        });
    });
}
