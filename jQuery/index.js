$("h1").addClass("header family");
$("h1").text("Bye");
$("button").text("Don't click me").html("<em>Hey</>");
console.log($("img").attr("src"));
$("a").attr("href", "http://www.yahoo.com");

$("h1").click(function(){
    $("h1").text("clicked");
});

$("button").on("click", function(){
    $("button").addClass("btnClicked");
});

var keyPressed = [];
$("input").keypress(function(e){
    keyPressed.push(e.key);
    console.log(e.key);
    console.log(keyPressed);
});

$(document).keydown(function(e){
    $("h1").text(e.key);
});

