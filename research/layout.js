// The Visual research layout: where each item sits on the page.
// Made to match the Figma layout; adjust it in research.html?arrange,
// then click "Save layout.js" and replace this file.
// Coordinates are in pixels on a frame `width` wide, like a Figma frame.
// Items: images (src in research/images/, n = figure number, url = source link; empty src = grey placeholder),
// text (type "text": labels and type samples) and swatches (type "swatches": the colour strip).
// captions: "number" shows a small figure number under each image (sources listed at the bottom);
//           "url" shows the short link under each image instead.
window.RESEARCH_LAYOUT = {
  "width": 1440,
  "height": 2091,
  "captions": "number",
  "title": "Visual research",
  "intro": "",
  "items": [
    {
      "id": "img-01",
      "n": 1,
      "url": "https://knightcolumbia.org/research/levels-of-autonomy-for-ai-agents",
      "x": 260,
      "y": 20,
      "w": 1140,
      "h": 56,
      "zoom": false,
      "type": "scale",
      "stickY": 0,
      "captionGap": 62,
      "sourcePrefix": "Adapted from:"
    },
    {
      "id": "row-scale",
      "type": "text",
      "text": "Scale",
      "size": 15,
      "weight": 500,
      "align": "left",
      "x": 40,
      "y": 0,
      "w": 180,
      "h": 19,
      "url": ""
    },
    {
      "id": "row-scale-note",
      "type": "text",
      "text": "This scale helps users think about the question: What level of augmentation, from author to observer, allows us to be more free but to maintain our identities?\n\nUse this scale to think about increasing levels of augmentation and how it aligns with visual research below.",
      "size": 12,
      "weight": 400,
      "align": "left",
      "x": 40,
      "y": 26,
      "w": 190,
      "h": 140,
      "url": "",
      "color": "#6b6b6b",
      "style": "italic"
    },
    {
      "id": "col-author",
      "type": "text",
      "text": "User as Author",
      "size": 15,
      "weight": 400,
      "align": "left",
      "x": 260,
      "y": 98,
      "w": 180,
      "h": 19,
      "url": "",
      "stickY": 78,
      "color": "#8a8a8a"
    },
    {
      "id": "col-operator",
      "type": "text",
      "text": "User as Operator",
      "size": 15,
      "weight": 400,
      "align": "left",
      "x": 450,
      "y": 98,
      "w": 180,
      "h": 19,
      "url": "",
      "stickY": 78,
      "color": "#767676"
    },
    {
      "id": "col-collaborator",
      "type": "text",
      "text": "User as Collaborator",
      "size": 15,
      "weight": 400,
      "align": "left",
      "x": 640,
      "y": 98,
      "w": 180,
      "h": 19,
      "url": "",
      "stickY": 78,
      "color": "#626262"
    },
    {
      "id": "col-consultant",
      "type": "text",
      "text": "User as Consultant",
      "size": 15,
      "weight": 400,
      "align": "left",
      "x": 830,
      "y": 98,
      "w": 180,
      "h": 19,
      "url": "",
      "stickY": 78,
      "color": "#4a4a4a"
    },
    {
      "id": "col-approver",
      "type": "text",
      "text": "User as Approver",
      "size": 15,
      "weight": 400,
      "align": "left",
      "x": 1020,
      "y": 98,
      "w": 180,
      "h": 19,
      "url": "",
      "stickY": 78,
      "color": "#333333"
    },
    {
      "id": "col-observer",
      "type": "text",
      "text": "User as Observer",
      "size": 15,
      "weight": 400,
      "align": "left",
      "x": 1210,
      "y": 98,
      "w": 180,
      "h": 19,
      "url": "",
      "stickY": 78,
      "color": "#1a1a1a"
    },
    {
      "id": "row-physical-rule",
      "type": "swatches",
      "colors": [
        "#d9d9d9"
      ],
      "x": 40,
      "y": 188,
      "w": 1360,
      "h": 1,
      "url": ""
    },
    {
      "id": "row-physical",
      "type": "text",
      "text": "Physical",
      "size": 15,
      "weight": 500,
      "align": "left",
      "x": 40,
      "y": 276,
      "w": 180,
      "h": 19,
      "url": ""
    },
    {
      "id": "row-physical-note",
      "type": "text",
      "text": "Think about the physical demands tools require of us. From whiteboards, to pencils, to keyboards, to technology implanted in the brain.",
      "size": 12,
      "weight": 400,
      "align": "left",
      "x": 40,
      "y": 304,
      "w": 190,
      "h": 80,
      "url": "",
      "color": "#6b6b6b",
      "style": "italic"
    },
    {
      "id": "img-23",
      "n": 23,
      "src": "research/images/23.jpg",
      "url": "https://cehs.unl.edu/tlte/elementary-education-and-special-education-k-6/",
      "x": 260,
      "y": 277,
      "w": 140,
      "h": 78
    },
    {
      "id": "img-04",
      "n": 4,
      "src": "research/images/04.jpg",
      "url": "https://www.simplyspecialed.com/using-switches-in-special-ed/",
      "x": 450,
      "y": 224,
      "w": 85,
      "h": 75
    },
    {
      "id": "img-03",
      "n": 3,
      "src": "research/images/03.jpg",
      "url": "https://www.simplyspecialed.com/using-switches-in-special-ed/",
      "x": 490,
      "y": 296,
      "w": 148,
      "h": 111
    },
    {
      "id": "img-05",
      "n": 5,
      "src": "research/images/05.jpg",
      "url": "https://www.pinterest.com/pin/849069336012537583/",
      "x": 661,
      "y": 229,
      "w": 131,
      "h": 54
    },
    {
      "id": "img-25",
      "n": 25,
      "src": "research/images/25.jpg",
      "url": "https://www.youtube.com/watch?v=J4cj6r2QrHM",
      "x": 640,
      "y": 335,
      "w": 120,
      "h": 67
    },
    {
      "id": "img-24",
      "n": 24,
      "src": "research/images/24.jpg",
      "url": "https://www.setbc.org/resources/eye-gaze-technology/",
      "x": 830,
      "y": 272,
      "w": 120,
      "h": 88
    },
    {
      "id": "img-06",
      "n": 6,
      "src": "research/images/06.jpg",
      "url": "https://3divi.ai/news/tpost/what-is-face-recognition-how-it-works",
      "x": 1020,
      "y": 307,
      "w": 105,
      "h": 78
    },
    {
      "id": "img-02",
      "n": 2,
      "src": "research/images/02.jpg",
      "url": "https://www.pinterest.com/pin/891290582491149466/",
      "x": 1090,
      "y": 247,
      "w": 116,
      "h": 77
    },
    {
      "id": "row-assumptions-rule",
      "type": "swatches",
      "colors": [
        "#d9d9d9"
      ],
      "x": 40,
      "y": 464,
      "w": 1360,
      "h": 1,
      "url": ""
    },
    {
      "id": "row-assumptions",
      "type": "text",
      "text": "Assumptions\nand Control",
      "size": 15,
      "weight": 500,
      "align": "left",
      "x": 40,
      "y": 568,
      "w": 180,
      "h": 38,
      "url": ""
    },
    {
      "id": "row-assumptions-note",
      "type": "text",
      "text": "Tools make assumptions about our abilities and how much control we want in our expression.",
      "size": 12,
      "weight": 400,
      "align": "left",
      "x": 40,
      "y": 614,
      "w": 190,
      "h": 80,
      "url": "",
      "color": "#6b6b6b",
      "style": "italic"
    },
    {
      "id": "img-11",
      "n": 11,
      "src": "research/images/11.jpg",
      "url": "https://www.pinterest.com/pin/467037423873368136/",
      "x": 260,
      "y": 546,
      "w": 54,
      "h": 58
    },
    {
      "id": "img-12",
      "n": 12,
      "src": "research/images/12.jpg",
      "url": "https://hub.jhu.edu/2021/07/07/handwriting-more-effectively-teaches-reading-skills-brenda-rapp/",
      "x": 271,
      "y": 608,
      "w": 59,
      "h": 39
    },
    {
      "id": "img-13",
      "n": 13,
      "src": "research/images/13.jpg",
      "url": "https://www.pinterest.com/pin/1050746156802105249/",
      "x": 329,
      "y": 603,
      "w": 67,
      "h": 55
    },
    {
      "id": "img-14",
      "n": 14,
      "src": "research/images/14.jpg",
      "url": "https://libroediting.com/2014/10/15/how-to-use-spell-check-in-word-2007-2010/",
      "x": 450,
      "y": 545,
      "w": 111,
      "h": 115
    },
    {
      "id": "img-08",
      "n": 8,
      "src": "research/images/08.jpg",
      "url": "https://support.apple.com/guide/iphone/use-predictive-text-iphd4ea90231/ios",
      "x": 640,
      "y": 544,
      "w": 102,
      "h": 125
    },
    {
      "id": "img-07",
      "n": 7,
      "src": "research/images/07.jpg",
      "url": "https://support.apple.com/en-us/104995",
      "x": 709,
      "y": 524,
      "w": 83,
      "h": 101
    },
    {
      "id": "img-09",
      "n": 9,
      "src": "research/images/09.jpg",
      "url": "https://digiwonk.gadgethacks.com/how-to/type-faster-emails-with-predictive-text-for-gmail-chrome-0156004/",
      "x": 714,
      "y": 641,
      "w": 85,
      "h": 39
    },
    {
      "id": "img-10",
      "n": 10,
      "src": "research/images/10.jpg",
      "url": "https://www.theguardian.com/technology/2018/may/09/gmail-smart-compose-google-will-now-autocomplete-whole-emails",
      "x": 830,
      "y": 508,
      "w": 89,
      "h": 54
    },
    {
      "id": "img-15",
      "n": 15,
      "src": "research/images/15.jpg",
      "url": "https://workspaceupdates.googleblog.com/2019/04/gmail-smart-compose-personalization.html",
      "x": 855,
      "y": 569,
      "w": 109,
      "h": 57
    },
    {
      "id": "img-16",
      "n": 16,
      "src": "research/images/16.gif",
      "url": "https://www.pinterest.com/pin/25262447889795847/",
      "x": 846,
      "y": 652,
      "w": 67,
      "h": 45
    },
    {
      "id": "img-18",
      "n": 18,
      "src": "research/images/18.jpg",
      "url": "https://9to5google.com/2026/05/07/gmail-ai-inbox-android-ios/",
      "x": 1049,
      "y": 534,
      "w": 83,
      "h": 47
    },
    {
      "id": "img-17",
      "n": 17,
      "src": "research/images/17.jpg",
      "url": "https://www.grammarly.com/blog/product/transform-whole-sentences-clarity-suggestions/",
      "x": 1020,
      "y": 616,
      "w": 92,
      "h": 47
    },
    {
      "id": "img-21",
      "n": 21,
      "src": "research/images/21.jpg",
      "url": "https://www.autoresponder.ai/",
      "x": 1135,
      "y": 557,
      "w": 66,
      "h": 113
    },
    {
      "id": "img-19",
      "n": 19,
      "src": "research/images/19.jpg",
      "url": "https://spectrum.ieee.org/elon-musk-neuralink-advance-brains-ai",
      "x": 1210,
      "y": 550,
      "w": 85,
      "h": 63
    },
    {
      "id": "img-20",
      "n": 20,
      "src": "research/images/20.jpg",
      "url": "https://investingnews.com/invest-neuralink-stock/",
      "x": 1234,
      "y": 602,
      "w": 78,
      "h": 52
    },
    {
      "id": "row-color-rule",
      "type": "swatches",
      "colors": [
        "#d9d9d9"
      ],
      "x": 40,
      "y": 753,
      "w": 1360,
      "h": 1,
      "url": ""
    },
    {
      "id": "row-color",
      "type": "text",
      "text": "Color",
      "size": 15,
      "weight": 500,
      "align": "left",
      "x": 40,
      "y": 797,
      "w": 180,
      "h": 19,
      "url": ""
    },
    {
      "id": "row-color-note",
      "type": "text",
      "text": "Deeper shades of blue were chosen to demonstrate increased augmentation. With each level, we become more intertwined with technology.",
      "size": 12,
      "weight": 400,
      "align": "left",
      "x": 40,
      "y": 825,
      "w": 190,
      "h": 80,
      "url": "",
      "color": "#6b6b6b",
      "style": "italic"
    },
    {
      "id": "color-l0",
      "type": "swatches",
      "colors": [
        "#e4eefb"
      ],
      "x": 260,
      "y": 827,
      "w": 180,
      "h": 40,
      "url": ""
    },
    {
      "id": "color-l1",
      "type": "swatches",
      "colors": [
        "#c6dbf6"
      ],
      "x": 450,
      "y": 827,
      "w": 180,
      "h": 40,
      "url": ""
    },
    {
      "id": "color-l2",
      "type": "swatches",
      "colors": [
        "#9fc2ef"
      ],
      "x": 640,
      "y": 827,
      "w": 180,
      "h": 40,
      "url": ""
    },
    {
      "id": "color-l3",
      "type": "swatches",
      "colors": [
        "#6fa1e3"
      ],
      "x": 830,
      "y": 827,
      "w": 180,
      "h": 40,
      "url": ""
    },
    {
      "id": "color-l4",
      "type": "swatches",
      "colors": [
        "#3f7bd2"
      ],
      "x": 1020,
      "y": 827,
      "w": 180,
      "h": 40,
      "url": ""
    },
    {
      "id": "color-l5",
      "type": "swatches",
      "colors": [
        "#1d55ad"
      ],
      "x": 1210,
      "y": 827,
      "w": 180,
      "h": 40,
      "url": ""
    },
    {
      "id": "row-typography-rule",
      "type": "swatches",
      "colors": [
        "#d9d9d9"
      ],
      "x": 40,
      "y": 943,
      "w": 1360,
      "h": 1,
      "url": ""
    },
    {
      "id": "row-typography",
      "type": "text",
      "text": "Typography",
      "size": 15,
      "weight": 500,
      "align": "left",
      "x": 40,
      "y": 987,
      "w": 180,
      "h": 19,
      "url": ""
    },
    {
      "id": "type-note",
      "type": "text",
      "text": "The Geist font, to represent human-selected text, and Geist Mono, to represent AI-augmented text, were selected for two reasons:\n\n• Similarity in the types and letter formations: Show ways AI font type demonstrates a surface similarity with human language.\n\n• Difference in spacing: In mono fonts, each letter takes up the same space. They are aligned and uniform, unlike Geist, where words take up varying horizontal space.",
      "size": 12,
      "weight": 400,
      "color": "#6b6b6b",
      "x": 40,
      "y": 1013,
      "w": 190,
      "h": 230,
      "url": "",
      "style": "italic",
      "align": "left"
    },
    {
      "id": "type-human-label",
      "type": "text",
      "text": "Human-selected · Geist",
      "size": 12,
      "weight": 600,
      "x": 260,
      "y": 1053,
      "w": 400,
      "h": 16,
      "url": ""
    },
    {
      "id": "type-l0",
      "type": "text",
      "text": "augmentation",
      "size": 21,
      "weight": 100,
      "font": "\"Geist\", system-ui, sans-serif",
      "align": "left",
      "x": 260,
      "y": 1075,
      "w": 180,
      "h": 28,
      "url": ""
    },
    {
      "id": "type-l1",
      "type": "text",
      "text": "augmentation",
      "size": 21,
      "weight": 300,
      "font": "\"Geist\", system-ui, sans-serif",
      "align": "left",
      "x": 450,
      "y": 1075,
      "w": 180,
      "h": 28,
      "url": ""
    },
    {
      "id": "type-l2",
      "type": "text",
      "text": "augmentation",
      "size": 21,
      "weight": 500,
      "font": "\"Geist\", system-ui, sans-serif",
      "align": "left",
      "x": 640,
      "y": 1075,
      "w": 180,
      "h": 28,
      "url": ""
    },
    {
      "id": "type-l3",
      "type": "text",
      "text": "augmentation",
      "size": 21,
      "weight": 700,
      "font": "\"Geist\", system-ui, sans-serif",
      "align": "left",
      "x": 830,
      "y": 1075,
      "w": 180,
      "h": 28,
      "url": ""
    },
    {
      "id": "type-l4",
      "type": "text",
      "text": "augmentation",
      "size": 21,
      "weight": 800,
      "font": "\"Geist\", system-ui, sans-serif",
      "align": "left",
      "x": 1020,
      "y": 1075,
      "w": 180,
      "h": 28,
      "url": ""
    },
    {
      "id": "type-l5",
      "type": "text",
      "text": "augmentation",
      "size": 21,
      "weight": 900,
      "font": "\"Geist\", system-ui, sans-serif",
      "align": "left",
      "x": 1210,
      "y": 1075,
      "w": 180,
      "h": 28,
      "url": ""
    },
    {
      "id": "type-ai-label",
      "type": "text",
      "text": "AI-augmented · Geist Mono",
      "size": 12,
      "weight": 600,
      "font": "\"Geist Mono\", ui-monospace, monospace",
      "x": 260,
      "y": 1129,
      "w": 400,
      "h": 16,
      "url": "",
      "color": "#1d55ad"
    },
    {
      "id": "type-mono-l0",
      "type": "text",
      "text": "augmentation",
      "size": 20,
      "weight": 100,
      "font": "\"Geist Mono\", ui-monospace, monospace",
      "color": "#1d55ad",
      "align": "left",
      "x": 260,
      "y": 1153,
      "w": 180,
      "h": 28,
      "url": ""
    },
    {
      "id": "type-mono-l1",
      "type": "text",
      "text": "augmentation",
      "size": 20,
      "weight": 300,
      "font": "\"Geist Mono\", ui-monospace, monospace",
      "color": "#1d55ad",
      "align": "left",
      "x": 450,
      "y": 1153,
      "w": 180,
      "h": 28,
      "url": ""
    },
    {
      "id": "type-mono-l2",
      "type": "text",
      "text": "augmentation",
      "size": 20,
      "weight": 500,
      "font": "\"Geist Mono\", ui-monospace, monospace",
      "color": "#1d55ad",
      "align": "left",
      "x": 640,
      "y": 1153,
      "w": 180,
      "h": 28,
      "url": ""
    },
    {
      "id": "type-mono-l3",
      "type": "text",
      "text": "augmentation",
      "size": 20,
      "weight": 700,
      "font": "\"Geist Mono\", ui-monospace, monospace",
      "color": "#1d55ad",
      "align": "left",
      "x": 830,
      "y": 1153,
      "w": 180,
      "h": 28,
      "url": ""
    },
    {
      "id": "type-mono-l4",
      "type": "text",
      "text": "augmentation",
      "size": 20,
      "weight": 800,
      "font": "\"Geist Mono\", ui-monospace, monospace",
      "color": "#1d55ad",
      "align": "left",
      "x": 1020,
      "y": 1153,
      "w": 180,
      "h": 28,
      "url": ""
    },
    {
      "id": "type-mono-l5",
      "type": "text",
      "text": "augmentation",
      "size": 20,
      "weight": 900,
      "font": "\"Geist Mono\", ui-monospace, monospace",
      "color": "#1d55ad",
      "align": "left",
      "x": 1210,
      "y": 1153,
      "w": 180,
      "h": 28,
      "url": ""
    },
    {
      "id": "row-line-rule",
      "type": "swatches",
      "colors": [
        "#d9d9d9"
      ],
      "x": 40,
      "y": 1303,
      "w": 1360,
      "h": 1,
      "url": ""
    },
    {
      "id": "row-line",
      "type": "text",
      "text": "Line and Shape",
      "size": 15,
      "weight": 500,
      "align": "left",
      "x": 40,
      "y": 1432,
      "w": 180,
      "h": 19,
      "url": ""
    },
    {
      "id": "row-line-note",
      "type": "text",
      "text": "Consider freedom versus the precision allowed on a keyboard.",
      "size": 12,
      "weight": 400,
      "align": "left",
      "x": 40,
      "y": 1458,
      "w": 190,
      "h": 30,
      "url": "",
      "color": "#6b6b6b",
      "style": "italic"
    },
    {
      "id": "line-l0",
      "src": "research/images/line-l0.png",
      "url": "",
      "x": 260,
      "y": 1347,
      "w": 15,
      "h": 100
    },
    {
      "id": "line-l1",
      "src": "research/images/line-l1.png",
      "url": "",
      "x": 450,
      "y": 1347,
      "w": 19,
      "h": 100
    },
    {
      "id": "line-l2",
      "src": "research/images/line-l2.png",
      "url": "",
      "x": 640,
      "y": 1347,
      "w": 1,
      "h": 100
    },
    {
      "id": "line-l3",
      "src": "research/images/line-l3.png",
      "url": "",
      "x": 830,
      "y": 1347,
      "w": 12,
      "h": 100
    },
    {
      "id": "line-l4",
      "src": "research/images/line-l4.png",
      "url": "",
      "x": 1020,
      "y": 1347,
      "w": 12,
      "h": 100
    },
    {
      "id": "line-l5",
      "src": "research/images/line-l5.png",
      "url": "",
      "x": 1210,
      "y": 1354,
      "w": 79,
      "h": 86
    },
    {
      "id": "circle-l0",
      "src": "research/images/circle-l0.png",
      "url": "",
      "x": 260,
      "y": 1487,
      "w": 82,
      "h": 84
    },
    {
      "id": "circle-l1",
      "src": "research/images/circle-l1.png",
      "url": "",
      "x": 450,
      "y": 1487,
      "w": 76,
      "h": 84
    },
    {
      "id": "circle-l2",
      "src": "research/images/circle-l2.png",
      "url": "",
      "x": 640,
      "y": 1487,
      "w": 80,
      "h": 84
    },
    {
      "id": "circle-l3",
      "src": "research/images/circle-l3.png",
      "url": "",
      "x": 830,
      "y": 1487,
      "w": 81,
      "h": 84
    },
    {
      "id": "circle-l4",
      "src": "research/images/circle-l4.png",
      "url": "",
      "x": 1020,
      "y": 1487,
      "w": 81,
      "h": 84
    },
    {
      "id": "circle-l5",
      "src": "research/images/circle-l5.png",
      "url": "",
      "x": 1210,
      "y": 1487,
      "w": 84,
      "h": 84
    },
    {
      "id": "row-evo-rule",
      "type": "swatches",
      "colors": [
        "#d9d9d9"
      ],
      "x": 40,
      "y": 1611,
      "w": 1360,
      "h": 1,
      "url": ""
    },
    {
      "id": "evo-texture-0",
      "src": "research/images/evo-texture-0.png",
      "url": "",
      "x": 260,
      "y": 1743,
      "w": 147,
      "h": 100
    },
    {
      "id": "evo-texture-1",
      "src": "research/images/evo-texture-1.png",
      "url": "",
      "x": 450,
      "y": 1743,
      "w": 109,
      "h": 100
    },
    {
      "id": "evo-texture-2",
      "src": "research/images/evo-texture-2.png",
      "url": "",
      "x": 640,
      "y": 1743,
      "w": 100,
      "h": 100
    },
    {
      "id": "evo-texture-3",
      "src": "research/images/evo-texture-3.png",
      "url": "",
      "x": 830,
      "y": 1743,
      "w": 101,
      "h": 100
    },
    {
      "id": "evo-texture-4",
      "src": "research/images/evo-texture-4.png",
      "url": "",
      "x": 1020,
      "y": 1743,
      "w": 101,
      "h": 100
    },
    {
      "id": "evo-texture-5",
      "src": "research/images/evo-texture-5.png",
      "url": "",
      "x": 1210,
      "y": 1743,
      "w": 90,
      "h": 100
    },
    {
      "id": "evo-type-0",
      "src": "research/images/evo-type-0.png",
      "url": "",
      "x": 260,
      "y": 2001,
      "w": 86,
      "h": 58
    },
    {
      "id": "evo-type-1",
      "src": "research/images/evo-type-1.png",
      "url": "",
      "x": 450,
      "y": 2001,
      "w": 115,
      "h": 58
    },
    {
      "id": "evo-type-2",
      "src": "research/images/evo-type-2.png",
      "url": "",
      "x": 640,
      "y": 2006,
      "w": 67,
      "h": 48
    },
    {
      "id": "evo-type-3",
      "src": "research/images/evo-type-3.png",
      "url": "",
      "x": 830,
      "y": 2003,
      "w": 93,
      "h": 54
    },
    {
      "id": "evo-type-4",
      "src": "research/images/evo-type-4.png",
      "url": "",
      "x": 1020,
      "y": 2005,
      "w": 93,
      "h": 51
    },
    {
      "id": "evo-type-5",
      "src": "research/images/evo-type-5.png",
      "url": "",
      "x": 1210,
      "y": 2001,
      "w": 115,
      "h": 58
    },
    {
      "id": "evo-heading",
      "type": "text",
      "text": "Evolution of Visual Studies",
      "size": 24,
      "weight": 700,
      "align": "left",
      "x": 40,
      "w": 800,
      "h": 30,
      "url": "",
      "y": 1655
    },
    {
      "id": "evo-intro",
      "type": "text",
      "text": "Below are features I considered or ones that evolved, although not found in the interaction.",
      "size": 14,
      "weight": 400,
      "align": "left",
      "x": 40,
      "w": 900,
      "h": 18,
      "url": "",
      "y": 1693,
      "color": "#6b6b6b"
    },
    {
      "id": "row-evo-texture",
      "type": "text",
      "text": "Texture",
      "size": 15,
      "weight": 500,
      "align": "left",
      "x": 40,
      "w": 190,
      "h": 19,
      "url": "",
      "y": 1761
    },
    {
      "id": "row-evo-texture-note",
      "type": "text",
      "text": "Each augmentation level is associated with material and texture.",
      "size": 12,
      "weight": 400,
      "align": "left",
      "x": 40,
      "w": 190,
      "h": 80,
      "url": "",
      "y": 1787,
      "color": "#6b6b6b",
      "style": "italic"
    },
    {
      "id": "row-evo-type-rule",
      "type": "swatches",
      "colors": [
        "#d9d9d9"
      ],
      "x": 40,
      "y": 1881,
      "w": 1360,
      "h": 1,
      "url": ""
    },
    {
      "id": "row-evo-type",
      "type": "text",
      "text": "Previous Typography\nStudies",
      "size": 15,
      "weight": 500,
      "align": "left",
      "x": 40,
      "w": 190,
      "h": 38,
      "url": "",
      "y": 1925
    },
    {
      "id": "row-evo-type-note",
      "type": "text",
      "text": "The beginning ideas about what levels of augmentation look like on a keyboard. These forms related more to a variety of tools (ex., pencils) rather than to a keyboard.",
      "size": 12,
      "weight": 400,
      "align": "left",
      "x": 40,
      "w": 190,
      "h": 80,
      "url": "",
      "y": 1971,
      "color": "#6b6b6b",
      "style": "italic"
    }
  ],
  "stickHeight": 112
};
