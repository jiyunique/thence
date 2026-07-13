$(function () {

    // 네비게이션
    $('.menu-btn').on('click', function (e) {
        e.preventDefault();
        $('.nav').addClass('active');
    });

    $('.nav-close').on('click', function (e) {
        e.preventDefault();
        $('.nav').removeClass('active');
    });

    $(document).on('click', function (e) {
        if (
            !$(e.target).closest('.nav').length &&
            !$(e.target).closest('.menu-btn').length
        ) {
            $('.nav').removeClass('active');
        }
    });

    $('.nav-title').on('click', function (e) {
        const $this = $(this);

        if ($this.next('ul').length === 0) return;

        e.preventDefault();

        $this.toggleClass('active');
        $this.next('ul').slideToggle(200);

        $this.parent().siblings().find('ul').slideUp(200);
        $this.parent().siblings().find('.nav-title').removeClass('active');
    });

    // 배너
    const visualswiper = new Swiper('#visual .swiper', {

        loop: true,

        pagination: {
            el: '#visual .swiper-pagination',
            clickable: true,
        },

        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
        },
    });


    // item
    const track = document.querySelector('.item-track');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');

    let isAnimating = false;
    const DURATION = 600;

    function getItems() {
        return track.querySelectorAll('.items');
    }

    function restoreCenterImage(center) {
        const bigImgs = center.querySelectorAll('.item-img li');
        const idx = Number(center.dataset.activeIndex || 0);

        bigImgs.forEach(img => img.classList.remove('active'));
        if (bigImgs[idx]) bigImgs[idx].classList.add('active');
    }

    function updateCenter() {
        const items = getItems();

        items.forEach(item => {
            item.classList.remove(
                'pos-left',
                'pos-center',
                'pos-right',
                'is-center',
                'from-left',
                'from-right'
            );
        });

        if (!items[1]) return;

        if (items[0]) items[0].classList.add('pos-left');

        if (items[1]) {
            items[1].classList.add('pos-center', 'is-center');
            restoreCenterImage(items[1]);
        }

        if (items[2]) items[2].classList.add('pos-right');
    }

    nextBtn.addEventListener('click', () => {
        if (isAnimating) return;
        isAnimating = true;

        const items = getItems();
        const first = items[0];

        track.removeChild(first);

        first.classList.remove('pos-left', 'pos-center', 'pos-right', 'is-center');
        first.classList.add('from-right');

        track.appendChild(first);

        requestAnimationFrame(updateCenter);

        setTimeout(() => {
            isAnimating = false;
        }, DURATION);
    });

    prevBtn.addEventListener('click', () => {
        if (isAnimating) return;
        isAnimating = true;

        const items = getItems();
        const last = items[items.length - 1];

        track.removeChild(last);

        last.classList.remove('pos-left', 'pos-center', 'pos-right', 'is-center');
        last.classList.add('from-left');

        track.insertBefore(last, track.firstChild);

        requestAnimationFrame(updateCenter);

        setTimeout(() => {
            isAnimating = false;
        }, DURATION);
    });

    getItems().forEach(item => {
        const bigImgs = item.querySelectorAll('.item-img li');
        const thumbs = item.querySelectorAll('.item-thum li');

        item.dataset.activeIndex = 0;
        if (bigImgs[0]) bigImgs[0].classList.add('active');

        thumbs.forEach((thumb, idx) => {
            thumb.addEventListener('click', e => {
                e.preventDefault();

                if (isAnimating) return;
                if (!item.classList.contains('is-center')) return;

                item.dataset.activeIndex = idx;

                bigImgs.forEach(img => img.classList.remove('active'));
                if (bigImgs[idx]) bigImgs[idx].classList.add('active');
            });
        });
    });


    // 모바일 터치 스와이프
    let touchStartX = 0;
    const dragThreshold = 60;

    track.addEventListener('touchstart', e => {
        if (isAnimating) return;
        touchStartX = e.touches[0].clientX;
    });

    track.addEventListener('touchend', e => {
        if (isAnimating) return;

        const touchEndX = e.changedTouches[0].clientX;
        const diffX = touchEndX - touchStartX;

        if (diffX > dragThreshold) {
            prevBtn.click();  
        } else if (diffX < -dragThreshold) {
            nextBtn.click(); 
        }
    });

    updateCenter();


    // 태블릿에서만 마우스 드래그
    const tabletMQ = window.matchMedia('(max-width: 1024px)');

    let mouseDown = false;
    let startX = 0;
    let moved = false;
    let justSlid = false;

    const MOVE_DETECT = 8;
    const DRAG_TRIGGER = 60;

    track.addEventListener('click', e => {
        if (!justSlid) return;
        e.preventDefault();
        e.stopPropagation();
        justSlid = false;
    }, true);

    track.addEventListener('mousedown', e => {
        if (!tabletMQ.matches) return;
        if (isAnimating) return;

        mouseDown = true;
        moved = false;
        startX = e.clientX;
    });

    document.addEventListener('mousemove', e => {
        if (!mouseDown) return;

        if (Math.abs(e.clientX - startX) > MOVE_DETECT) {
            moved = true;
        }
    });

    document.addEventListener('mouseup', e => {
        if (!mouseDown) return;
        mouseDown = false;

        if (!moved) return;

        const diff = e.clientX - startX;

        if (Math.abs(diff) < DRAG_TRIGGER) return;

        justSlid = true;

        if (diff > 0) {
            prevBtn.click();
        } else {
            nextBtn.click();
        }
    });


    // best
    const bestSwiper = new Swiper('.best-over', {
        slidesPerView: 1,
        loop: true,
        speed: 800,
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },

        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true
        },

        navigation: {
            nextEl: '.best .next',
            prevEl: '.best .prev'
        }
    });


    // md pick
    document.querySelectorAll('.md-box').forEach(mdBox => {
        const btns = mdBox.querySelectorAll('.img-btn > div');
        const subs = mdBox.querySelectorAll('.md-sub .sub-box');

        btns.forEach((btn, idx) => {
            btn.addEventListener('click', () => {
                subs.forEach(sub => sub.classList.remove('active'));

                if (subs[idx]) {
                    subs[idx].classList.add('active');
                }
            });
        });
    });

    (function () {
        const mdWrap = document.querySelector('.mdwrap');
        if (!mdWrap) return;

        const tabletMQ = window.matchMedia('(max-width: 1024px)');

        let isDown = false;
        let startX = 0;
        let startScroll = 0;

        mdWrap.addEventListener('mousedown', e => {
            if (!tabletMQ.matches) return;

            isDown = true;
            startX = e.pageX;
            startScroll = mdWrap.scrollLeft;
            mdWrap.classList.add('dragging');
        });

        window.addEventListener('mousemove', e => {
            if (!isDown) return;

            const dx = e.pageX - startX;
            mdWrap.scrollLeft = startScroll - dx;
        });

        window.addEventListener('mouseup', () => {
            if (!isDown) return;
            isDown = false;
            mdWrap.classList.remove('dragging');
        });

        window.addEventListener('blur', () => {
            isDown = false;
            mdWrap.classList.remove('dragging');
        });
    })();



    // footer
    const marqueeTrack = document.querySelector('.f-track');

    if (marqueeTrack && !marqueeTrack.dataset.marqueeInit) {
        marqueeTrack.dataset.marqueeInit = 'true';

        marqueeTrack.innerHTML += marqueeTrack.innerHTML;

        const halfWidth = marqueeTrack.scrollWidth / 2;

        let pos = 0;
        const speed = 0.6; 

        function marqueeLoop() {
            pos -= speed;

            if (pos <= -halfWidth) {
                pos += halfWidth;
            }

            marqueeTrack.style.transform = `translate3d(${pos}px, 0, 0)`;

            requestAnimationFrame(marqueeLoop);
        }

        marqueeLoop();
    }

});