// The Visual research layout: where each item sits on the page.
// Made to match the Figma layout; adjust it in research.html?arrange,
// then click "Save layout.js" and replace this file.
// Coordinates are in pixels on a frame `width` wide, like a Figma frame.
// Items: images (src in research/images/, url = source link under it; empty src = grey placeholder),
// text (type "text": labels and type samples) and swatches (type "swatches": the colour strip).
window.RESEARCH_LAYOUT = {
  "width": 1440,
  "height": 1462,
  "items": [
    {
      "id": "chart",
      "src": "research/images/01.jpg",
      "url": "https://knightcolumbia.org/research/levels-of-autonomy-for-ai-agents",
      "x": 549,
      "y": 31,
      "w": 370,
      "h": 124
    },
    {
      "id": "col-author",
      "type": "text",
      "text": "Author",
      "size": 17,
      "weight": 400,
      "align": "center",
      "x": 242,
      "y": 261,
      "w": 180,
      "h": 24,
      "url": ""
    },
    {
      "id": "col-operator",
      "type": "text",
      "text": "Operator",
      "size": 17,
      "weight": 400,
      "align": "center",
      "x": 415,
      "y": 261,
      "w": 180,
      "h": 24,
      "url": ""
    },
    {
      "id": "col-collaborator",
      "type": "text",
      "text": "Collaborator",
      "size": 17,
      "weight": 400,
      "align": "center",
      "x": 601,
      "y": 261,
      "w": 180,
      "h": 24,
      "url": ""
    },
    {
      "id": "col-consultant",
      "type": "text",
      "text": "Consultant",
      "size": 17,
      "weight": 400,
      "align": "center",
      "x": 765,
      "y": 261,
      "w": 180,
      "h": 24,
      "url": ""
    },
    {
      "id": "col-approver",
      "type": "text",
      "text": "Approver",
      "size": 17,
      "weight": 400,
      "align": "center",
      "x": 934,
      "y": 261,
      "w": 180,
      "h": 24,
      "url": ""
    },
    {
      "id": "col-observer",
      "type": "text",
      "text": "Observer",
      "size": 17,
      "weight": 400,
      "align": "center",
      "x": 1104,
      "y": 261,
      "w": 180,
      "h": 24,
      "url": ""
    },
    {
      "id": "row-physical",
      "type": "text",
      "text": "Physical",
      "size": 17,
      "weight": 400,
      "x": 75,
      "y": 327,
      "w": 220,
      "h": 24,
      "url": ""
    },
    {
      "id": "row-assumptions",
      "type": "text",
      "text": "Assumptions and control",
      "size": 17,
      "weight": 400,
      "x": 75,
      "y": 721,
      "w": 140,
      "h": 48,
      "url": ""
    },
    {
      "id": "row-color",
      "type": "text",
      "text": "Color",
      "size": 17,
      "weight": 400,
      "x": 75,
      "y": 954,
      "w": 220,
      "h": 24,
      "url": ""
    },
    {
      "id": "row-typography",
      "type": "text",
      "text": "Typography",
      "size": 17,
      "weight": 400,
      "x": 75,
      "y": 1067,
      "w": 220,
      "h": 24,
      "url": ""
    },
    {
      "id": "row-line",
      "type": "text",
      "text": "Line\nConsider precision versus freedom on keyboard.",
      "size": 17,
      "weight": 400,
      "x": 75,
      "y": 1244,
      "w": 220,
      "h": 70,
      "url": ""
    },
    {
      "id": "img-23",
      "src": "research/images/23.jpg",
      "url": "https://cehs.unl.edu/tlte/elementary-education-and-special-education-k-6/",
      "x": 235,
      "y": 331,
      "w": 166,
      "h": 93
    },
    {
      "id": "img-03",
      "src": "research/images/03.jpg",
      "url": "https://www.simplyspecialed.com/using-switches-in-special-ed/",
      "x": 463,
      "y": 373,
      "w": 177,
      "h": 133
    },
    {
      "id": "img-04",
      "src": "research/images/04.jpg",
      "url": "https://www.simplyspecialed.com/using-switches-in-special-ed/",
      "x": 419,
      "y": 316,
      "w": 100,
      "h": 60
    },
    {
      "id": "img-25",
      "src": "research/images/25.jpg",
      "url": "https://www.youtube.com/watch?v=J4cj6r2QrHM",
      "x": 634,
      "y": 451,
      "w": 142,
      "h": 80
    },
    {
      "id": "img-05",
      "src": "research/images/05.jpg",
      "url": "https://www.pinterest.com/pin/849069336012537583/",
      "x": 658,
      "y": 325,
      "w": 153,
      "h": 62
    },
    {
      "id": "img-24",
      "src": "research/images/24.jpg",
      "url": "https://www.setbc.org/resources/eye-gaze-technology/",
      "x": 784,
      "y": 369,
      "w": 142,
      "h": 104
    },
    {
      "id": "img-02",
      "src": "research/images/02.jpg",
      "url": "https://www.pinterest.com/pin/891290582491149466/",
      "x": 1083,
      "y": 331,
      "w": 142,
      "h": 93
    },
    {
      "id": "img-06",
      "src": "research/images/06.jpg",
      "url": "https://3divi.ai/news/tpost/what-is-face-recognition-how-it-works",
      "x": 1001,
      "y": 402,
      "w": 126,
      "h": 93
    },
    {
      "id": "img-11",
      "src": "research/images/11.jpg",
      "url": "https://www.pinterest.com/pin/467037423873368136/",
      "x": 228,
      "y": 628,
      "w": 60,
      "h": 66
    },
    {
      "id": "img-12",
      "src": "research/images/12.jpg",
      "url": "https://hub.jhu.edu/2021/07/07/handwriting-more-effectively-teaches-reading-skills-brenda-rapp/",
      "x": 237,
      "y": 701,
      "w": 69,
      "h": 47
    },
    {
      "id": "img-13",
      "src": "research/images/13.jpg",
      "url": "https://www.pinterest.com/pin/1050746156802105249/",
      "x": 306,
      "y": 692,
      "w": 82,
      "h": 69
    },
    {
      "id": "img-14",
      "src": "research/images/14.jpg",
      "url": "https://libroediting.com/2014/10/15/how-to-use-spell-check-in-word-2007-2010/",
      "x": 439,
      "y": 661,
      "w": 133,
      "h": 135
    },
    {
      "id": "img-08",
      "src": "research/images/08.jpg",
      "url": "https://support.apple.com/guide/iphone/use-predictive-text-iphd4ea90231/ios",
      "x": 616,
      "y": 646,
      "w": 69,
      "h": 146
    },
    {
      "id": "img-07",
      "src": "research/images/07.jpg",
      "url": "https://support.apple.com/en-us/104995",
      "x": 704,
      "y": 619,
      "w": 78,
      "h": 120
    },
    {
      "id": "img-10",
      "src": "research/images/10.jpg",
      "url": "https://www.theguardian.com/technology/2018/may/09/gmail-smart-compose-google-will-now-autocomplete-whole-emails",
      "x": 791,
      "y": 606,
      "w": 93,
      "h": 53
    },
    {
      "id": "img-15",
      "src": "research/images/15.jpg",
      "url": "https://workspaceupdates.googleblog.com/2019/04/gmail-smart-compose-personalization.html",
      "x": 791,
      "y": 670,
      "w": 146,
      "h": 69
    },
    {
      "id": "img-09",
      "src": "research/images/09.jpg",
      "url": "https://digiwonk.gadgethacks.com/how-to/type-faster-emails-with-predictive-text-for-gmail-chrome-0156004/",
      "x": 702,
      "y": 759,
      "w": 102,
      "h": 47
    },
    {
      "id": "img-16",
      "src": "research/images/16.gif",
      "url": "https://www.pinterest.com/pin/25262447889795847/",
      "x": 795,
      "y": 770,
      "w": 82,
      "h": 51
    },
    {
      "id": "img-18",
      "src": "research/images/18.jpg",
      "url": "https://9to5google.com/2026/05/07/gmail-ai-inbox-android-ios/",
      "x": 917,
      "y": 632,
      "w": 97,
      "h": 60
    },
    {
      "id": "img-17",
      "src": "research/images/17.jpg",
      "url": "https://www.grammarly.com/blog/product/transform-whole-sentences-clarity-suggestions/",
      "x": 886,
      "y": 734,
      "w": 106,
      "h": 53
    },
    {
      "id": "img-21",
      "src": "research/images/21.jpg",
      "url": "https://www.autoresponder.ai/",
      "x": 1021,
      "y": 661,
      "w": 78,
      "h": 135
    },
    {
      "id": "img-19",
      "src": "research/images/19.jpg",
      "url": "https://spectrum.ieee.org/elon-musk-neuralink-advance-brains-ai",
      "x": 1174,
      "y": 663,
      "w": 102,
      "h": 75
    },
    {
      "id": "img-20",
      "src": "research/images/20.jpg",
      "url": "https://investingnews.com/invest-neuralink-stock/",
      "x": 1201,
      "y": 726,
      "w": 95,
      "h": 62
    },
    {
      "id": "img-22",
      "src": "research/images/22.jpg",
      "url": "https://www.pinterest.com/pin/861102391262457750/",
      "x": 354,
      "y": 944,
      "w": 1010,
      "h": 42
    },
    {
      "id": "type-l0",
      "type": "text",
      "text": "L0:\naugmentation",
      "size": 22,
      "weight": 200,
      "x": 310,
      "y": 1061,
      "w": 190,
      "h": 56,
      "url": ""
    },
    {
      "id": "type-l1",
      "type": "text",
      "text": "L1:\naugmentation",
      "size": 22,
      "weight": 300,
      "x": 492,
      "y": 1061,
      "w": 190,
      "h": 56,
      "url": ""
    },
    {
      "id": "type-l2",
      "type": "text",
      "text": "L2:\naugmentation",
      "size": 22,
      "weight": 500,
      "x": 640,
      "y": 1061,
      "w": 190,
      "h": 56,
      "url": ""
    },
    {
      "id": "type-l3",
      "type": "text",
      "text": "L3:\naugmentation",
      "size": 22,
      "weight": 700,
      "x": 829,
      "y": 1061,
      "w": 190,
      "h": 56,
      "url": ""
    },
    {
      "id": "type-l4",
      "type": "text",
      "text": "L4:\naugmentation",
      "size": 22,
      "weight": 800,
      "x": 1008,
      "y": 1061,
      "w": 190,
      "h": 56,
      "url": ""
    },
    {
      "id": "type-l5",
      "type": "text",
      "text": "L5:\naugmentation",
      "size": 22,
      "weight": 900,
      "x": 1190,
      "y": 1061,
      "w": 190,
      "h": 56,
      "url": ""
    }
  ]
};
