$(document).ready(function () {
    jQuery(".nav-link").click(function (event) {
        var content_title = document.getElementById("content-title");
        event.preventDefault();
        var title = jQuery(this).text();
        $("#content-title").html(title);
    });

    // smooth scroll to sections
    var $root = $(".tab-content");

    $('a.adopt-status[href^="#"]').click(function () {
        $root.animate({
            scrollTop: $($.attr(this, "href")).offset().top - 425
        }, "slow");
        return false;
    });
});