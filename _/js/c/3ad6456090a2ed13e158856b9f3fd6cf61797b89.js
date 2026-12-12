
/* cached asset-dump46e0abbe7674f71505cc45371e9f9d757bda22f5: */
(function() {
    var __data_block_id = 192638;
    var __block_id = "ccdvE";

    let foundBlockNode = document.getElementsByClassName("f_" + __block_id).length > 0;
    if (!foundBlockNode) {
        const templates = document.querySelectorAll('template');
        for (let i = 0; i < templates.length; i++) {
            if (templates[i].content.querySelector('.f_' + __block_id)) {
                foundBlockNode = true;
                break;
            }
        }
    }

    if (foundBlockNode) {
    var ready = function(counter) {
                    
            if (!('__forgePageBlockData' in window) || !(__data_block_id in __forgePageBlockData)) {
                if (counter == 10) {
                    throw Error("Giving up waiting for block data");
                    return;
                }
                return setTimeout(function() { ready(counter+1); }, 250);
            }
        
        if (typeof __forgePageBlockData[__data_block_id] == 'number') {
            __forgePageBlockData[__data_block_id] = __forgePageBlockData[__forgePageBlockData[__data_block_id]] || {};
        }

                    var media = __forgePageBlockData[__data_block_id].media;
                    var video = __forgePageBlockData[__data_block_id].video;
                    var videoWidth = __forgePageBlockData[__data_block_id].videoWidth;
                    var videoHeight = __forgePageBlockData[__data_block_id].videoHeight;
                const mediaQuery = window.matchMedia('(min-width: 768px)');

var wrapper = document.querySelector('[m-media="' + __block_id + '"]');
var container = null;

if(wrapper && wrapper.parentElement){
    container = wrapper.parentElement;
}

var video = wrapper.getElementsByTagName('iframe')[0];

if(mediaQuery.matches){
    if(video && !video.hasAttribute('src')) {
        video.setAttribute('src', video.getAttribute('data-src'));
    }
}

function throttle(callback, limit) {
    var waiting = false;                      // Initially, we're not waiting
    return function () {                      // We return a throttled function
        if (!waiting) {                       // If we're not waiting
            callback.apply(this, arguments);  // Execute users function
            waiting = true;                   // Prevent future invocations
            setTimeout(function () {          // After a period of time
                waiting = false;              // And allow future invocations
            }, limit);
        }
    }
}

var resize = throttle(function() {
    var vidRatio = videoWidth/videoHeight;
    var vidRatioInverted = videoHeight/videoWidth;
    var containerW = container.clientWidth;
    var containerH = container.clientHeight;
    var containerRatio = containerW/containerH;
    // If container is wider ratio than video
    if (containerRatio > vidRatio) {
        // Then make full-width but maintain aspect ratio
        if(video){
            video.setAttribute('width', containerW);
            video.setAttribute('height', containerW * vidRatioInverted);
        }
        // If video is wider ratio than container
    } else{
        // Then make full height
        if(video){
            video.setAttribute('width', containerH * vidRatio);
            video.setAttribute('height', containerH);
        }
    }
    // Ensure parent is not default position value
    if('static' === container.classList.contains('position')){
        container.classList.add('relative');
    }
}, 250);

function onReload() {
    resize();
    var wrap = document.querySelector('[m-media="' + __block_id + '"]');
    var iframe = wrap.getElementsByTagName('iframe')[0];
    if(wrap && iframe){
        iframe.style.opacity = '1';
    }
}

if(mediaQuery.matches){
    window.onresize = resize;
    window.onload = function(){
        resize();
        var wrap = document.querySelector('[m-media="' + __block_id + '"]');
        var iframe = wrap.getElementsByTagName('iframe')[0];
        if(wrap && iframe){
            iframe.style.opacity = '1';
        }
    }
}else{
    if(video){
        video.setAttribute('src', '');
    }
}

    };
    ready(0);
    }
})();
