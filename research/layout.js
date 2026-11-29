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
  "height": 1817,
  "captions": "number",
  "items": [
    {
      "id": "img-01",
      "n": 1,
      "src": "research/images/01.jpg",
      "url": "https://knightcolumbia.org/research/levels-of-autonomy-for-ai-agents",
      "x": 440,
      "y": 0,
      "w": 560,
      "h": 188
    },
    {
      "id": "col-author",
      "type": "text",
      "text": "Author",
      "size": 15,
      "weight": 500,
      "align": "center",
      "x": 260,
      "y": 278,
      "w": 166,
      "h": 24,
      "url": ""
    },
    {
      "id": "col-operator",
      "type": "text",
      "text": "Operator",
      "size": 15,
      "weight": 500,
      "align": "center",
      "x": 450,
      "y": 278,
      "w": 166,
      "h": 24,
      "url": ""
    },
    {
      "id": "col-collaborator",
      "type": "text",
      "text": "Collaborator",
      "size": 15,
      "weight": 500,
      "align": "center",
      "x": 640,
      "y": 278,
      "w": 166,
      "h": 24,
      "url": ""
    },
    {
      "id": "col-consultant",
      "type": "text",
      "text": "Consultant",
      "size": 15,
      "weight": 500,
      "align": "center",
      "x": 830,
      "y": 278,
      "w": 166,
      "h": 24,
      "url": ""
    },
    {
      "id": "col-approver",
      "type": "text",
      "text": "Approver",
      "size": 15,
      "weight": 500,
      "align": "center",
      "x": 1020,
      "y": 278,
      "w": 166,
      "h": 24,
      "url": ""
    },
    {
      "id": "col-observer",
      "type": "text",
      "text": "Observer",
      "size": 15,
      "weight": 500,
      "align": "center",
      "x": 1210,
      "y": 278,
      "w": 166,
      "h": 24,
      "url": ""
    },
    {
      "id": "row-physical-rule",
      "type": "swatches",
      "colors": [
        "#d9d9d9"
      ],
      "x": 40,
      "y": 322,
      "w": 1360,
      "h": 1,
      "url": ""
    },
    {
      "id": "row-physical",
      "type": "text",
      "text": "Physical",
      "size": 17,
      "weight": 400,
      "align": "left",
      "x": 40,
      "y": 350,
      "w": 180,
      "h": 48,
      "url": ""
    },
    {
      "id": "img-23",
      "n": 23,
      "src": "research/images/23.jpg",
      "url": "https://cehs.unl.edu/tlte/elementary-education-and-special-education-k-6/",
      "x": 260,
      "y": 350,
      "w": 166,
      "h": 93
    },
    {
      "id": "img-04",
      "n": 4,
      "src": "research/images/04.jpg",
      "url": "https://www.simplyspecialed.com/using-switches-in-special-ed/",
      "x": 450,
      "y": 350,
      "w": 166,
      "h": 147
    },
    {
      "id": "img-03",
      "n": 3,
      "src": "research/images/03.jpg",
      "url": "https://www.simplyspecialed.com/using-switches-in-special-ed/",
      "x": 450,
      "y": 537,
      "w": 166,
      "h": 124
    },
    {
      "id": "img-05",
      "n": 5,
      "src": "research/images/05.jpg",
      "url": "https://www.pinterest.com/pin/849069336012537583/",
      "x": 640,
      "y": 350,
      "w": 166,
      "h": 69
    },
    {
      "id": "img-25",
      "n": 25,
      "src": "research/images/25.jpg",
      "url": "https://www.youtube.com/watch?v=J4cj6r2QrHM",
      "x": 640,
      "y": 459,
      "w": 166,
      "h": 93
    },
    {
      "id": "img-24",
      "n": 24,
      "src": "research/images/24.jpg",
      "url": "https://www.setbc.org/resources/eye-gaze-technology/",
      "x": 830,
      "y": 350,
      "w": 166,
      "h": 122
    },
    {
      "id": "img-06",
      "n": 6,
      "src": "research/images/06.jpg",
      "url": "https://3divi.ai/news/tpost/what-is-face-recognition-how-it-works",
      "x": 1020,
      "y": 350,
      "w": 166,
      "h": 124
    },
    {
      "id": "img-02",
      "n": 2,
      "src": "research/images/02.jpg",
      "url": "https://www.pinterest.com/pin/891290582491149466/",
      "x": 1020,
      "y": 514,
      "w": 166,
      "h": 111
    },
    {
      "id": "row-assumptions-rule",
      "type": "swatches",
      "colors": [
        "#d9d9d9"
      ],
      "x": 40,
      "y": 717.7957746478874,
      "w": 1360,
      "h": 1,
      "url": ""
    },
    {
      "id": "row-assumptions",
      "type": "text",
      "text": "Assumptions and control",
      "size": 17,
      "weight": 400,
      "align": "left",
      "x": 40,
      "y": 745.7957746478874,
      "w": 180,
      "h": 48,
      "url": ""
    },
    {
      "id": "img-11",
      "n": 11,
      "src": "research/images/11.jpg",
      "url": "https://www.pinterest.com/pin/467037423873368136/",
      "x": 260,
      "y": 746,
      "w": 166,
      "h": 177
    },
    {
      "id": "img-12",
      "n": 12,
      "src": "research/images/12.jpg",
      "url": "https://hub.jhu.edu/2021/07/07/handwriting-more-effectively-teaches-reading-skills-brenda-rapp/",
      "x": 260,
      "y": 963,
      "w": 166,
      "h": 111
    },
    {
      "id": "img-13",
      "n": 13,
      "src": "research/images/13.jpg",
      "url": "https://www.pinterest.com/pin/1050746156802105249/",
      "x": 260,
      "y": 1114,
      "w": 166,
      "h": 136
    },
    {
      "id": "img-14",
      "n": 14,
      "src": "research/images/14.jpg",
      "url": "https://libroediting.com/2014/10/15/how-to-use-spell-check-in-word-2007-2010/",
      "x": 450,
      "y": 746,
      "w": 166,
      "h": 171
    },
    {
      "id": "img-07",
      "n": 7,
      "src": "research/images/07.jpg",
      "url": "https://support.apple.com/en-us/104995",
      "x": 640,
      "y": 746,
      "w": 166,
      "h": 204
    },
    {
      "id": "img-08",
      "n": 8,
      "src": "research/images/08.jpg",
      "url": "https://support.apple.com/guide/iphone/use-predictive-text-iphd4ea90231/ios",
      "x": 640,
      "y": 990,
      "w": 166,
      "h": 204
    },
    {
      "id": "img-09",
      "n": 9,
      "src": "research/images/09.jpg",
      "url": "https://digiwonk.gadgethacks.com/how-to/type-faster-emails-with-predictive-text-for-gmail-chrome-0156004/",
      "x": 640,
      "y": 1233,
      "w": 166,
      "h": 77
    },
    {
      "id": "img-10",
      "n": 10,
      "src": "research/images/10.jpg",
      "url": "https://www.theguardian.com/technology/2018/may/09/gmail-smart-compose-google-will-now-autocomplete-whole-emails",
      "x": 830,
      "y": 746,
      "w": 166,
      "h": 100
    },
    {
      "id": "img-15",
      "n": 15,
      "src": "research/images/15.jpg",
      "url": "https://workspaceupdates.googleblog.com/2019/04/gmail-smart-compose-personalization.html",
      "x": 830,
      "y": 885,
      "w": 166,
      "h": 87
    },
    {
      "id": "img-16",
      "n": 16,
      "src": "research/images/16.gif",
      "url": "https://www.pinterest.com/pin/25262447889795847/",
      "x": 830,
      "y": 1013,
      "w": 166,
      "h": 111
    },
    {
      "id": "img-17",
      "n": 17,
      "src": "research/images/17.jpg",
      "url": "https://www.grammarly.com/blog/product/transform-whole-sentences-clarity-suggestions/",
      "x": 1020,
      "y": 746,
      "w": 166,
      "h": 86
    },
    {
      "id": "img-18",
      "n": 18,
      "src": "research/images/18.jpg",
      "url": "https://9to5google.com/2026/05/07/gmail-ai-inbox-android-ios/",
      "x": 1020,
      "y": 871,
      "w": 166,
      "h": 93
    },
    {
      "id": "img-21",
      "n": 21,
      "src": "research/images/21.jpg",
      "url": "https://www.autoresponder.ai/",
      "x": 1043,
      "y": 1005,
      "w": 121,
      "h": 210
    },
    {
      "id": "img-19",
      "n": 19,
      "src": "research/images/19.jpg",
      "url": "https://spectrum.ieee.org/elon-musk-neuralink-advance-brains-ai",
      "x": 1210,
      "y": 746,
      "w": 166,
      "h": 124
    },
    {
      "id": "img-20",
      "n": 20,
      "src": "research/images/20.jpg",
      "url": "https://investingnews.com/invest-neuralink-stock/",
      "x": 1210,
      "y": 910,
      "w": 166,
      "h": 111
    },
    {
      "id": "row-color-rule",
      "type": "swatches",
      "colors": [
        "#d9d9d9"
      ],
      "x": 40,
      "y": 1366.8297482680694,
      "w": 1360,
      "h": 1,
      "url": ""
    },
    {
      "id": "row-color",
      "type": "text",
      "text": "Color",
      "size": 17,
      "weight": 400,
      "align": "left",
      "x": 40,
      "y": 1394.8297482680694,
      "w": 180,
      "h": 24,
      "url": ""
    },
    {
      "id": "img-22",
      "n": 22,
      "src": "research/images/22.jpg",
      "url": "https://www.pinterest.com/pin/861102391262457750/",
      "x": 260,
      "y": 1394.8297482680694,
      "w": 1116,
      "h": 48
    },
    {
      "id": "row-typography-rule",
      "type": "swatches",
      "colors": [
        "#d9d9d9"
      ],
      "x": 40,
      "y": 1498.8297482680694,
      "w": 1360,
      "h": 1,
      "url": ""
    },
    {
      "id": "row-typography",
      "type": "text",
      "text": "Typography",
      "size": 17,
      "weight": 400,
      "align": "left",
      "x": 40,
      "y": 1526.8297482680694,
      "w": 180,
      "h": 24,
      "url": ""
    },
    {
      "id": "type-l0",
      "type": "text",
      "text": "L0:\naugmentation",
      "size": 22,
      "weight": 200,
      "align": "center",
      "x": 260,
      "y": 1526.8297482680694,
      "w": 166,
      "h": 56,
      "url": ""
    },
    {
      "id": "type-l1",
      "type": "text",
      "text": "L1:\naugmentation",
      "size": 22,
      "weight": 300,
      "align": "center",
      "x": 450,
      "y": 1526.8297482680694,
      "w": 166,
      "h": 56,
      "url": ""
    },
    {
      "id": "type-l2",
      "type": "text",
      "text": "L2:\naugmentation",
      "size": 22,
      "weight": 500,
      "align": "center",
      "x": 640,
      "y": 1526.8297482680694,
      "w": 166,
      "h": 56,
      "url": ""
    },
    {
      "id": "type-l3",
      "type": "text",
      "text": "L3:\naugmentation",
      "size": 22,
      "weight": 700,
      "align": "center",
      "x": 830,
      "y": 1526.8297482680694,
      "w": 166,
      "h": 56,
      "url": ""
    },
    {
      "id": "type-l4",
      "type": "text",
      "text": "L4:\naugmentation",
      "size": 22,
      "weight": 800,
      "align": "center",
      "x": 1020,
      "y": 1526.8297482680694,
      "w": 166,
      "h": 56,
      "url": ""
    },
    {
      "id": "type-l5",
      "type": "text",
      "text": "L5:\naugmentation",
      "size": 22,
      "weight": 900,
      "align": "center",
      "x": 1210,
      "y": 1526.8297482680694,
      "w": 166,
      "h": 56,
      "url": ""
    },
    {
      "id": "row-line-rule",
      "type": "swatches",
      "colors": [
        "#d9d9d9"
      ],
      "x": 40,
      "y": 1638.8297482680694,
      "w": 1360,
      "h": 1,
      "url": ""
    },
    {
      "id": "row-line",
      "type": "text",
      "text": "Line\nConsider precision versus freedom on keyboard.",
      "size": 17,
      "weight": 400,
      "align": "left",
      "x": 40,
      "y": 1666.8297482680694,
      "w": 190,
      "h": 90,
      "url": ""
    }
  ]
};
