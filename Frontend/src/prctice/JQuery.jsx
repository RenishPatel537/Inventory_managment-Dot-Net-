import React, { useEffect } from "react";
import $ from "jquery";

export default function JQuery() {
    useEffect(() => {
        // 1. Hide and Show
        $("#btnHide").click(() => $("#box").hide());
        $("#btnShow").click(() => $("#box").show());
        $("#btnToggle").click(() => $("#box").toggle());

        // 2. Change text & HTML
        $("#btnText").click(() => $("#msg").text("Text Changed with jQuery"));
        $("#btnHtml").click(() =>
            $("#msg").html("<b>Bold Text Added with jQuery</b>")
        );

        // 3. CSS Styling
        $("#btnStyle").click(() =>
            $("#box").css({ backgroundColor: "purple", color: "white" })
        );

        // 4. Add/Remove Class
        $("#btnAddClass").click(() => $("#box").addClass("bg-green-500"));
        $("#btnRemoveClass").click(() => $("#box").removeClass("bg-green-500"));
        $("#btnToggleClass").click(() => $("#box").toggleClass("bg-yellow-500"));

        // 5. Input Value
        $("#btnSetVal").click(() => $("#nameInput").val("Renish"));
        $("#btnGetVal").click(() =>
            alert("Input Value: " + $("#nameInput").val())
        );

        // 6. Append / Prepend
        $("#btnAppend").click(() => $("#list").append("<li class='text-purple-500'>New Item (end)</li>"));
        $("#btnPrepend").click(() => $("#list").prepend("<li class='text-blue-500'>New Item (start)</li>"));

        // 7. Fade / Slide
        $("#btnFade").click(() => $("#fadeBox").fadeToggle());
        $("#btnSlide").click(() => $("#slideBox").slideToggle());

        // 8. Animate
        let moved = false;
        $("#btnAnimate").click(() => {
            if (!moved) {
                $("#animBox").animate({ left: "+=100px", opacity: 0.5 }, 1000);
            } else {
                $("#animBox").animate({ left: "-=100px", opacity: 1 }, 1000);
            }
            moved = !moved;
        });

        // 9. Hover event
        $("#hoverBox").hover(
            function () {
                $(this).css("background", "lightgreen");
            },
            function () {
                $(this).css("background", "white");
            }
        );

        // 10. Keyup Event
        $("#nameInput").keyup(() => {
            $("#liveText").text($("#nameInput").val());
        });
    }, []);

    return (
        <div className="p-6 space-y-6 text-white bg-gray-900 min-h-screen">
            <h1 className="text-2xl font-bold text-center mb-6">jQuery Practice Page</h1>

            {/* Box for Hide/Show */}
            <div id="box" className="p-4 bg-blue-600 rounded">This is a Box</div>
            <div className="flex gap-2">
                <button id="btnHide" className="px-3 py-1 bg-red-500 rounded">Hide</button>
                <button id="btnShow" className="px-3 py-1 bg-green-500 rounded">Show</button>
                <button id="btnToggle" className="px-3 py-1 bg-yellow-500 rounded">Toggle</button>
            </div>

            {/* Text/HTML Change */}
            <p id="msg" className="p-2 bg-gray-700 rounded">Original Message</p>
            <div className="flex gap-2">
                <button id="btnText" className="px-3 py-1 bg-purple-500 rounded">Change Text</button>
                <button id="btnHtml" className="px-3 py-1 bg-pink-500 rounded">Change HTML</button>
            </div>

            {/* Styling */}
            <button id="btnStyle" className="px-3 py-1 bg-indigo-500 rounded">Change Style</button>

            {/* Class Handling */}
            <div className="flex gap-2">
                <button id="btnAddClass" className="px-3 py-1 bg-green-600 rounded">Add Class</button>
                <button id="btnRemoveClass" className="px-3 py-1 bg-red-600 rounded">Remove Class</button>
                <button id="btnToggleClass" className="px-3 py-1 bg-yellow-600 rounded">Toggle Class</button>
            </div>

            {/* Input Value */}
            <input id="nameInput" type="text" placeholder="Type your name" className="px-2 py-1 border-2 border-amber-300 text-white rounded" />
            <div className="flex gap-2">
                <button id="btnSetVal" className="px-3 py-1 bg-blue-600 rounded">Set Value</button>
                <button id="btnGetVal" className="px-3 py-1 bg-purple-600 rounded">Get Value</button>
            </div>
            <p id="liveText" className="text-lg">Typing Preview...</p>

            {/* Append / Prepend */}
            <ul id="list" className="list-disc pl-6">
                <li>Item 1</li>
                <li>Item 2</li>
            </ul>
            <div className="flex gap-2">
                <button id="btnAppend" className="px-3 py-1 bg-pink-500 rounded">Append</button>
                <button id="btnPrepend" className="px-3 py-1 bg-orange-500 rounded">Prepend</button>
            </div>

            {/* Fade / Slide */}
            <div id="fadeBox" className="p-4 bg-gray-500 rounded">Fade Box</div>
            <button id="btnFade" className="px-3 py-1 bg-purple-600 rounded">Fade Toggle</button>

            <div id="slideBox" className="p-4 bg-green-700 rounded">Slide Box</div>
            <button id="btnSlide" className="px-3 py-1 bg-yellow-600 rounded">Slide Toggle</button>

            {/* Animate */}
            <div id="animBox" className="p-4 bg-red-600 w-24 relative">Animate Me</div>
            <button id="btnAnimate" className="px-3 py-1 bg-blue-500 rounded">Animate</button>

            {/* Hover */}
            <div id="hoverBox" className="p-4 bg-white text-black rounded">Hover Over Me</div>
        </div>
    );
}
