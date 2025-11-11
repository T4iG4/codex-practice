// #page-topをクリックした際の設定
$('#page-top').click(function () {
    $('body,html').animate({
        scrollTop: 0//ページトップまでスクロール
    }, 500);//ページトップスクロールの速さ。数字が大きいほど遅くなる
    return false;//リンク自体の無効化
});
$("#nav-open").click(function () {
    $(this).toggleClass('active');
});

// $(".open-button").click(function () {
//     $(this).toggleClass('active');
// });