jQuery(document).ready(function ($) {

    if ($("#back-to-top").length) {
        var scrollTrigger = 100, // px
            backToTop = function () {
                var scrollTop = $(window).scrollTop();
                if (scrollTop > scrollTrigger) {
                    $("#back-to-top").addClass("show");
                } else {
                    $("#back-to-top").removeClass("show");
                }
            };
        backToTop();
        $(window).on("scroll", function () {
            backToTop();
        });
        $("#back-to-top").on("click", function (e) {
            e.preventDefault();
            $("html,body").animate({
                scrollTop: 0,
            },
                700
            );
        });
    }

    if ($("header").length) {
        var scrollTrigger = 100, // px
            activeTop = function () {
                var scrollTop = $(window).scrollTop();
                if (scrollTop > scrollTrigger) {
                    $("header").addClass("active");
                } else {
                    $("header").removeClass("active");
                }
            };
        activeTop();
        $(window).on("scroll", function () {
            activeTop();
        });
    }

    $(".simple-pure-sllider").slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        dots: false,
        autoplay: false,
        infinite: true,
        arrows: true,
        autoplaySpeed: 2000,
        fade: true,
    });

});