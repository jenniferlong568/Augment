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
  "height": 1568,
  "captions": "number",
  "title": "Visual research",
  "intro": "Visual research about the increasing levels of augmentation",
  "items": [
    {
      "id": "img-01",
      "n": 1,
      "src": "research/images/01-bar.jpg",
      "url": "https://knightcolumbia.org/research/levels-of-autonomy-for-ai-agents",
      "x": 350,
      "y": 0,
      "w": 740,
      "h": 47,
      "zoom": false
    },
    {
      "id": "header-band",
      "type": "swatches",
      "colors": [
        "#ececec"
      ],
      "x": 40,
      "y": 137,
      "w": 1360,
      "h": 78,
      "url": ""
    },
    {
      "id": "col-author",
      "type": "text",
      "text": "User as Author",
      "size": 15,
      "weight": 400,
      "align": "left",
      "x": 260,
      "y": 167,
      "w": 180,
      "h": 19,
      "url": ""
    },
    {
      "id": "col-operator",
      "type": "text",
      "text": "User as Operator",
      "size": 15,
      "weight": 400,
      "align": "left",
      "x": 450,
      "y": 167,
      "w": 180,
      "h": 19,
      "url": ""
    },
    {
      "id": "col-collaborator",
      "type": "text",
      "text": "User as Collaborator",
      "size": 15,
      "weight": 400,
      "align": "left",
      "x": 640,
      "y": 167,
      "w": 180,
      "h": 19,
      "url": ""
    },
    {
      "id": "col-consultant",
      "type": "text",
      "text": "User as Consultant",
      "size": 15,
      "weight": 400,
      "align": "left",
      "x": 830,
      "y": 167,
      "w": 180,
      "h": 19,
      "url": ""
    },
    {
      "id": "col-approver",
      "type": "text",
      "text": "User as Approver",
      "size": 15,
      "weight": 400,
      "align": "left",
      "x": 1020,
      "y": 167,
      "w": 180,
      "h": 19,
      "url": ""
    },
    {
      "id": "col-observer",
      "type": "text",
      "text": "User as Observer",
      "size": 15,
      "weight": 400,
      "align": "left",
      "x": 1210,
      "y": 167,
      "w": 180,
      "h": 19,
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
      "y": 259,
      "w": 180,
      "h": 19,
      "url": ""
    },
    {
      "id": "img-23",
      "n": 23,
      "src": "research/images/23.jpg",
      "url": "https://cehs.unl.edu/tlte/elementary-education-and-special-education-k-6/",
      "x": 260,
      "y": 312,
      "w": 140,
      "h": 78
    },
    {
      "id": "img-04",
      "n": 4,
      "src": "research/images/04.jpg",
      "url": "https://www.simplyspecialed.com/using-switches-in-special-ed/",
      "x": 450,
      "y": 259,
      "w": 85,
      "h": 75
    },
    {
      "id": "img-03",
      "n": 3,
      "src": "research/images/03.jpg",
      "url": "https://www.simplyspecialed.com/using-switches-in-special-ed/",
      "x": 490,
      "y": 331,
      "w": 148,
      "h": 111
    },
    {
      "id": "img-05",
      "n": 5,
      "src": "research/images/05.jpg",
      "url": "https://www.pinterest.com/pin/849069336012537583/",
      "x": 661,
      "y": 264,
      "w": 131,
      "h": 54
    },
    {
      "id": "img-25",
      "n": 25,
      "src": "research/images/25.jpg",
      "url": "https://www.youtube.com/watch?v=J4cj6r2QrHM",
      "x": 640,
      "y": 370,
      "w": 120,
      "h": 67
    },
    {
      "id": "img-24",
      "n": 24,
      "src": "research/images/24.jpg",
      "url": "https://www.setbc.org/resources/eye-gaze-technology/",
      "x": 830,
      "y": 307,
      "w": 120,
      "h": 88
    },
    {
      "id": "img-06",
      "n": 6,
      "src": "research/images/06.jpg",
      "url": "https://3divi.ai/news/tpost/what-is-face-recognition-how-it-works",
      "x": 1020,
      "y": 342,
      "w": 105,
      "h": 78
    },
    {
      "id": "img-02",
      "n": 2,
      "src": "research/images/02.jpg",
      "url": "https://www.pinterest.com/pin/891290582491149466/",
      "x": 1090,
      "y": 282,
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
      "y": 499,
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
      "y": 543,
      "w": 180,
      "h": 38,
      "url": ""
    },
    {
      "id": "img-11",
      "n": 11,
      "src": "research/images/11.jpg",
      "url": "https://www.pinterest.com/pin/467037423873368136/",
      "x": 260,
      "y": 581,
      "w": 54,
      "h": 58
    },
    {
      "id": "img-12",
      "n": 12,
      "src": "research/images/12.jpg",
      "url": "https://hub.jhu.edu/2021/07/07/handwriting-more-effectively-teaches-reading-skills-brenda-rapp/",
      "x": 271,
      "y": 643,
      "w": 59,
      "h": 39
    },
    {
      "id": "img-13",
      "n": 13,
      "src": "research/images/13.jpg",
      "url": "https://www.pinterest.com/pin/1050746156802105249/",
      "x": 329,
      "y": 638,
      "w": 67,
      "h": 55
    },
    {
      "id": "img-14",
      "n": 14,
      "src": "research/images/14.jpg",
      "url": "https://libroediting.com/2014/10/15/how-to-use-spell-check-in-word-2007-2010/",
      "x": 450,
      "y": 580,
      "w": 111,
      "h": 115
    },
    {
      "id": "img-08",
      "n": 8,
      "src": "research/images/08.jpg",
      "url": "https://support.apple.com/guide/iphone/use-predictive-text-iphd4ea90231/ios",
      "x": 640,
      "y": 579,
      "w": 102,
      "h": 125
    },
    {
      "id": "img-07",
      "n": 7,
      "src": "research/images/07.jpg",
      "url": "https://support.apple.com/en-us/104995",
      "x": 709,
      "y": 559,
      "w": 83,
      "h": 101
    },
    {
      "id": "img-09",
      "n": 9,
      "src": "research/images/09.jpg",
      "url": "https://digiwonk.gadgethacks.com/how-to/type-faster-emails-with-predictive-text-for-gmail-chrome-0156004/",
      "x": 714,
      "y": 676,
      "w": 85,
      "h": 39
    },
    {
      "id": "img-10",
      "n": 10,
      "src": "research/images/10.jpg",
      "url": "https://www.theguardian.com/technology/2018/may/09/gmail-smart-compose-google-will-now-autocomplete-whole-emails",
      "x": 830,
      "y": 543,
      "w": 89,
      "h": 54
    },
    {
      "id": "img-15",
      "n": 15,
      "src": "research/images/15.jpg",
      "url": "https://workspaceupdates.googleblog.com/2019/04/gmail-smart-compose-personalization.html",
      "x": 855,
      "y": 604,
      "w": 109,
      "h": 57
    },
    {
      "id": "img-16",
      "n": 16,
      "src": "research/images/16.gif",
      "url": "https://www.pinterest.com/pin/25262447889795847/",
      "x": 846,
      "y": 687,
      "w": 67,
      "h": 45
    },
    {
      "id": "img-18",
      "n": 18,
      "src": "research/images/18.jpg",
      "url": "https://9to5google.com/2026/05/07/gmail-ai-inbox-android-ios/",
      "x": 1049,
      "y": 569,
      "w": 83,
      "h": 47
    },
    {
      "id": "img-17",
      "n": 17,
      "src": "research/images/17.jpg",
      "url": "https://www.grammarly.com/blog/product/transform-whole-sentences-clarity-suggestions/",
      "x": 1020,
      "y": 651,
      "w": 92,
      "h": 47
    },
    {
      "id": "img-21",
      "n": 21,
      "src": "research/images/21.jpg",
      "url": "https://www.autoresponder.ai/",
      "x": 1135,
      "y": 592,
      "w": 66,
      "h": 113
    },
    {
      "id": "img-19",
      "n": 19,
      "src": "research/images/19.jpg",
      "url": "https://spectrum.ieee.org/elon-musk-neuralink-advance-brains-ai",
      "x": 1210,
      "y": 585,
      "w": 85,
      "h": 63
    },
    {
      "id": "img-20",
      "n": 20,
      "src": "research/images/20.jpg",
      "url": "https://investingnews.com/invest-neuralink-stock/",
      "x": 1234,
      "y": 637,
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
      "y": 788,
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
      "y": 832,
      "w": 180,
      "h": 19,
      "url": ""
    },
    {
      "id": "color-l0",
      "type": "swatches",
      "colors": [
        "#e4eefb"
      ],
      "x": 260,
      "y": 832,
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
      "y": 832,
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
      "y": 832,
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
      "y": 832,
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
      "y": 832,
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
      "y": 832,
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
      "y": 928,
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
      "y": 972,
      "w": 180,
      "h": 19,
      "url": ""
    },
    {
      "id": "type-note",
      "type": "text",
      "text": "The Geist font, to represent human-selected text, and Geist Mono, to represent AI-augmented text, were selected for two reasons:",
      "size": 13,
      "weight": 400,
      "color": "#6b6b6b",
      "x": 260,
      "y": 972,
      "w": 1130,
      "h": 18,
      "url": ""
    },
    {
      "id": "type-note-b1",
      "type": "text",
      "text": "•   Similarity in the types and letter formations: shows how the AI font type demonstrates a surface similarity with human language.",
      "size": 13,
      "weight": 400,
      "color": "#6b6b6b",
      "x": 284,
      "y": 1004,
      "w": 1100,
      "h": 18,
      "url": ""
    },
    {
      "id": "type-note-b2",
      "type": "text",
      "text": "•   Difference in spacing: in mono fonts, each letter takes up the same space. They are aligned and uniform, unlike Geist, where words take up different amounts of space.",
      "size": 13,
      "weight": 400,
      "color": "#6b6b6b",
      "x": 284,
      "y": 1024,
      "w": 1100,
      "h": 18,
      "url": ""
    },
    {
      "id": "type-human-label",
      "type": "text",
      "text": "Human-selected\nGeist",
      "size": 12,
      "weight": 600,
      "x": 40,
      "y": 1076,
      "w": 180,
      "h": 32,
      "url": ""
    },
    {
      "id": "type-l0",
      "type": "text",
      "text": "Author:\naugmentation",
      "size": 21,
      "weight": 100,
      "font": "\"Geist\", system-ui, sans-serif",
      "align": "left",
      "x": 260,
      "y": 1074,
      "w": 180,
      "h": 52,
      "url": ""
    },
    {
      "id": "type-l1",
      "type": "text",
      "text": "Operator:\naugmentation",
      "size": 21,
      "weight": 300,
      "font": "\"Geist\", system-ui, sans-serif",
      "align": "left",
      "x": 450,
      "y": 1074,
      "w": 180,
      "h": 52,
      "url": ""
    },
    {
      "id": "type-l2",
      "type": "text",
      "text": "Collaborator:\naugmentation",
      "size": 21,
      "weight": 500,
      "font": "\"Geist\", system-ui, sans-serif",
      "align": "left",
      "x": 640,
      "y": 1074,
      "w": 180,
      "h": 52,
      "url": ""
    },
    {
      "id": "type-l3",
      "type": "text",
      "text": "Consultant:\naugmentation",
      "size": 21,
      "weight": 700,
      "font": "\"Geist\", system-ui, sans-serif",
      "align": "left",
      "x": 830,
      "y": 1074,
      "w": 180,
      "h": 52,
      "url": ""
    },
    {
      "id": "type-l4",
      "type": "text",
      "text": "Approver:\naugmentation",
      "size": 21,
      "weight": 800,
      "font": "\"Geist\", system-ui, sans-serif",
      "align": "left",
      "x": 1020,
      "y": 1074,
      "w": 180,
      "h": 52,
      "url": ""
    },
    {
      "id": "type-l5",
      "type": "text",
      "text": "Observer:\naugmentation",
      "size": 21,
      "weight": 900,
      "font": "\"Geist\", system-ui, sans-serif",
      "align": "left",
      "x": 1210,
      "y": 1074,
      "w": 180,
      "h": 52,
      "url": ""
    },
    {
      "id": "type-ai-band",
      "type": "swatches",
      "colors": [
        "#000000"
      ],
      "x": 250,
      "y": 1142,
      "w": 1150,
      "h": 80,
      "url": ""
    },
    {
      "id": "type-ai-label",
      "type": "text",
      "text": "AI-augmented\nGeist Mono",
      "size": 12,
      "weight": 600,
      "font": "\"Geist Mono\", ui-monospace, monospace",
      "x": 40,
      "y": 1156,
      "w": 180,
      "h": 32,
      "url": ""
    },
    {
      "id": "type-mono-l0",
      "type": "text",
      "text": "Author:\naugmentation",
      "size": 20,
      "weight": 100,
      "font": "\"Geist Mono\", ui-monospace, monospace",
      "color": "#ffffff",
      "align": "left",
      "x": 260,
      "y": 1156,
      "w": 180,
      "h": 52,
      "url": ""
    },
    {
      "id": "type-mono-l1",
      "type": "text",
      "text": "Operator:\naugmentation",
      "size": 20,
      "weight": 300,
      "font": "\"Geist Mono\", ui-monospace, monospace",
      "color": "#ffffff",
      "align": "left",
      "x": 450,
      "y": 1156,
      "w": 180,
      "h": 52,
      "url": ""
    },
    {
      "id": "type-mono-l2",
      "type": "text",
      "text": "Collaborator:\naugmentation",
      "size": 20,
      "weight": 500,
      "font": "\"Geist Mono\", ui-monospace, monospace",
      "color": "#ffffff",
      "align": "left",
      "x": 640,
      "y": 1156,
      "w": 180,
      "h": 52,
      "url": ""
    },
    {
      "id": "type-mono-l3",
      "type": "text",
      "text": "Consultant:\naugmentation",
      "size": 20,
      "weight": 700,
      "font": "\"Geist Mono\", ui-monospace, monospace",
      "color": "#ffffff",
      "align": "left",
      "x": 830,
      "y": 1156,
      "w": 180,
      "h": 52,
      "url": ""
    },
    {
      "id": "type-mono-l4",
      "type": "text",
      "text": "Approver:\naugmentation",
      "size": 20,
      "weight": 800,
      "font": "\"Geist Mono\", ui-monospace, monospace",
      "color": "#ffffff",
      "align": "left",
      "x": 1020,
      "y": 1156,
      "w": 180,
      "h": 52,
      "url": ""
    },
    {
      "id": "type-mono-l5",
      "type": "text",
      "text": "Observer:\naugmentation",
      "size": 20,
      "weight": 900,
      "font": "\"Geist Mono\", ui-monospace, monospace",
      "color": "#ffffff",
      "align": "left",
      "x": 1210,
      "y": 1156,
      "w": 180,
      "h": 52,
      "url": ""
    },
    {
      "id": "row-line-rule",
      "type": "swatches",
      "colors": [
        "#d9d9d9"
      ],
      "x": 40,
      "y": 1260,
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
      "y": 1304,
      "w": 180,
      "h": 19,
      "url": ""
    },
    {
      "id": "row-line-note",
      "type": "text",
      "text": "Consider precision versus\nfreedom on keyboard.",
      "size": 12,
      "weight": 400,
      "align": "left",
      "x": 40,
      "y": 1330,
      "w": 180,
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
      "y": 1304,
      "w": 15,
      "h": 100
    },
    {
      "id": "line-l1",
      "src": "research/images/line-l1.png",
      "url": "",
      "x": 450,
      "y": 1304,
      "w": 19,
      "h": 100
    },
    {
      "id": "line-l2",
      "src": "research/images/line-l2.png",
      "url": "",
      "x": 640,
      "y": 1304,
      "w": 1,
      "h": 100
    },
    {
      "id": "line-l3",
      "src": "research/images/line-l3.png",
      "url": "",
      "x": 830,
      "y": 1304,
      "w": 12,
      "h": 100
    },
    {
      "id": "line-l4",
      "src": "research/images/line-l4.png",
      "url": "",
      "x": 1020,
      "y": 1304,
      "w": 12,
      "h": 100
    },
    {
      "id": "line-l5",
      "src": "research/images/line-l5.png",
      "url": "",
      "x": 1210,
      "y": 1311,
      "w": 79,
      "h": 86
    },
    {
      "id": "circle-l0",
      "src": "research/images/circle-l0.png",
      "url": "",
      "x": 260,
      "y": 1444,
      "w": 82,
      "h": 84
    },
    {
      "id": "circle-l1",
      "src": "research/images/circle-l1.png",
      "url": "",
      "x": 450,
      "y": 1444,
      "w": 76,
      "h": 84
    },
    {
      "id": "circle-l2",
      "src": "research/images/circle-l2.png",
      "url": "",
      "x": 640,
      "y": 1444,
      "w": 80,
      "h": 84
    },
    {
      "id": "circle-l3",
      "src": "research/images/circle-l3.png",
      "url": "",
      "x": 830,
      "y": 1444,
      "w": 81,
      "h": 84
    },
    {
      "id": "circle-l4",
      "src": "research/images/circle-l4.png",
      "url": "",
      "x": 1020,
      "y": 1444,
      "w": 81,
      "h": 84
    },
    {
      "id": "circle-l5",
      "src": "research/images/circle-l5.png",
      "url": "",
      "x": 1210,
      "y": 1444,
      "w": 84,
      "h": 84
    }
  ]
};
