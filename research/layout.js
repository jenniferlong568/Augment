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
  "height": 1372,
  "captions": "number",
  "title": "Visual research",
  "intro": "One or two lines about what this research collects and why.",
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
      "caption": "url",
      "captionAlign": "center"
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
      "id": "header-user-as",
      "type": "text",
      "text": "User as\u2026",
      "size": 15,
      "weight": 700,
      "align": "left",
      "x": 60,
      "y": 175,
      "w": 180,
      "h": 19,
      "url": ""
    },
    {
      "id": "col-level-l0",
      "type": "text",
      "text": "L0",
      "size": 12,
      "weight": 500,
      "align": "center",
      "x": 265,
      "y": 155,
      "w": 160,
      "h": 15,
      "url": "",
      "color": "#6b6b6b"
    },
    {
      "id": "col-author",
      "type": "text",
      "text": "Author",
      "size": 15,
      "weight": 400,
      "align": "center",
      "x": 265,
      "y": 175,
      "w": 160,
      "h": 19,
      "url": ""
    },
    {
      "id": "col-level-l1",
      "type": "text",
      "text": "L1",
      "size": 12,
      "weight": 500,
      "align": "center",
      "x": 455,
      "y": 155,
      "w": 160,
      "h": 15,
      "url": "",
      "color": "#6b6b6b"
    },
    {
      "id": "col-operator",
      "type": "text",
      "text": "Operator",
      "size": 15,
      "weight": 400,
      "align": "center",
      "x": 455,
      "y": 175,
      "w": 160,
      "h": 19,
      "url": ""
    },
    {
      "id": "col-level-l2",
      "type": "text",
      "text": "L2",
      "size": 12,
      "weight": 500,
      "align": "center",
      "x": 645,
      "y": 155,
      "w": 160,
      "h": 15,
      "url": "",
      "color": "#6b6b6b"
    },
    {
      "id": "col-collaborator",
      "type": "text",
      "text": "Collaborator",
      "size": 15,
      "weight": 400,
      "align": "center",
      "x": 645,
      "y": 175,
      "w": 160,
      "h": 19,
      "url": ""
    },
    {
      "id": "col-level-l3",
      "type": "text",
      "text": "L3",
      "size": 12,
      "weight": 500,
      "align": "center",
      "x": 835,
      "y": 155,
      "w": 160,
      "h": 15,
      "url": "",
      "color": "#6b6b6b"
    },
    {
      "id": "col-consultant",
      "type": "text",
      "text": "Consultant",
      "size": 15,
      "weight": 400,
      "align": "center",
      "x": 835,
      "y": 175,
      "w": 160,
      "h": 19,
      "url": ""
    },
    {
      "id": "col-level-l4",
      "type": "text",
      "text": "L4",
      "size": 12,
      "weight": 500,
      "align": "center",
      "x": 1025,
      "y": 155,
      "w": 160,
      "h": 15,
      "url": "",
      "color": "#6b6b6b"
    },
    {
      "id": "col-approver",
      "type": "text",
      "text": "Approver",
      "size": 15,
      "weight": 400,
      "align": "center",
      "x": 1025,
      "y": 175,
      "w": 160,
      "h": 19,
      "url": ""
    },
    {
      "id": "col-level-l5",
      "type": "text",
      "text": "L5",
      "size": 12,
      "weight": 500,
      "align": "center",
      "x": 1215,
      "y": 155,
      "w": 160,
      "h": 15,
      "url": "",
      "color": "#6b6b6b"
    },
    {
      "id": "col-observer",
      "type": "text",
      "text": "Observer",
      "size": 15,
      "weight": 400,
      "align": "center",
      "x": 1215,
      "y": 175,
      "w": 160,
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
      "x": 275,
      "y": 312,
      "w": 140,
      "h": 78
    },
    {
      "id": "img-04",
      "n": 4,
      "src": "research/images/04.jpg",
      "url": "https://www.simplyspecialed.com/using-switches-in-special-ed/",
      "x": 441,
      "y": 259,
      "w": 85,
      "h": 75
    },
    {
      "id": "img-03",
      "n": 3,
      "src": "research/images/03.jpg",
      "url": "https://www.simplyspecialed.com/using-switches-in-special-ed/",
      "x": 481,
      "y": 331,
      "w": 148,
      "h": 111
    },
    {
      "id": "img-05",
      "n": 5,
      "src": "research/images/05.jpg",
      "url": "https://www.pinterest.com/pin/849069336012537583/",
      "x": 670,
      "y": 264,
      "w": 131,
      "h": 54
    },
    {
      "id": "img-25",
      "n": 25,
      "src": "research/images/25.jpg",
      "url": "https://www.youtube.com/watch?v=J4cj6r2QrHM",
      "x": 649,
      "y": 370,
      "w": 120,
      "h": 67
    },
    {
      "id": "img-24",
      "n": 24,
      "src": "research/images/24.jpg",
      "url": "https://www.setbc.org/resources/eye-gaze-technology/",
      "x": 855,
      "y": 307,
      "w": 120,
      "h": 88
    },
    {
      "id": "img-06",
      "n": 6,
      "src": "research/images/06.jpg",
      "url": "https://3divi.ai/news/tpost/what-is-face-recognition-how-it-works",
      "x": 1012,
      "y": 342,
      "w": 105,
      "h": 78
    },
    {
      "id": "img-02",
      "n": 2,
      "src": "research/images/02.jpg",
      "url": "https://www.pinterest.com/pin/891290582491149466/",
      "x": 1082,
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
      "x": 277,
      "y": 581,
      "w": 54,
      "h": 58
    },
    {
      "id": "img-12",
      "n": 12,
      "src": "research/images/12.jpg",
      "url": "https://hub.jhu.edu/2021/07/07/handwriting-more-effectively-teaches-reading-skills-brenda-rapp/",
      "x": 288,
      "y": 643,
      "w": 59,
      "h": 39
    },
    {
      "id": "img-13",
      "n": 13,
      "src": "research/images/13.jpg",
      "url": "https://www.pinterest.com/pin/1050746156802105249/",
      "x": 346,
      "y": 638,
      "w": 67,
      "h": 55
    },
    {
      "id": "img-14",
      "n": 14,
      "src": "research/images/14.jpg",
      "url": "https://libroediting.com/2014/10/15/how-to-use-spell-check-in-word-2007-2010/",
      "x": 479,
      "y": 580,
      "w": 111,
      "h": 115
    },
    {
      "id": "img-08",
      "n": 8,
      "src": "research/images/08.jpg",
      "url": "https://support.apple.com/guide/iphone/use-predictive-text-iphd4ea90231/ios",
      "x": 645,
      "y": 579,
      "w": 102,
      "h": 125
    },
    {
      "id": "img-07",
      "n": 7,
      "src": "research/images/07.jpg",
      "url": "https://support.apple.com/en-us/104995",
      "x": 714,
      "y": 559,
      "w": 83,
      "h": 101
    },
    {
      "id": "img-09",
      "n": 9,
      "src": "research/images/09.jpg",
      "url": "https://digiwonk.gadgethacks.com/how-to/type-faster-emails-with-predictive-text-for-gmail-chrome-0156004/",
      "x": 719,
      "y": 676,
      "w": 85,
      "h": 39
    },
    {
      "id": "img-10",
      "n": 10,
      "src": "research/images/10.jpg",
      "url": "https://www.theguardian.com/technology/2018/may/09/gmail-smart-compose-google-will-now-autocomplete-whole-emails",
      "x": 848,
      "y": 543,
      "w": 89,
      "h": 54
    },
    {
      "id": "img-15",
      "n": 15,
      "src": "research/images/15.jpg",
      "url": "https://workspaceupdates.googleblog.com/2019/04/gmail-smart-compose-personalization.html",
      "x": 873,
      "y": 604,
      "w": 109,
      "h": 57
    },
    {
      "id": "img-16",
      "n": 16,
      "src": "research/images/16.gif",
      "url": "https://www.pinterest.com/pin/25262447889795847/",
      "x": 864,
      "y": 687,
      "w": 67,
      "h": 45
    },
    {
      "id": "img-18",
      "n": 18,
      "src": "research/images/18.jpg",
      "url": "https://9to5google.com/2026/05/07/gmail-ai-inbox-android-ios/",
      "x": 1044,
      "y": 569,
      "w": 83,
      "h": 47
    },
    {
      "id": "img-17",
      "n": 17,
      "src": "research/images/17.jpg",
      "url": "https://www.grammarly.com/blog/product/transform-whole-sentences-clarity-suggestions/",
      "x": 1015,
      "y": 651,
      "w": 92,
      "h": 47
    },
    {
      "id": "img-21",
      "n": 21,
      "src": "research/images/21.jpg",
      "url": "https://www.autoresponder.ai/",
      "x": 1130,
      "y": 592,
      "w": 66,
      "h": 113
    },
    {
      "id": "img-19",
      "n": 19,
      "src": "research/images/19.jpg",
      "url": "https://spectrum.ieee.org/elon-musk-neuralink-advance-brains-ai",
      "x": 1244,
      "y": 585,
      "w": 85,
      "h": 63
    },
    {
      "id": "img-20",
      "n": 20,
      "src": "research/images/20.jpg",
      "url": "https://investingnews.com/invest-neuralink-stock/",
      "x": 1268,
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
      "id": "img-22",
      "n": 22,
      "src": "research/images/22.jpg",
      "url": "https://www.pinterest.com/pin/861102391262457750/",
      "x": 260,
      "y": 831.6528333333333,
      "w": 1120,
      "h": 40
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
      "id": "type-l0",
      "type": "text",
      "text": "L0:\naugmentation",
      "size": 19,
      "weight": 200,
      "align": "center",
      "x": 260,
      "y": 972,
      "w": 170,
      "h": 48,
      "url": ""
    },
    {
      "id": "type-l1",
      "type": "text",
      "text": "L1:\naugmentation",
      "size": 19,
      "weight": 300,
      "align": "center",
      "x": 450,
      "y": 972,
      "w": 170,
      "h": 48,
      "url": ""
    },
    {
      "id": "type-l2",
      "type": "text",
      "text": "L2:\naugmentation",
      "size": 19,
      "weight": 500,
      "align": "center",
      "x": 640,
      "y": 972,
      "w": 170,
      "h": 48,
      "url": ""
    },
    {
      "id": "type-l3",
      "type": "text",
      "text": "L3:\naugmentation",
      "size": 19,
      "weight": 700,
      "align": "center",
      "x": 830,
      "y": 972,
      "w": 170,
      "h": 48,
      "url": ""
    },
    {
      "id": "type-l4",
      "type": "text",
      "text": "L4:\naugmentation",
      "size": 19,
      "weight": 800,
      "align": "center",
      "x": 1020,
      "y": 972,
      "w": 170,
      "h": 48,
      "url": ""
    },
    {
      "id": "type-l5",
      "type": "text",
      "text": "L5:\naugmentation",
      "size": 19,
      "weight": 900,
      "align": "center",
      "x": 1210,
      "y": 972,
      "w": 170,
      "h": 48,
      "url": ""
    },
    {
      "id": "row-line-rule",
      "type": "swatches",
      "colors": [
        "#d9d9d9"
      ],
      "x": 40,
      "y": 1064,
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
      "y": 1108,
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
      "y": 1134,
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
      "x": 338,
      "y": 1108,
      "w": 15,
      "h": 100
    },
    {
      "id": "line-l1",
      "src": "research/images/line-l1.png",
      "url": "",
      "x": 526,
      "y": 1108,
      "w": 19,
      "h": 100
    },
    {
      "id": "line-l2",
      "src": "research/images/line-l2.png",
      "url": "",
      "x": 724,
      "y": 1108,
      "w": 1,
      "h": 100
    },
    {
      "id": "line-l3",
      "src": "research/images/line-l3.png",
      "url": "",
      "x": 909,
      "y": 1108,
      "w": 12,
      "h": 100
    },
    {
      "id": "line-l4",
      "src": "research/images/line-l4.png",
      "url": "",
      "x": 1099,
      "y": 1108,
      "w": 12,
      "h": 100
    },
    {
      "id": "line-l5",
      "src": "research/images/line-l5.png",
      "url": "",
      "x": 1256,
      "y": 1115,
      "w": 79,
      "h": 86
    },
    {
      "id": "circle-l0",
      "src": "research/images/circle-l0.png",
      "url": "",
      "x": 304,
      "y": 1248,
      "w": 82,
      "h": 84
    },
    {
      "id": "circle-l1",
      "src": "research/images/circle-l1.png",
      "url": "",
      "x": 497,
      "y": 1248,
      "w": 76,
      "h": 84
    },
    {
      "id": "circle-l2",
      "src": "research/images/circle-l2.png",
      "url": "",
      "x": 685,
      "y": 1248,
      "w": 80,
      "h": 84
    },
    {
      "id": "circle-l3",
      "src": "research/images/circle-l3.png",
      "url": "",
      "x": 875,
      "y": 1248,
      "w": 81,
      "h": 84
    },
    {
      "id": "circle-l4",
      "src": "research/images/circle-l4.png",
      "url": "",
      "x": 1065,
      "y": 1248,
      "w": 81,
      "h": 84
    },
    {
      "id": "circle-l5",
      "src": "research/images/circle-l5.png",
      "url": "",
      "x": 1253,
      "y": 1248,
      "w": 84,
      "h": 84
    }
  ]
};
