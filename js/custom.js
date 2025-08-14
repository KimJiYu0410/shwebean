$(function () {
    // Swiper 초기화 - 부드럽고 자연스러운 페이드 전환
    const slide = new Swiper('.main_intro_slide', {
        effect: 'fade',
        fadeEffect: {
            crossFade: true,  // 이전 슬라이드와 자연스럽게 겹치며 페이드
        },
        autoplay: {
            delay: 6000,
            disableOnInteraction: false,
        },
        speed: 1000,
        loop: true,
        pagination: {
            el: '#main_intro .page',
            clickable: true,
        },
    });

    // fullpage.js 초기화
    $('#full_wrap').fullpage({
        fixedElements: '#header, .to_top',
        paddingTop: '96px',
        anchors: ['intro--', 'main_banner--', 'new_product--', 'main_product--', 'footer--'],

        afterLoad: function (_, destination) {
            // 사이드 링크, 페이지 네비 활성화
            $('.side_lnk li, .page_nav li').removeClass('on');
            $('.side_lnk li').eq(destination.index).addClass('on');
            $('.page_nav li').eq(destination.index).addClass('on');

            // 헤더 on 클래스 토글 (2~4번째 섹션)
            if ([1, 2, 3].includes(destination.index)) {
                $('#header').addClass('on');
            } else {
                $('#header').removeClass('on');
            }
        },
    });

    // 페이지 네비 버튼 클릭 시 fullpage 이동
    $('.page_nav button').on('click', function () {
        const idx = $(this).closest('li').index();
        $.fn.fullpage.moveTo(idx + 1);
    });

    // 모바일 메뉴 토글
    $('.mbtn').on('click', function () {
        $(this).toggleClass('is-active');
        $('.gnb').toggleClass('on');
        $('#header h1').toggleClass('on');
    });

    // IntersectionObserver: footer가 보이면 헤더 숨기기, 메인 배너 효과 토글
    const header = document.querySelector('#header');
    const main_banner = document.querySelector('#main_banner');
    const footer = document.querySelector('#footer');

    const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
            header.classList.add('hidden');
            main_banner.classList.add('banner-fade');
        } else {
            header.classList.remove('hidden');
            main_banner.classList.remove('banner-fade');
        }
    }, { threshold: 0.5 });

    observer.observe(footer);
});