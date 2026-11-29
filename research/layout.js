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
  "height": 1403,
  "captions": "number",
  "title": "Visual research",
  "intro": "One or two lines about what this research collects and why.",
  "items": [
    {
      "id": "img-01",
      "n": 1,
      "src": "research/images/01-bar.jpg",
      "url": "https://knightcolumbia.org/research/levels-of-autonomy-for-ai-agents",
      "x": 375,
      "y": 36,
      "w": 740,
      "h": 47,
      "caption": "url",
      "captionAlign": "center"
    },
    {
      "id": "header-band",
      "type": "swatches",
      "colors": [
        "#d9d9d9"
      ],
      "x": 225,
      "y": 196,
      "w": 1049,
      "h": 76,
      "url": ""
    },
    {
      "id": "header-user-as",
      "type": "text",
      "text": "User as...",
      "size": 13,
      "weight": 700,
      "align": "left",
      "x": 320,
      "y": 211,
      "w": 192,
      "h": 16,
      "url": ""
    },
    {
      "id": "col-author",
      "type": "text",
      "text": "Author",
      "size": 13,
      "weight": 400,
      "align": "left",
      "x": 320,
      "y": 242,
      "w": 160,
      "h": 16,
      "url": ""
    },
    {
      "id": "col-operator",
      "type": "text",
      "text": "Operator",
      "size": 13,
      "weight": 400,
      "align": "left",
      "x": 491,
      "y": 242,
      "w": 160,
      "h": 16,
      "url": ""
    },
    {
      "id": "col-collaborator",
      "type": "text",
      "text": "Collaborator",
      "size": 13,
      "weight": 400,
      "align": "left",
      "x": 660,
      "y": 242,
      "w": 160,
      "h": 16,
      "url": ""
    },
    {
      "id": "col-consultant",
      "type": "text",
      "text": "Consultant",
      "size": 13,
      "weight": 400,
      "align": "left",
      "x": 830,
      "y": 242,
      "w": 160,
      "h": 16,
      "url": ""
    },
    {
      "id": "col-approver",
      "type": "text",
      "text": "Approver",
      "size": 13,
      "weight": 400,
      "align": "left",
      "x": 999,
      "y": 242,
      "w": 160,
      "h": 16,
      "url": ""
    },
    {
      "id": "col-observer",
      "type": "text",
      "text": "Observer",
      "size": 13,
      "weight": 400,
      "align": "left",
      "x": 1170,
      "y": 245,
      "w": 160,
      "h": 16,
      "url": ""
    },
    {
      "id": "row-physical",
      "type": "text",
      "text": "Physical",
      "size": 13,
      "weight": 400,
      "align": "center",
      "x": 8,
      "y": 314,
      "w": 205,
      "h": 16,
      "url": ""
    },
    {
      "id": "row-assumptions",
      "type": "text",
      "text": "Assumptions and Control",
      "size": 13,
      "weight": 400,
      "align": "center",
      "x": 8,
      "y": 702,
      "w": 205,
      "h": 16,
      "url": ""
    },
    {
      "id": "row-color",
      "type": "text",
      "text": "Color",
      "size": 13,
      "weight": 400,
      "align": "center",
      "x": 8,
      "y": 933,
      "w": 205,
      "h": 16,
      "url": ""
    },
    {
      "id": "row-typography",
      "type": "text",
      "text": "Typography",
      "size": 13,
      "weight": 400,
      "align": "center",
      "x": 8,
      "y": 1044,
      "w": 205,
      "h": 16,
      "url": ""
    },
    {
      "id": "row-line",
      "type": "text",
      "text": "Line and Shape",
      "size": 13,
      "weight": 400,
      "align": "left",
      "x": 92,
      "y": 1227,
      "w": 205,
      "h": 16,
      "url": ""
    },
    {
      "id": "row-line-note",
      "type": "text",
      "text": "Consider precision versus\nfreedom on keyboard.",
      "size": 9,
      "weight": 400,
      "align": "left",
      "x": 92,
      "y": 1240,
      "w": 205,
      "h": 22,
      "url": "",
      "style": "italic"
    },
    {
      "id": "img-23",
      "n": 23,
      "src": "research/images/23.jpg",
      "url": "https://cehs.unl.edu/tlte/elementary-education-and-special-education-k-6/",
      "x": 245,
      "y": 324,
      "w": 164,
      "h": 92
    },
    {
      "id": "img-04",
      "n": 4,
      "src": "research/images/04.jpg",
      "url": "https://www.simplyspecialed.com/using-switches-in-special-ed/",
      "x": 424,
      "y": 281,
      "w": 100,
      "h": 88
    },
    {
      "id": "img-03",
      "n": 3,
      "src": "research/images/03.jpg",
      "url": "https://www.simplyspecialed.com/using-switches-in-special-ed/",
      "x": 470,
      "y": 366,
      "w": 174,
      "h": 131
    },
    {
      "id": "img-05",
      "n": 5,
      "src": "research/images/05.jpg",
      "url": "https://www.pinterest.com/pin/849069336012537583/",
      "x": 662,
      "y": 318,
      "w": 154,
      "h": 63
    },
    {
      "id": "img-24",
      "n": 24,
      "src": "research/images/24.jpg",
      "url": "https://www.setbc.org/resources/eye-gaze-technology/",
      "x": 785,
      "y": 361,
      "w": 141,
      "h": 104
    },
    {
      "id": "img-25",
      "n": 25,
      "src": "research/images/25.jpg",
      "url": "https://www.youtube.com/watch?v=J4cj6r2QrHM",
      "x": 638,
      "y": 443,
      "w": 141,
      "h": 79
    },
    {
      "id": "img-02",
      "n": 2,
      "src": "research/images/02.jpg",
      "url": "https://www.pinterest.com/pin/891290582491149466/",
      "x": 1084,
      "y": 325,
      "w": 136,
      "h": 91
    },
    {
      "id": "img-06",
      "n": 6,
      "src": "research/images/06.jpg",
      "url": "https://3divi.ai/news/tpost/what-is-face-recognition-how-it-works",
      "x": 1002,
      "y": 395,
      "w": 123,
      "h": 92
    },
    {
      "id": "img-11",
      "n": 11,
      "src": "research/images/11.jpg",
      "url": "https://www.pinterest.com/pin/467037423873368136/",
      "x": 233,
      "y": 616,
      "w": 64,
      "h": 68
    },
    {
      "id": "img-12",
      "n": 12,
      "src": "research/images/12.jpg",
      "url": "https://hub.jhu.edu/2021/07/07/handwriting-more-effectively-teaches-reading-skills-brenda-rapp/",
      "x": 246,
      "y": 689,
      "w": 69,
      "h": 46
    },
    {
      "id": "img-13",
      "n": 13,
      "src": "research/images/13.jpg",
      "url": "https://www.pinterest.com/pin/1050746156802105249/",
      "x": 315,
      "y": 683,
      "w": 79,
      "h": 65
    },
    {
      "id": "img-14",
      "n": 14,
      "src": "research/images/14.jpg",
      "url": "https://libroediting.com/2014/10/15/how-to-use-spell-check-in-word-2007-2010/",
      "x": 445,
      "y": 651,
      "w": 131,
      "h": 135
    },
    {
      "id": "img-08",
      "n": 8,
      "src": "research/images/08.jpg",
      "url": "https://support.apple.com/guide/iphone/use-predictive-text-iphd4ea90231/ios",
      "x": 619,
      "y": 633,
      "w": 120,
      "h": 147
    },
    {
      "id": "img-07",
      "n": 7,
      "src": "research/images/07.jpg",
      "url": "https://support.apple.com/en-us/104995",
      "x": 700,
      "y": 610,
      "w": 97,
      "h": 119
    },
    {
      "id": "img-09",
      "n": 9,
      "src": "research/images/09.jpg",
      "url": "https://digiwonk.gadgethacks.com/how-to/type-faster-emails-with-predictive-text-for-gmail-chrome-0156004/",
      "x": 706,
      "y": 747,
      "w": 100,
      "h": 46
    },
    {
      "id": "img-10",
      "n": 10,
      "src": "research/images/10.jpg",
      "url": "https://www.theguardian.com/technology/2018/may/09/gmail-smart-compose-google-will-now-autocomplete-whole-emails",
      "x": 779,
      "y": 589,
      "w": 105,
      "h": 63
    },
    {
      "id": "img-15",
      "n": 15,
      "src": "research/images/15.jpg",
      "url": "https://workspaceupdates.googleblog.com/2019/04/gmail-smart-compose-personalization.html",
      "x": 808,
      "y": 661,
      "w": 128,
      "h": 67
    },
    {
      "id": "img-16",
      "n": 16,
      "src": "research/images/16.gif",
      "url": "https://www.pinterest.com/pin/25262447889795847/",
      "x": 798,
      "y": 758,
      "w": 79,
      "h": 53
    },
    {
      "id": "img-18",
      "n": 18,
      "src": "research/images/18.jpg",
      "url": "https://9to5google.com/2026/05/07/gmail-ai-inbox-android-ios/",
      "x": 919,
      "y": 625,
      "w": 97,
      "h": 55
    },
    {
      "id": "img-17",
      "n": 17,
      "src": "research/images/17.jpg",
      "url": "https://www.grammarly.com/blog/product/transform-whole-sentences-clarity-suggestions/",
      "x": 885,
      "y": 721,
      "w": 108,
      "h": 55
    },
    {
      "id": "img-21",
      "n": 21,
      "src": "research/images/21.jpg",
      "url": "https://www.autoresponder.ai/",
      "x": 1020,
      "y": 652,
      "w": 77,
      "h": 133
    },
    {
      "id": "img-19",
      "n": 19,
      "src": "research/images/19.jpg",
      "url": "https://spectrum.ieee.org/elon-musk-neuralink-advance-brains-ai",
      "x": 1171,
      "y": 653,
      "w": 100,
      "h": 74
    },
    {
      "id": "img-20",
      "n": 20,
      "src": "research/images/20.jpg",
      "url": "https://investingnews.com/invest-neuralink-stock/",
      "x": 1199,
      "y": 714,
      "w": 92,
      "h": 61
    },
    {
      "id": "img-22",
      "n": 22,
      "src": "research/images/22.jpg",
      "url": "https://www.pinterest.com/pin/861102391262457750/",
      "x": 364,
      "y": 921,
      "w": 997,
      "h": 41
    },
    {
      "id": "type-l0",
      "type": "text",
      "text": "L0:\naugmentation",
      "size": 15,
      "weight": 200,
      "align": "left",
      "x": 318,
      "y": 1038,
      "w": 167,
      "h": 38,
      "url": ""
    },
    {
      "id": "type-l1",
      "type": "text",
      "text": "L1:\naugmentation",
      "size": 15,
      "weight": 300,
      "align": "left",
      "x": 497,
      "y": 1038,
      "w": 167,
      "h": 38,
      "url": ""
    },
    {
      "id": "type-l2",
      "type": "text",
      "text": "L2:\naugmentation",
      "size": 15,
      "weight": 500,
      "align": "left",
      "x": 647,
      "y": 1038,
      "w": 167,
      "h": 38,
      "url": ""
    },
    {
      "id": "type-l3",
      "type": "text",
      "text": "L3:\naugmentation",
      "size": 15,
      "weight": 700,
      "align": "left",
      "x": 831,
      "y": 1038,
      "w": 167,
      "h": 38,
      "url": ""
    },
    {
      "id": "type-l4",
      "type": "text",
      "text": "L4:\naugmentation",
      "size": 15,
      "weight": 800,
      "align": "left",
      "x": 1008,
      "y": 1038,
      "w": 167,
      "h": 38,
      "url": ""
    },
    {
      "id": "type-l5",
      "type": "text",
      "text": "L5:\naugmentation",
      "size": 15,
      "weight": 900,
      "align": "left",
      "x": 1181,
      "y": 1033,
      "w": 167,
      "h": 38,
      "url": ""
    },
    {
      "id": "line-l0",
      "src": "research/images/line-l0.png",
      "url": "",
      "x": 357,
      "y": 1153,
      "w": 14,
      "h": 96
    },
    {
      "id": "line-l1",
      "src": "research/images/line-l1.png",
      "url": "",
      "x": 524,
      "y": 1147,
      "w": 18,
      "h": 97
    },
    {
      "id": "line-l2",
      "src": "research/images/line-l2.png",
      "url": "",
      "x": 691,
      "y": 1147,
      "w": 1,
      "h": 97
    },
    {
      "id": "line-l3",
      "src": "research/images/line-l3.png",
      "url": "",
      "x": 877,
      "y": 1133,
      "w": 12,
      "h": 96
    },
    {
      "id": "line-l4",
      "src": "research/images/line-l4.png",
      "url": "",
      "x": 1044,
      "y": 1129,
      "w": 12,
      "h": 100
    },
    {
      "id": "line-l5",
      "src": "research/images/line-l5.png",
      "url": "",
      "x": 1190,
      "y": 1134,
      "w": 82,
      "h": 90
    },
    {
      "id": "circle-l0",
      "src": "research/images/circle-l0.png",
      "url": "",
      "x": 324,
      "y": 1279,
      "w": 85,
      "h": 87
    },
    {
      "id": "circle-l1",
      "src": "research/images/circle-l1.png",
      "url": "",
      "x": 518,
      "y": 1288,
      "w": 61,
      "h": 68
    },
    {
      "id": "circle-l2",
      "src": "research/images/circle-l2.png",
      "url": "",
      "x": 671,
      "y": 1289,
      "w": 64,
      "h": 67
    },
    {
      "id": "circle-l3",
      "src": "research/images/circle-l3.png",
      "url": "",
      "x": 849,
      "y": 1280,
      "w": 82,
      "h": 85
    },
    {
      "id": "circle-l4",
      "src": "research/images/circle-l4.png",
      "url": "",
      "x": 1017,
      "y": 1280,
      "w": 82,
      "h": 85
    },
    {
      "id": "circle-l5",
      "src": "research/images/circle-l5.png",
      "url": "",
      "x": 1191,
      "y": 1281,
      "w": 85,
      "h": 85
    }
  ]
};
