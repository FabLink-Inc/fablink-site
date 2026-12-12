
/* cached asset-dump2308ea32863c6f1f96c6c0acd37659e16c3aeafe: */
(function() {
    var __data_block_id = 14572;
    var __block_id = "cbg6G";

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

/* cached asset-dump98e6a8b281a9cba7430393cd9c2d0c670ee2c0fd: */
var forge = forge || {};
forge.blockCallback = function(block, action, callbackFunc) {
    var obj = {
        id: block.id,
        action: action,
        uri: block.callbackUri + "/" + action,
        requestPath:  window.location.pathname
    };
    return callbackFunc.apply(obj);
};
forge.requestData = function(data) {
    data = data || {};
    data.userId      = forge.user ? forge.user.id : null;
    data.pageId      = forge.page ? forge.page.id : null;
    data.requestPath = window.location.pathname;
    return data;
};
/* cached asset-dump96fcfad49b2b59b0b893743e581637c70208e76a: */
"use strict";

(function () {
  var __data_block_id = 14623;
  var __block_id = "cbg7A";
  var foundBlockNode = document.getElementsByClassName("f_" + __block_id).length > 0;
  if (!foundBlockNode) {
    var templates = document.querySelectorAll('template');
    for (var i = 0; i < templates.length; i++) {
      if (templates[i].content.querySelector('.f_' + __block_id)) {
        foundBlockNode = true;
        break;
      }
    }
  }
  if (foundBlockNode) {
    var _ready = function ready(counter) {
      if (!('__forgePageBlockData' in window) || !(__data_block_id in __forgePageBlockData)) {
        if (counter == 10) {
          throw Error("Giving up waiting for block data");
          return;
        }
        return setTimeout(function () {
          _ready(counter + 1);
        }, 250);
      }
      if (typeof __forgePageBlockData[__data_block_id] == 'number') {
        __forgePageBlockData[__data_block_id] = __forgePageBlockData[__forgePageBlockData[__data_block_id]] || {};
      }
      var form_id = __forgePageBlockData[__data_block_id].form_id;
      var form_fields = __forgePageBlockData[__data_block_id].form_fields;
      var _block = __forgePageBlockData[__data_block_id]._block;
      var _page = __forgePageBlockData[__data_block_id]._page;
      var _ts = __forgePageBlockData[__data_block_id]._ts;
      var _elements = __forgePageBlockData[__data_block_id]._elements;
      var block = {
        id: "14623",
        callbackUri: "/_/b/14623"
      };
      var call = function call(action, callbackFunc) {
        return forge.blockCallback(block, action, callbackFunc);
      };
      var callback = function callback(action, data) {
        return call(action, function () {
          data = withData(data || {});

          // check if any of the formData is a File or Blob
          var isFile = false;
          for (var key in data) {
            if (!isFile && data[key]) {
              var arr = Array.isArray(data[key]) ? data[key] : [data[key]];
              for (var i = 0; i < arr.length; i++) {
                if (arr[i] === Object(arr[i]) && (arr[i].constructor == File || arr[i].constructor === Blob)) {
                  isFile = true;
                  break;
                }
              }
            }
          }
          if (isFile) {
            var formData = new FormData();
            for (var key in data) {
              if (data[key] && (Array.isArray(data[key]) || data[key] === Object(data[key])) && data[key].constructor !== File && data[key].constructor !== Blob) {
                for (var idx in data[key]) {
                  formData.append(key + '[' + idx + ']', data[key][idx]);
                }
              } else {
                formData.append(key, data[key]);
              }
            }
            return axios.post(this.uri, formData, {
              headers: {
                'Content-Type': 'multipart/form-data',
                'X-Lazy-Load': 'off'
              }
            });
          } else {
            return axios.post(this.uri, data, {
              headers: {
                'X-Lazy-Load': 'off'
              }
            });
          }
        });
      };
      var withData = function withData(data) {
        return forge.requestData(data);
      };

      /**
       * This script relies on the BladeScript functionality which is scoped automatically (providing form_id, form_fields and optionally conversion_meta)
       */
      window.forgeForms = window.forgeForms || {};
      $(document).ready(function () {
        forgeForms[form_id] = new Vue({
          el: "#" + form_id,
          data: function data() {
            return {
              timeoutCounter: 0,
              autocompleteTimeoutCounter: 0,
              input: form_fields,
              successMessage: null,
              errorMessage: null,
              sending: false,
              recaptchaWidgetId: null
            };
          },
          mounted: function mounted() {
            var self = this;
            if (this.$refs.captchaButton) {
              setTimeout(function () {
                if (!self.recaptchaScriptExists()) {
                  self.loadRecaptcha();
                }
                self.initRecaptcha();
              }, 3000);
            }
            if (this.$refs.addressAutocomplete) {
              setTimeout(function () {
                self.initAddressAutocomplete();
              }, 1000);
            }
          },
          methods: {
            resetForm: function resetForm() {
              this.timeoutCounter = 0;
              for (var key in this.input) {
                this.input[key] = '';
              }
              this.successMessage = null;
              this.errorMessage = null;
              this.sending = false;
              this.recaptchaWidgetId = null;
              this.initRecaptcha();
            },
            addressAutocompleteScriptExists: function addressAutocompleteScriptExists() {
              var $autocompleteInput = $(this.$refs.addressAutocomplete);
              var apiKey = $autocompleteInput.data("google-api-key");
              var url = "https://maps.googleapis.com/maps/api/js?key=".concat(apiKey, "&libraries=places");
              var scripts = document.getElementsByTagName('script');
              for (var i = scripts.length; i--;) {
                if (scripts[i].src == url) {
                  return true;
                }
              }
              return false;
            },
            loadAddressAutocomplete: function loadAddressAutocomplete() {
              // Only init recaptcha if we have a recaptcha button ref
              if (!this.$refs.addressAutocomplete) {
                return;
              }
              var $autocompleteInput = $(this.$refs.addressAutocomplete);
              var apiKey = $autocompleteInput.data("google-api-key");
              var recaptchaScript = document.createElement('script');
              recaptchaScript.async = true;
              recaptchaScript.type = 'text/javascript';
              recaptchaScript.setAttribute('src', "https://maps.googleapis.com/maps/api/js?key=".concat(apiKey, "&libraries=places"));
              document.head.appendChild(recaptchaScript);
            },
            initAddressAutocomplete: function initAddressAutocomplete() {
              var _this = this;
              // Only init recaptcha if we have a recaptcha button ref
              if (!this.$refs.addressAutocomplete) {
                return;
              }
              this.autocompleteTimeoutCounter++;
              if (this.autocompleteTimeoutCounter === 120) {
                console.log('Giving up on recaptcha');
                return;
              }
              if (!('google' in window && 'maps' in window.google && 'places' in window.google.maps && 'Autocomplete' in window.google.maps.places)) {
                return setTimeout(function () {
                  _this.initAddressAutocomplete();
                }, 500);
              }
              var autocomplete = new google.maps.places.Autocomplete(this.$refs.addressAutocomplete, {
                componentRestrictions: {
                  country: "us"
                },
                fields: ["adr_address"],
                strictBounds: false,
                types: ["address"]
              });
              this.$refs.addressAutocomplete.addEventListener('keydown', function (ev) {
                if (ev.keyCode == 13) {
                  ev.preventDefault();
                }
              });
              autocomplete.addListener("place_changed", function () {
                var place = autocomplete.getPlace();
                _this.$refs.addressAutocomplete.value = place.adr_address.replace(/(<([^>]+)>)/gi, "");
                _this.$refs.addressAutocomplete.dispatchEvent(new Event("input"));
                _this.$refs.addressAutocomplete.dispatchEvent(new Event("blur"));
              });
            },
            recaptchaScriptExists: function recaptchaScriptExists() {
              var url = "https://www.google.com/recaptcha/api.js?render=explicit";
              var scripts = document.getElementsByTagName('script');
              for (var i = scripts.length; i--;) {
                if (scripts[i].src == url) {
                  return true;
                }
              }
              return false;
            },
            loadRecaptcha: function loadRecaptcha() {
              // Only init recaptcha if we have a recaptcha button ref
              if (!this.$refs.captchaButton) {
                return;
              }
              var recaptchaScript = document.createElement('script');
              recaptchaScript.async = true;
              recaptchaScript.type = 'text/javascript';
              recaptchaScript.setAttribute('src', 'https://www.google.com/recaptcha/api.js?render=explicit');
              document.head.appendChild(recaptchaScript);
            },
            initRecaptcha: function initRecaptcha() {
              // Only init recaptcha if we have a recaptcha button ref
              if (!this.$refs.captchaButton) {
                return;
              }
              this.timeoutCounter++;
              if (this.timeoutCounter === 120) {
                console.log('Giving up on recaptcha');
                return;
              }
              var self = this;
              var $submitBtn = $(this.$refs.captchaButton);
              setTimeout(function () {
                if (typeof grecaptcha === 'undefined' || typeof grecaptcha.render === 'undefined') {
                  self.initRecaptcha();
                } else {
                  self.recaptchaWidgetId = grecaptcha.render($submitBtn.attr('id'), {
                    sitekey: $submitBtn.data('sitekey'),
                    badge: 'bottomleft',
                    size: 'invisible',
                    callback: self.recaptchaPassed
                  });
                }
              }, 500);
              var checkForBadge = setInterval(function () {
                var $badge = document.querySelector('.grecaptcha-badge');
                if ($badge) {
                  document.body.append($badge);
                  clearInterval(checkForBadge);
                }
              }, 50);
            },
            usingRecaptcha: function usingRecaptcha() {
              return this.$refs.captchaButton || typeof this.input['g-recaptcha-response'] !== 'undefined';
            },
            recaptchaPassed: function recaptchaPassed(code) {
              this.input['g-recaptcha-response'] = code;
              grecaptcha.reset(this.recaptchaWidgetId);
              this.submit();
            },
            submit: function submit(cb, skip) {
              var _this2 = this;
              // Manually update the inputs from the form itself in case the user used auto-fill and
              // the browser didn't behave correctly or something.
              if (!skip) {
                var inputs = document.querySelectorAll("#".concat(form_id, " [v-model]"));
                var foundAutofill = false;
                for (var i = 0; i < inputs.length; i++) {
                  // Wrap this in a try/catch because non webkit browsers will log errors on this pseudo element
                  try {
                    if (inputs[i].matches(':-webkit-autofill')) {
                      inputs[i].dispatchEvent(new Event("input"));
                      foundAutofill = true;
                    }
                  } catch (error) {}
                }
                if (foundAutofill) {
                  // Wait a beat to let alpine catch the change events
                  setTimeout(function () {
                    _this2.submit(cb, true);
                  }, 100);
                  return false;
                }
              }

              // If captcha is required (ref exists) and didn't pass
              if (this.usingRecaptcha() && !this.input['g-recaptcha-response']) {
                // get outta here
                console.log('Recaptcha required. Double check you have both a vue ref="captchaButton" and a field named "g-recaptcha-response" in your PHP.');
                alert("Oops, it looks like the form isn't quite ready yet. Please wait a few seconds and try again.");
                cb && typeof cb === 'function' && cb(false);
                return false;
              }

              // Update form state
              this.sending = true;

              // Submit the submit callback
              callback("submit", this.input).then(function (res) {
                // If we don't get a success message back, something went from (even if it's a 200 code)
                if (!res.data || !res.data.message && !res.data.redirect) {
                  // Show error and reset form
                  _this2.successMessage = null;
                  _this2.errorMessage = "An unknown error occurred. Please use another method to get in touch and report this issue.";
                  _this2.sending = false;
                  cb && typeof cb === 'function' && cb(false);
                  return; // get out of here
                }
                // SUCCESS
                _this2.recordConversion();
                if (res.data.redirect) {
                  // wait a second to let the conversion fire
                  setTimeout(function () {
                    window.location.href = res.data.redirect;
                  }, 1000);
                } else {
                  _this2.successMessage = res.data.message;
                }

                // Reset form state
                _this2.errorMessage = null;
                _this2.sending = false;
                cb && typeof cb === 'function' && cb(true);
              })["catch"](function (_ref) {
                var response = _ref.response;
                // Reset form fields and error message
                var message = "";
                $('.is-invalid').removeClass('is-invalid');

                // If errors weren't sent, something else went wrong but we want to give some feedback
                if (!response.data || !response.data.errors) {
                  message = "An unknown error occurred. Please use another method to get in touch and report this issue.";
                  // We have errors
                } else {
                  // If a string
                  if (typeof response.data.errors === "string") {
                    // Single error (likely not field related) set message to error
                    message = response.data.errors;
                    // If it's an array
                  } else {
                    // Append each to the message
                    $.each(response.data.errors, function (field, msg) {
                      // Find input and custom feedback div
                      var $input = $('.input' + $.escapeSelector(':' + field));
                      var $feedback = $input.next('.invalid-feedback');

                      // If we have a feedback div specifically for this input
                      if ($input.length && $feedback.length) {
                        // Send message there
                        $feedback.html(msg);
                      } else {
                        //  Otherwise send to the primary error message area
                        message += message !== "" ? "<br>" + msg : msg;
                      }
                      // Also mark field invalid
                      $input.addClass('is-invalid');
                    });
                  }
                }
                // Reset form state
                _this2.successMessage = null;
                _this2.errorMessage = message;
                _this2.sending = false;
                cb && typeof cb === 'function' && cb(false);
              });
            },
            recordConversion: function recordConversion() {
              var cm = typeof conversion_meta !== 'undefined' ? conversion_meta : false;
              var eventAction = cm && cm.action ? cm.action : 'Form Submission';
              var eventCategory = cm && cm.category ? cm.category : 'Lead';
              var eventLabel = cm && cm.label ? cm.label : location.pathname;

              // Google Tag Manager is configured
              if (typeof gtag !== 'undefined') {
                var eventDetails = {
                  'event_category': eventCategory,
                  'event_label': eventLabel
                };
                // Send event
                gtag('event', eventAction, eventDetails);
                console.log('Conversion event sent to Google Tag Manager', {
                  eventAction: eventAction,
                  eventDetails: eventDetails
                });
              }
              window.dataLayer = window.dataLayer || [];
              window.dataLayer.push({
                'event': 'generate_lead',
                'form_submission': eventLabel
              });
            }
          }
        });
      });
    };
    _ready(0);
  }
})();

/* cached asset-dumpd55efde8f1c9fcc6d9804d82234961b1bc5f189f: */
window.stopVideosOnClose = function(id) {
    var el = document.querySelector("[data-modal-id='" + id + "']");
    var iframes = el.querySelectorAll("iframe")
    for(var idx = 0; idx < iframes.length; idx++) {
        // youtube
        iframes[idx].contentWindow.postMessage('{"event":"command","func":"stopVideo","args":""}', '*')
        // vimeo
        iframes[idx].contentWindow.postMessage('{"method":"pause"}', '*');
    }
}

/* cached asset-dump29dcb2ad1ba372b46a81445bc8370d7c0dc56669: */
!function(e){var n=!1;if("function"==typeof define&&define.amd&&(define(e),n=!0),"object"==typeof exports&&(module.exports=e(),n=!0),!n){var o=window.Cookies,t=window.Cookies=e();t.noConflict=function(){return window.Cookies=o,t}}}(function(){function g(){for(var e=0,n={};e<arguments.length;e++){var o=arguments[e];for(var t in o)n[t]=o[t]}return n}return function e(l){function C(e,n,o){var t;if("undefined"!=typeof document){if(1<arguments.length){if("number"==typeof(o=g({path:"/"},C.defaults,o)).expires){var r=new Date;r.setMilliseconds(r.getMilliseconds()+864e5*o.expires),o.expires=r}o.expires=o.expires?o.expires.toUTCString():"";try{t=JSON.stringify(n),/^[\{\[]/.test(t)&&(n=t)}catch(e){}n=l.write?l.write(n,e):encodeURIComponent(String(n)).replace(/%(23|24|26|2B|3A|3C|3E|3D|2F|3F|40|5B|5D|5E|60|7B|7D|7C)/g,decodeURIComponent),e=(e=(e=encodeURIComponent(String(e))).replace(/%(23|24|26|2B|5E|60|7C)/g,decodeURIComponent)).replace(/[\(\)]/g,escape);var i="";for(var c in o)o[c]&&(i+="; "+c,!0!==o[c]&&(i+="="+o[c]));return document.cookie=e+"="+n+i}e||(t={});for(var a=document.cookie?document.cookie.split("; "):[],s=/(%[0-9A-Z]{2})+/g,f=0;f<a.length;f++){var p=a[f].split("="),d=p.slice(1).join("=");this.json||'"'!==d.charAt(0)||(d=d.slice(1,-1));try{var u=p[0].replace(s,decodeURIComponent);if(d=l.read?l.read(d,u):l(d,u)||d.replace(s,decodeURIComponent),this.json)try{d=JSON.parse(d)}catch(e){}if(e===u){t=d;break}e||(t[u]=d)}catch(e){}}return t}}return(C.set=C).get=function(e){return C.call(C,e)},C.getJSON=function(){return C.apply({json:!0},[].slice.call(arguments))},C.defaults={},C.remove=function(e,n){C(e,"",g(n,{expires:-1}))},C.withConverter=e,C}(function(){})});
/* cached asset-dump121dda3d857fb28813ccf96c034eb7324cf1486b: */
"use strict";

(function () {
  var __data_block_id = 51330;
  var __block_id = "cbtO9";
  var foundBlockNode = document.getElementsByClassName("f_" + __block_id).length > 0;
  if (!foundBlockNode) {
    var templates = document.querySelectorAll('template');
    for (var i = 0; i < templates.length; i++) {
      if (templates[i].content.querySelector('.f_' + __block_id)) {
        foundBlockNode = true;
        break;
      }
    }
  }
  if (foundBlockNode) {
    var _ready = function ready(counter) {
      if (!('__forgePageBlockData' in window) || !(__data_block_id in __forgePageBlockData)) {
        if (counter == 10) {
          throw Error("Giving up waiting for block data");
          return;
        }
        return setTimeout(function () {
          _ready(counter + 1);
        }, 250);
      }
      if (typeof __forgePageBlockData[__data_block_id] == 'number') {
        __forgePageBlockData[__data_block_id] = __forgePageBlockData[__forgePageBlockData[__data_block_id]] || {};
      }
      var id = __forgePageBlockData[__data_block_id].id;
      var showHeaderCloseButton = __forgePageBlockData[__data_block_id].showHeaderCloseButton;
      var showHeader = __forgePageBlockData[__data_block_id].showHeader;
      var openAfter = __forgePageBlockData[__data_block_id].openAfter;
      var title = __forgePageBlockData[__data_block_id].title;
      var size = __forgePageBlockData[__data_block_id].size;
      var show = __forgePageBlockData[__data_block_id].show;
      var position = __forgePageBlockData[__data_block_id].position;
      var openOnEnter = __forgePageBlockData[__data_block_id].openOnEnter;
      var openOnLeave = __forgePageBlockData[__data_block_id].openOnLeave;
      var overlayOpacity = __forgePageBlockData[__data_block_id].overlayOpacity;
      var _block = __forgePageBlockData[__data_block_id]._block;
      var _page = __forgePageBlockData[__data_block_id]._page;
      var _ts = __forgePageBlockData[__data_block_id]._ts;
      var _elements = __forgePageBlockData[__data_block_id]._elements;
      var block = {
        id: "51330",
        callbackUri: "/_/b/51330"
      };
      var call = function call(action, callbackFunc) {
        return forge.blockCallback(block, action, callbackFunc);
      };
      var callback = function callback(action, data) {
        return call(action, function () {
          data = withData(data || {});

          // check if any of the formData is a File or Blob
          var isFile = false;
          for (var key in data) {
            if (!isFile && data[key]) {
              var arr = Array.isArray(data[key]) ? data[key] : [data[key]];
              for (var i = 0; i < arr.length; i++) {
                if (arr[i] === Object(arr[i]) && (arr[i].constructor == File || arr[i].constructor === Blob)) {
                  isFile = true;
                  break;
                }
              }
            }
          }
          if (isFile) {
            var formData = new FormData();
            for (var key in data) {
              if (data[key] && (Array.isArray(data[key]) || data[key] === Object(data[key])) && data[key].constructor !== File && data[key].constructor !== Blob) {
                for (var idx in data[key]) {
                  formData.append(key + '[' + idx + ']', data[key][idx]);
                }
              } else {
                formData.append(key, data[key]);
              }
            }
            return axios.post(this.uri, formData, {
              headers: {
                'Content-Type': 'multipart/form-data',
                'X-Lazy-Load': 'off'
              }
            });
          } else {
            return axios.post(this.uri, data, {
              headers: {
                'X-Lazy-Load': 'off'
              }
            });
          }
        });
      };
      var withData = function withData(data) {
        return forge.requestData(data);
      };
      var openModal = function openModal() {
        var lastShown = Cookies.get('forge-popup-' + id);
        if (show == 'once') {
          if (lastShown) {
            return; // we only need to show it once
          }
        } else if (show == 'daily') {
          var now = new Date().getTime();
          if (now - lastShown < 86400000) {
            return; // not tomorrow yet
          }
        }
        var el = document.querySelector("[data-modal-id='modal-popup-" + id + "']");
        el.dispatchEvent(new Event("open"));
        // stop any videos on close
        el.addEventListener("close", function () {
          var iframes = el.querySelectorAll("iframe");
          for (var idx = 0; idx < iframes.length; idx++) {
            // youtube
            iframes[idx].contentWindow.postMessage('{"event":"command","func":"stopVideo","args":""}', '*');
            // vimeo
            iframes[idx].contentWindow.postMessage('{"method":"pause"}', '*');
          }
        });
        Cookies.set('forge-popup-' + id, new Date().getTime());
      };
      function addEvent(obj, evt, fn) {
        if (obj.addEventListener) {
          obj.addEventListener(evt, fn, false);
        } else if (obj.attachEvent) {
          obj.attachEvent("on" + evt, fn);
        }
      }
      if (openOnLeave) {
        var opened = false;
        addEvent(window, "mouseleave", function (event) {
          if (!opened) {
            if (event.toElement == null) {
              openModal();
              opened = true;
            }
          }
        });
      } else if (openOnEnter) {
        setTimeout(function () {
          openModal();
        }, openAfter * 1000);
      }
      if (!('openForgePopup' in window)) {
        window.forgePopups = {};
        window.openForgePopup = function (popupName) {
          if (popupName in window.forgePopups) {
            window.forgePopups[popupName]();
          }
        };
      }
      window.forgePopups[id] = openModal;
    };
    _ready(0);
  }
})();
