/* Lucide v0.468.0 · https://lucide.dev · subconjunto SVG sin carga externa.
ISC License

Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
*/
const vvIconosPanel=Object.freeze({
 "house": "<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\" /><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" />",
 "list-todo": "<rect x=\"3\" y=\"5\" width=\"6\" height=\"6\" rx=\"1\" /><path d=\"m3 17 2 2 4-4\" /><path d=\"M13 6h8\" /><path d=\"M13 12h8\" /><path d=\"M13 18h8\" />",
 "hand": "<path d=\"M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2\" /><path d=\"M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2\" /><path d=\"M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8\" /><path d=\"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15\" />",
 "calendar-days": "<path d=\"M8 2v4\" /><path d=\"M16 2v4\" /><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\" /><path d=\"M3 10h18\" /><path d=\"M8 14h.01\" /><path d=\"M12 14h.01\" /><path d=\"M16 14h.01\" /><path d=\"M8 18h.01\" /><path d=\"M12 18h.01\" /><path d=\"M16 18h.01\" />",
 "files": "<path d=\"M20 7h-3a2 2 0 0 1-2-2V2\" /><path d=\"M9 18a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h7l4 4v10a2 2 0 0 1-2 2Z\" /><path d=\"M3 7.6v12.8A1.6 1.6 0 0 0 4.6 22h9.8\" />",
 "package": "<path d=\"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z\" /><path d=\"M12 22V12\" /><path d=\"m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7\" /><path d=\"m7.5 4.27 9 5.15\" />",
 "users-round": "<path d=\"M18 21a8 8 0 0 0-16 0\" /><circle cx=\"10\" cy=\"8\" r=\"5\" /><path d=\"M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3\" />",
 "menu": "<line x1=\"4\" x2=\"20\" y1=\"12\" y2=\"12\" /><line x1=\"4\" x2=\"20\" y1=\"6\" y2=\"6\" /><line x1=\"4\" x2=\"20\" y1=\"18\" y2=\"18\" />",
 "settings": "<path d=\"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z\" /><circle cx=\"12\" cy=\"12\" r=\"3\" />",
 "folder-open": "<path d=\"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2\" />",
 "wrench": "<path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z\" />",
 "circle-help": "<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3\" /><path d=\"M12 17h.01\" />",
 "notebook-pen": "<path d=\"M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4\" /><path d=\"M2 6h4\" /><path d=\"M2 10h4\" /><path d=\"M2 14h4\" /><path d=\"M2 18h4\" /><path d=\"M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z\" />",
 "timer": "<line x1=\"10\" x2=\"14\" y1=\"2\" y2=\"2\" /><line x1=\"12\" x2=\"15\" y1=\"14\" y2=\"11\" /><circle cx=\"12\" cy=\"14\" r=\"8\" />",
 "layout-dashboard": "<rect width=\"7\" height=\"9\" x=\"3\" y=\"3\" rx=\"1\" /><rect width=\"7\" height=\"5\" x=\"14\" y=\"3\" rx=\"1\" /><rect width=\"7\" height=\"9\" x=\"14\" y=\"12\" rx=\"1\" /><rect width=\"7\" height=\"5\" x=\"3\" y=\"16\" rx=\"1\" />",
 "calendar-range": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\" /><path d=\"M16 2v4\" /><path d=\"M3 10h18\" /><path d=\"M8 2v4\" /><path d=\"M17 14h-6\" /><path d=\"M13 18H7\" /><path d=\"M7 14h.01\" /><path d=\"M17 18h.01\" />",
 "calendar-clock": "<path d=\"M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5\" /><path d=\"M16 2v4\" /><path d=\"M8 2v4\" /><path d=\"M3 10h5\" /><path d=\"M17.5 17.5 16 16.3V14\" /><circle cx=\"16\" cy=\"16\" r=\"6\" />",
 "columns-3": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" /><path d=\"M9 3v18\" /><path d=\"M15 3v18\" />",
 "list": "<path d=\"M3 12h.01\" /><path d=\"M3 18h.01\" /><path d=\"M3 6h.01\" /><path d=\"M8 12h13\" /><path d=\"M8 18h13\" /><path d=\"M8 6h13\" />",
 "bird": "<path d=\"M16 7h.01\" /><path d=\"M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 20\" /><path d=\"m20 7 2 .5-2 .5\" /><path d=\"M10 18v3\" /><path d=\"M14 17.75V21\" /><path d=\"M7 18a6 6 0 0 0 3.84-10.61\" />",
 "map": "<path d=\"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z\" /><path d=\"M15 5.764v15\" /><path d=\"M9 3.236v15\" />",
 "clipboard-list": "<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\" /><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\" /><path d=\"M12 11h4\" /><path d=\"M12 16h4\" /><path d=\"M8 11h.01\" /><path d=\"M8 16h.01\" />",
 "chart-no-axes-column": "<line x1=\"18\" x2=\"18\" y1=\"20\" y2=\"10\" /><line x1=\"12\" x2=\"12\" y1=\"20\" y2=\"4\" /><line x1=\"6\" x2=\"6\" y1=\"20\" y2=\"14\" />",
 "history": "<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\" /><path d=\"M3 3v5h5\" /><path d=\"M12 7v5l4 2\" />",
 "link": "<path d=\"M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71\" /><path d=\"M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71\" />",
 "key-round": "<path d=\"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z\" /><circle cx=\"16.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\" />",
 "arrow-left": "<path d=\"m12 19-7-7 7-7\" /><path d=\"M19 12H5\" />",
 "arrow-right": "<path d=\"M5 12h14\" /><path d=\"m12 5 7 7-7 7\" />",
 "external-link": "<path d=\"M15 3h6v6\" /><path d=\"M10 14 21 3\" /><path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\" />",
 "chevron-left": "<path d=\"m15 18-6-6 6-6\" />",
 "chevron-right": "<path d=\"m9 18 6-6-6-6\" />",
 "plus": "<path d=\"M5 12h14\" /><path d=\"M12 5v14\" />",
 "x": "<path d=\"M18 6 6 18\" /><path d=\"m6 6 12 12\" />",
 "pencil": "<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\" /><path d=\"m15 5 4 4\" />",
 "save": "<path d=\"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z\" /><path d=\"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7\" /><path d=\"M7 3v4a1 1 0 0 0 1 1h7\" />",
 "check": "<path d=\"M20 6 9 17l-5-5\" />",
 "log-out": "<path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\" /><polyline points=\"16 17 21 12 16 7\" /><line x1=\"21\" x2=\"9\" y1=\"12\" y2=\"12\" />",
 "mail": "<rect width=\"20\" height=\"16\" x=\"2\" y=\"4\" rx=\"2\" /><path d=\"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7\" />",
 "palette": "<circle cx=\"13.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\" /><circle cx=\"17.5\" cy=\"10.5\" r=\".5\" fill=\"currentColor\" /><circle cx=\"8.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\" /><circle cx=\"6.5\" cy=\"12.5\" r=\".5\" fill=\"currentColor\" /><path d=\"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z\" />",
 "camera": "<path d=\"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z\" /><circle cx=\"12\" cy=\"13\" r=\"3\" />",
 "search": "<circle cx=\"11\" cy=\"11\" r=\"8\" /><path d=\"m21 21-4.3-4.3\" />",
 "trash-2": "<path d=\"M3 6h18\" /><path d=\"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6\" /><path d=\"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2\" /><line x1=\"10\" x2=\"10\" y1=\"11\" y2=\"17\" /><line x1=\"14\" x2=\"14\" y1=\"11\" y2=\"17\" />",
 "circle-plus": "<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"M8 12h8\" /><path d=\"M12 8v8\" />",
 "arrow-up-right": "<path d=\"M7 7h10v10\" /><path d=\"M7 17 17 7\" />",
 "copy": "<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\" /><path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\" />",
 "shield": "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" />",
 "handshake": "<path d=\"m11 17 2 2a1 1 0 1 0 3-3\" /><path d=\"m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4\" /><path d=\"m21 3 1 11h-2\" /><path d=\"M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3\" /><path d=\"M3 4h8\" />",
 "square-check": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" /><path d=\"m9 12 2 2 4-4\" />",
 "user": "<path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\" /><circle cx=\"12\" cy=\"7\" r=\"4\" />",
 "tags": "<path d=\"m15 5 6.3 6.3a2.4 2.4 0 0 1 0 3.4L17 19\" /><path d=\"M9.586 5.586A2 2 0 0 0 8.172 5H3a1 1 0 0 0-1 1v5.172a2 2 0 0 0 .586 1.414L8.29 18.29a2.426 2.426 0 0 0 3.42 0l3.58-3.58a2.426 2.426 0 0 0 0-3.42z\" /><circle cx=\"6.5\" cy=\"9.5\" r=\".5\" fill=\"currentColor\" />",
 "clipboard-check": "<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\" /><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\" /><path d=\"m9 14 2 2 4-4\" />",
 "file-text": "<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\" /><path d=\"M14 2v4a2 2 0 0 0 2 2h4\" /><path d=\"M10 9H8\" /><path d=\"M16 13H8\" /><path d=\"M16 17H8\" />",
 "chart-column": "<path d=\"M3 3v16a2 2 0 0 0 2 2h16\" /><path d=\"M18 17V9\" /><path d=\"M13 17V5\" /><path d=\"M8 17v-3\" />",
 "megaphone": "<path d=\"m3 11 18-5v12L3 14v-3z\" /><path d=\"M11.6 16.8a3 3 0 1 1-5.8-1.6\" />",
 "tree-deciduous": "<path d=\"M8 19a4 4 0 0 1-2.24-7.32A3.5 3.5 0 0 1 9 6.03V6a3 3 0 1 1 6 0v.04a3.5 3.5 0 0 1 3.24 5.65A4 4 0 0 1 16 19Z\" /><path d=\"M12 19v3\" />",
 "laptop": "<path d=\"M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16\" />",
 "heart": "<path d=\"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z\" />",
 "sprout": "<path d=\"M7 20h10\" /><path d=\"M10 20c5.5-2.5.8-6.4 3-10\" /><path d=\"M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z\" /><path d=\"M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z\" />",
 "target": "<circle cx=\"12\" cy=\"12\" r=\"10\" /><circle cx=\"12\" cy=\"12\" r=\"6\" /><circle cx=\"12\" cy=\"12\" r=\"2\" />",
 "layout-grid": "<rect width=\"7\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\" /><rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\" /><rect width=\"7\" height=\"7\" x=\"14\" y=\"14\" rx=\"1\" /><rect width=\"7\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\" />",
 "panel-top": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" /><path d=\"M3 9h18\" />",
 "chevrons-up-down": "<path d=\"m7 15 5 5 5-5\" /><path d=\"m7 9 5-5 5 5\" />",
 "eye": "<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\" /><circle cx=\"12\" cy=\"12\" r=\"3\" />",
 "globe": "<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\" /><path d=\"M2 12h20\" />",
 "monitor": "<rect width=\"20\" height=\"14\" x=\"2\" y=\"3\" rx=\"2\" /><line x1=\"8\" x2=\"16\" y1=\"21\" y2=\"21\" /><line x1=\"12\" x2=\"12\" y1=\"17\" y2=\"21\" />",
 "tablet": "<rect width=\"16\" height=\"20\" x=\"4\" y=\"2\" rx=\"2\" ry=\"2\" /><line x1=\"12\" x2=\"12.01\" y1=\"18\" y2=\"18\" />",
 "smartphone": "<rect width=\"14\" height=\"20\" x=\"5\" y=\"2\" rx=\"2\" ry=\"2\" /><path d=\"M12 18h.01\" />",
 "hourglass": "<path d=\"M5 22h14\" /><path d=\"M5 2h14\" /><path d=\"M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22\" /><path d=\"M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2\" />",
 "rotate-ccw": "<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\" /><path d=\"M3 3v5h5\" />",
 "download": "<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" /><polyline points=\"7 10 12 15 17 10\" /><line x1=\"12\" x2=\"12\" y1=\"15\" y2=\"3\" />",
 "upload": "<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" /><polyline points=\"17 8 12 3 7 8\" /><line x1=\"12\" x2=\"12\" y1=\"3\" y2=\"15\" />",
 "folder": "<path d=\"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z\" />",
 "cog": "<path d=\"M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z\" /><path d=\"M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z\" /><path d=\"M12 2v2\" /><path d=\"M12 22v-2\" /><path d=\"m17 20.66-1-1.73\" /><path d=\"M11 10.27 7 3.34\" /><path d=\"m20.66 17-1.73-1\" /><path d=\"m3.34 7 1.73 1\" /><path d=\"M14 12h8\" /><path d=\"M2 12h2\" /><path d=\"m20.66 7-1.73 1\" /><path d=\"m3.34 17 1.73-1\" /><path d=\"m17 3.34-1 1.73\" /><path d=\"m11 13.73-4 6.93\" />",
 "focus": "<circle cx=\"12\" cy=\"12\" r=\"3\" /><path d=\"M3 7V5a2 2 0 0 1 2-2h2\" /><path d=\"M17 3h2a2 2 0 0 1 2 2v2\" /><path d=\"M21 17v2a2 2 0 0 1-2 2h-2\" /><path d=\"M7 21H5a2 2 0 0 1-2-2v-2\" />",
 "moon": "<path d=\"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z\" />",
 "panel-left-close": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" /><path d=\"M9 3v18\" /><path d=\"m16 15-3-3 3-3\" />",
 "panel-left-open": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" /><path d=\"M9 3v18\" /><path d=\"m14 9 3 3-3 3\" />",
 "droplet": "<path d=\"M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z\" />",
 "list-checks": "<path d=\"m3 17 2 2 4-4\" /><path d=\"m3 7 2 2 4-4\" /><path d=\"M13 6h8\" /><path d=\"M13 12h8\" /><path d=\"M13 18h8\" />",
 "info": "<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"M12 16v-4\" /><path d=\"M12 8h.01\" />",
 "pause": "<rect x=\"14\" y=\"4\" width=\"4\" height=\"16\" rx=\"1\" /><rect x=\"6\" y=\"4\" width=\"4\" height=\"16\" rx=\"1\" />",
 "square": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" />",
 "play": "<polygon points=\"6 3 20 12 6 21 6 3\" />",
 "undo-2": "<path d=\"M9 14 4 9l5-5\" /><path d=\"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11\" />",
 "redo-2": "<path d=\"m15 14 5-5-5-5\" /><path d=\"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13\" />",
 "maximize": "<path d=\"M8 3H5a2 2 0 0 0-2 2v3\" /><path d=\"M21 8V5a2 2 0 0 0-2-2h-3\" /><path d=\"M3 16v3a2 2 0 0 0 2 2h3\" /><path d=\"M16 21h3a2 2 0 0 0 2-2v-3\" />",
 "move": "<path d=\"M12 2v20\" /><path d=\"m15 19-3 3-3-3\" /><path d=\"m19 9 3 3-3 3\" /><path d=\"M2 12h20\" /><path d=\"m5 9-3 3 3 3\" /><path d=\"m9 5 3-3 3 3\" />",
 "panel-bottom": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" /><path d=\"M3 15h18\" />",
 "ellipsis": "<circle cx=\"12\" cy=\"12\" r=\"1\" /><circle cx=\"19\" cy=\"12\" r=\"1\" /><circle cx=\"5\" cy=\"12\" r=\"1\" />",
 "ban": "<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"m4.9 4.9 14.2 14.2\" />",
 "compass": "<path d=\"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z\" /><circle cx=\"12\" cy=\"12\" r=\"10\" />"
});

// Una sola geometría visual; el SVG nunca aporta el nombre del control.
function vvIconoPanel(nombre){
 const dibujo=Object.hasOwn(vvIconosPanel,nombre)&&vvIconosPanel[nombre]
 if(!dibujo)return null
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
 const atributos={class:'vv-icono-panel',width:'18',height:'18',viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','stroke-width':'2','stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true',focusable:'false','data-icono':nombre}
 for(const [k,v] of Object.entries(atributos))svg.setAttribute(k,v)
 svg.innerHTML=dibujo
 return svg
}
const vvIconosRuta=Object.freeze({
 inicio:'house','mis-tareas':'list-todo',mio:'list-todo',porAsignar:'hand',calendario:'calendar-days',
 documentacion:'files',documentos:'files',inventario:'package',permisos:'users-round',equipo:'users-round',
 coordinacion:'users-round',misproyectos:'folder-open',proyectos:'folder-open','editar-pagina':'globe',controles:'clipboard-list',
 herramientas:'wrench',ayuda:'circle-help',notas:'notebook-pen',enfoque:'timer',configuracion:'settings',
 tablero:'columns-3',colectivo:'users-round',resumen:'layout-dashboard',semana:'calendar-days',mes:'calendar-range',
 lista:'list',gantt:'chart-no-axes-column',disponibilidad:'calendar-clock',avance:'chart-column',
 cuidados:'users-round',adminweb:'settings',memoria:'history',enlaces:'link',mapa:'map','ultimos-accesos':'history'
})
const vvIconosAccion=Object.freeze([
 [/^(Configura|Mi configuración)/i,'settings'],[/^(Volver|Atrás)/i,'arrow-left'],[/^(Menú|Mis vistas)/i,'menu'],
 [/^(Mi inicio|Inicio)$/i,'house'],[/^(Calendario|Suscribirme en Google Calendar)/i,'calendar-days'],
 [/^((Guardar|No se guardó)(\s|$)|Guardado$)/i,'save'],[/^Guardar contraseña/i,'key-round'],
 [/^(Contraseña|Cambiar contraseña)/i,'key-round'],[/^(Editar|Renombrar)/i,'pencil'],
 [/^(Buscar|Filtrar)/i,'search'],[/^(Cerrar sesión|Salir)$/i,'log-out'],[/^(Cerrar|Cancelar)$/i,'x'],
 [/^(Ver|Vista) previa/i,'eye'],[/^(Crear|Nueva|Nuevo|Añadir|Agregar)(\s|$)/i,'plus'],
 [/^(Aprobar|Confirmar|Completar)(\s|$)/i,'check'],[/^(Eliminar|Borrar)(\s|$)/i,'trash-2'],
 [/^Documentos/i,'files'],[/^Inventario/i,'package'],[/^Notas/i,'notebook-pen'],[/^Enfoque/i,'timer'],
 [/^Herramientas/i,'wrench'],[/^Ayuda/i,'circle-help'],[/^(Mis )?Proyectos$/i,'folder-open'],
 [/^Mis tareas/i,'list-todo'],[/^(Avisos por correo|Enviarme)/i,'mail'],[/^Apariencia/i,'palette'],
 [/^(Cambiar foto|Subir foto)/i,'camera'],[/^Hacer una copia/i,'copy'],[/^Abrir proyecto/i,'arrow-right']
])
const vvGlifosAccion=Object.freeze({
 '☰':'menu','📅':'calendar-days','🗓':'calendar-days','⚙':'settings','⌂':'house','🔑':'key-round','✉':'mail','🎨':'palette',
 '＋':'plus','➕':'plus','+':'plus','←':'arrow-left','→':'arrow-right','↗':'external-link','‹':'chevron-left','›':'chevron-right',
 '✕':'x','✖':'x','×':'x','✓':'check','✔':'check','✎':'pencil','💾':'save','🗑':'trash-2','👁':'eye','🌐':'globe',
 '📚':'files','⧉':'copy','🖥':'monitor','▭':'tablet','📱':'smartphone','⏻':'log-out','📷':'camera','⏳':'hourglass','⚠':'shield','🎯':'timer','🌙':'moon','▶':'play','↶':'undo-2','↷':'redo-2','↺':'rotate-ccw','✥':'move','⋯':'ellipsis','🚫':'ban','🌎':'globe','🧭':'compass','▁':'panel-bottom','？':'circle-help'
})
function vvRotularIcono(el,texto,icono,soloIcono=false){
 if(typeof texto!=='string'||!texto.trim())return el
 let limpio=texto.trim()
 // Solo rótulos de controles; no se modifica texto de documentos ni nombres de proyectos.
 const partes=limpio.split(/\s+/),ini=partes[0].replace(/\uFE0F/g,''),fin=partes.at(-1).replace(/\uFE0F/g,'')
 const inicio=vvGlifosAccion[ini],final=vvGlifosAccion[fin]
 if(inicio)limpio=partes.slice(1).join(' ')
 else if(final)limpio=partes.slice(0,-1).join(' ')
 const nombre=icono||inicio||final||vvIconosAccion.find(([r])=>r.test(limpio))?.[1]
 const svg=vvIconoPanel(nombre)
 if(!svg||!limpio)return el
 if(soloIcono){el.setAttribute('aria-label',limpio);el.replaceChildren(svg)}
 else {svg.classList.add('vv-icono-con-texto');el.replaceChildren(svg,document.createTextNode(limpio))}
 return el
}

const backend='',publishable=''
const demo=!backend,client=demo?null:supabase.createClient(backend,publishable,{auth:{persistSession:false,detectSessionInUrl:false}})
const el=id=>document.getElementById(id),root=el('screen'),msg=t=>el('msg').textContent=t
let user,view='Mi día',projects=[],acts=[],roles=[],tasks=[],photos=[],profile={},busy=false,timer
const sample={ana:'Ana · Coordinación',luz:'Luz · Edición',sol:'Sol · Voluntariado',leo:'Leo · Tarea específica'}
const fixture={projects:[{id:'p',nombre:'Parques Vivos · El Rodeo',objetivo:'Reconocer la biodiversidad del parque.'}],acts:[{id:'a',proyecto_id:'p',nombre:'Recorrido de biodiversidad',fecha:'2027-01-16',lugar:'Entrada del parque'},{id:'b',proyecto_id:'p',nombre:'Taller de semillas',fecha:'2027-01-23',lugar:'Jardín'}],roles:[{usuario:'ana',proyecto:'p',rol:'coordina'},{usuario:'luz',proyecto:'p',rol:'edita'}],photos:[{usuario:'sol',actividad:'a'}],tasks:[{id:'t',actividad:'b',usuario:'leo',tarea:'Preparar los materiales del taller',estado:'Pendiente'},{id:'s',actividad:'a',usuario:'ana',tarea:'Confirmar el recorrido',estado:'Aceptada'}],profiles:{}}
function add(p,tag,text='',cls=''){const e=document.createElement(tag);e.textContent=text;e.className=cls;p.append(e);return e}
function button(p,text,fn,cls=''){const b=add(p,'button',text,cls);if(!mapOnly)vvRotularIcono(b,text);b.type='button';b.onclick=()=>perform(fn);return b}
function input(p,label,value='',type='text'){const e=add(add(p,'label',label),type==='textarea'?'textarea':'input');if(type!=='textarea')e.type=type;e.value=value;e.required=true;return e}
function choose(p,label,opts){const e=add(add(p,'label',label),'select');for(const [id,name] of opts)add(e,'option',name).value=id;return e}
function section(title){const s=add(root,'section');add(s,'h3',title);return s}
async function perform(fn){if(busy)return;busy=true;try{await fn()}catch(e){console.warn('Operación rechazada');msg('No se completó la operación. Revisa la sesión, los permisos y los datos.')}finally{busy=false}}
async function result(q){const {data,error}=await q;if(error)throw error;return data}
const table=t=>client.from('vv_'+t),coord=id=>roles.some(r=>r.usuario===user&&r.proyecto===id&&r.rol==='coordina'),mayUpload=a=>coord(a.proyecto_id)||photos.some(f=>f.actividad===a.id&&f.usuario===user)
async function load(){
 if(demo){
 roles=fixture.roles.filter(r=>r.usuario===user||fixture.roles.some(z=>z.usuario===user&&z.rol==='coordina'&&z.proyecto===r.proyecto))
 projects=fixture.projects.filter(p=>roles.some(r=>r.usuario===user&&r.proyecto===p.id))
 const manages=id=>coord(fixture.acts.find(a=>a.id===id)?.proyecto_id)
 tasks=fixture.tasks.filter(t=>t.usuario===user||manages(t.actividad))
 photos=fixture.photos.filter(t=>t.usuario===user||manages(t.actividad))
 acts=fixture.acts.filter(a=>projects.some(p=>p.id===a.proyecto_id)||mayUpload(a)||tasks.some(t=>t.actividad===a.id))
 profile=fixture.profiles[user]||{nombre:sample[user].split(' ')[0]}
 }else{
 const rows=await Promise.all([result(table('miembros').select()),result(table('proyectos').select('id,nombre,objetivo,estado')),result(table('actividades').select('id,nombre,fecha,lugar,proyecto_id').order('fecha')),result(table('tareas').select()),result(table('fotografia').select()),result(table('perfiles').select().maybeSingle())])
 ;[roles,projects,acts,tasks,photos]=rows;profile=rows[5]||{}
 }
 if(mapOnly)await geoLoad();else await projectLoad();render()
}
const civicRows=[{"kind":"Sesión","name":"Primera sesión ordinaria","date":"2026-12-11","hour":"10:30","end":"12:00","status":"Realizada","place":"La Campana · Villa de Álvarez","note":"Se presentaron las leyes estatales de cambio climático y transición energética justa. Se habló del impuesto al carbono, del destino de los recursos y del ordenamiento de la laguna de Cuyutlán.","next":"Buscar la convocatoria del ordenamiento y confirmar el cierre antes de difundir una fecha.","agenda":"Instalación y quórum · Presentación de las dos leyes · Instrumentos económicos y sello estatal · Asuntos generales","decision":"IMADES y POLEA firmaron un memorando para trabajar en el reglamento de transición energética. Queda por documentar el destino de los recursos del impuesto al carbono.","id":"c0"},{"kind":"Sesión","name":"Sesión extraordinaria","date":"2026-12-11","hour":"12:00","end":"16:00","status":"Realizada","place":"La Campana · Villa de Álvarez","note":"Se presentó la estrategia Colima Azul y se aprobó crear una mesa técnica permanente de energía. Hubo un taller para el reglamento de transición energética justa.","next":"Confirmar cómo participará la sociedad civil en la mesa técnica y dónde se publicarán la estrategia y el borrador del reglamento.","agenda":"Estrategia Colima Azul · Mesa técnica de energía · Taller sobre el reglamento","decision":"Se aprobó por unanimidad crear la mesa técnica permanente de energía. El taller reunió aportaciones en cinco temas. Falta conocer el texto final del reglamento.","id":"c1"},{"kind":"Pregunta","name":"Laguna de Cuyutlán","note":"¿Dónde están la convocatoria, los mapas y la fecha exacta para opinar sobre el ordenamiento de la laguna?","next":"Se mencionó enero de 2027 como posible cierre. Falta el aviso oficial. No confundir con los foros sobre el área natural protegida.","status":"Para proponer","date":"","hour":"","end":"","place":"","id":"c2"},{"kind":"Pregunta","name":"Mesa técnica de energía","note":"¿La sociedad civil puede integrarse a la mesa técnica o asistir como invitada?","next":"Confirmar cupos, procedimiento y plazos aplicables antes de convocar a una selección.","status":"Para proponer","date":"","hour":"","end":"","place":"","id":"c3"},{"kind":"Pregunta","name":"Colima Azul","note":"¿Cuándo se publicará la estrategia completa y cómo podrán participar las comunidades de los humedales?","next":"Localizar el documento público y las vías para integrarse al grupo de trabajo.","status":"Para proponer","date":"","hour":"","end":"","place":"","id":"c4"},{"kind":"Pregunta","name":"Impuesto al carbono","note":"¿Qué proyectos recibieron recursos y cómo se comprobarán los beneficios ambientales?","next":"Pedir una relación de proyectos, montos ejercidos y resultados públicos.","status":"Para proponer","date":"","hour":"","end":"","place":"","id":"c5"}].map(x=>({...x,approved:true}))
function editCouncil(){
 if(!isGeneral())return
 const s=section('Consejo · agenda y preguntas públicas')
 add(s,'p','Transcribe solo información revisada. No pegues correos, nombres, folios ni vínculos privados. Revisa el permiso de publicación. Editar un registro lo devuelve a borrador.')
 add(s,'p','Los cambios son locales hasta recargar. Descarga la web actualizada para conservar la versión pública. Los borradores quedan fuera.')
 const list=add(s,'div'),edit=add(s,'div')
 function paint(){
 list.replaceChildren()
 button(list,'Añadir sesión',()=>openForm('Sesión'));button(list,'Añadir pregunta',()=>openForm('Pregunta'))
 button(list,'Descargar web pública actualizada',publishLibrary)
 for(const r of civicRows){
 const d=add(list,'details');add(d,'summary',[r.approved?'Publicable':'Borrador',r.date,r.name].filter(Boolean).join(' · '))
 add(d,'p',[r.status,r.hour,r.end,r.place,r.agenda,r.note,r.decision,r.parent,r.id,r.next,r.url].filter(Boolean).join(' · '))
 button(d,'Editar',()=>openForm(r.kind,r))
 button(d,r.approved?'Retirar de la exportación':'Aprobar para la web',async()=>{if(r.approved||await vvPreguntarEnPagina('¿Confirmas que revisaste el contenido, sus fuentes y el permiso para publicar sin datos personales?','Sí, aprobar','Aprobar para la web')){r.approved=!r.approved;paint()}})
 }
 }
 function openForm(kind,r={}){
 const session=kind==='Sesión'
 edit.replaceChildren();const f=add(edit,'form')
 add(f,'h3',kind)
 const name=input(f,session?'Nombre de la sesión':'Tema público',r.name||'')
 const states=session?['Confirmada','Realizada','Reprogramada','Cancelada']:['Para proponer','Recibida','Comentario','Seleccionada','Presentada','Respuesta parcial','Con respuesta','En seguimiento','Cerrada','Canalizada a otra instancia']
 const status=choose(f,'Estado',states.map(x=>[x,x]));status.value=r.status||states[0]
 const date=input(f,session?'Fecha confirmada':'Fecha de actualización',r.date||'','date')
 const hour=session?input(f,'Inicio en Colima',r.hour||'','time'):null,end=session?input(f,'Fin en Colima',r.end||'','time'):null
 const place=input(f,session?'Sede o modalidad pública':'Respuesta o devolución pública',r.place||'','textarea');place.required=session
 const note=input(f,session?'Orden del día o resumen revisado':'Pregunta sin datos personales',r.note||'','textarea')
 const agenda=session?input(f,'Orden del día',r.agenda||'','textarea'):null,decision=session?input(f,'Decisiones y pendientes',r.decision||'','textarea'):null
 if(session)agenda.required=decision.required=false
 const parent=session?null:choose(f,'Conversación',[['','Nueva pregunta'],...civicRows.filter(x=>x!==r&&x.kind==='Pregunta'&&x.id).map(x=>[x.id,x.id+' · '+x.note.slice(0,70)])])
 if(parent){parent.required=false;parent.value=r.parent||''}
 const next=input(f,'Siguiente paso',r.next||'','textarea')
 const url=input(f,'Fuente pública HTTPS, opcional',r.url||'','url');url.required=false;url.pattern='https://.+'
 const msg=add(f,'p')
 button(f,'Guardar borrador',()=>{if(!f.reportValidity())return;if(session&&end.value<=hour.value){msg.textContent='Revisa la hora de cierre.';return}
 if(!name.value.trim()||!note.value.trim()){msg.textContent='Completa el tema y el resumen.';return}
 let key=parent?.value,seen=new Set([r.id]);while(key){if(seen.has(key)){msg.textContent='Selecciona otra conversación.';return}seen.add(key);key=civicRows.find(x=>x.id===key)?.parent}
 Object.assign(r,{id:r.id||'h'+Date.now(),parent:parent?.value||'',agenda:agenda?.value||'',decision:decision?.value||'',kind,name:name.value.trim(),date:date.value,status:status.value,place:place.value.trim(),hour:hour?.value||'',end:end?.value||'',note:note.value.trim(),next:next.value.trim(),url:url.value.trim(),approved:false})
 if(!civicRows.includes(r))civicRows.unshift(r);edit.replaceChildren();paint();list.scrollIntoView()})
 button(f,'Cancelar',()=>edit.replaceChildren());f.onsubmit=e=>e.preventDefault();name.focus()
 }
 paint()
}

function render(){destroyVisualEditor();document.body.classList.remove('geo');
 root.replaceChildren();el('nav').replaceChildren();el('account').replaceChildren()
 el('heading').textContent='Hola, '+(profile.nombre||'equipo')
 el('mode').textContent=demo?'DIRECTORIO LOCAL':'MI CUENTA PRIVADA'
 if(demo){const pick=choose(el('account'),'Probar como',Object.entries(sample).filter(([id])=>mapOnly?!id.startsWith('v'):!['ciudad','rev'].includes(id)));pick.value=user;pick.onchange=()=>perform(async()=>{user=pick.value;cursor=stamp(0);period='Semana';focus='';pf=af=uf='';mapTab='Mapa';view=mapOnly?'Cartografía':'Mis proyectos';projectId='';panel='Resumen';await load()});msg('Nombres reales · No compartir. Los tiempos, actividades e indicadores son ejemplos. Los cambios se pierden al recargar. No ingreses información privada.')}
 else{msg('');button(el('account'),'Actualizar',load);button(el('account'),'Cerrar sesión',()=>location.reload())}
 if(mapOnly){if(mapTab==='Mapa')return portal();el('heading').textContent='Cartografía viva';button(el('nav'),'← Volver al mapa',()=>{mapTab='Mapa';render()});return geo()}
 const views=['Saberes compartidos','Mi día','Mi agenda','Mi tablero','Mis actividades','Mis tareas','Mi perfil']
 views.unshift('Mis proyectos')
 
 if(isGeneral())views.push('Consejo estatal','Co-coordinación');views.push('Mi espacio','Editor visual')
 if(!views.includes(view))view='Mi día'
 for(const v of views)button(el('nav'),v,()=>{if(v==='Mi tablero')pf=af=uf='';view=v;render()},view===v?'active':'')
 if(view==='Mi espacio')return vvMiEspacio();if(view==='Editor visual')return editorVisual();if(view==='Saberes compartidos')return library();if(view==='Mis proyectos')return projectHub();if(view==='Mi tablero'){carePanel();return board()}
 if(view==='Consejo estatal')return editCouncil();if(view==='Co-coordinación')return govPage();if(view==='Mi agenda')return agenda();if(view==='Mis constancias')return certificates();if(view==='Mi día'||view==='Mi tablero')carePanel();const mine=tasks.filter(t=>t.usuario===user).sort((a,b)=>a.fin.localeCompare(b.fin))
 if(view==='Mi día'||view==='Mis tareas'){
 const list=mine.filter(t=>view==='Mis tareas'||!['Lista','Declinada'].includes(t.estado))
 add(root,'h2',(view==='Mi día'?'Por resolver':'Mis tareas')+' · '+list.length)
 if(!list.length)add(root,'p','No tienes tareas en esta vista.')
 for(const t of list){
 const s=section(t.tarea),a=acts.find(a=>a.id===t.actividad);add(s,'small','Prioridad · '+(t.prioridad||'Media'));if(t.fin&&!['Lista','Declinada'].includes(t.estado))add(s,'p',(t.fin<stamp(0)?'Atrasada':t.fin===stamp(0)?'Hoy':'Próxima')+' · '+nice(t.fin),t.fin<stamp(0)?'late':'next')
 add(s,'p',[a?.nombre,a?.fecha].join(' · '));add(s,'span',t.estado,'badge')
 const row=add(s,'div','','line')
 for(const [text,status] of ({Pendiente:[['Aceptar','Aceptada'],['Declinar','Declinada']],Aceptada:[['Comenzar','En curso'],['Marcar lista','Lista']],Declinada:[['Reconsiderar','Pendiente']],Lista:[['Reabrir','En curso']],'En curso':[['Marcar lista','Lista']]})[t.estado]){
 button(row,text,async()=>{if(demo)t.estado=status;else await result(table('tareas').update({estado:status}).eq('id',t.id).select('id').single());await load()})}
 }}
 if(view==='Mi día'||view==='Mis actividades'){
 add(root,'h2','Actividades a las que tengo acceso')
 if(!acts.length)add(root,'p','Aún no tienes actividades asignadas.')
 for(const a of acts){
 const s=section(a.nombre);add(s,'p',a.fecha+' · '+a.lugar)
 if(mayUpload(a)){
 add(s,'small','Fotos para revisión interna · JPG, PNG o WebP de hasta 10 MB. Solo sube imágenes autorizadas.')
 if(demo)button(s,'Simular carga de foto',()=>add(s,'p','Carga simulada. No se envió ningún archivo.'))
 else{
 const f=input(s,'Seleccionar foto','','file');f.accept='image/jpeg,image/png,image/webp'
 button(s,'Subir foto',async()=>{
 const file=f.files[0],ext={'image/jpeg':'jpg','image/png':'png','image/webp':'webp'}[file?.type]
 if(!ext||file.size>10485760)throw Error()
 await result(client.storage.from('vv-fotos-internas').upload(a.id+'/'+crypto.randomUUID()+'.'+ext,file,{upsert:false}));f.value='';add(s,'p','Foto recibida para revisión.')})
 if(coord(a.proyecto_id))button(s,'Revisar fotos',async()=>{
 const bucket=client.storage.from('vv-fotos-internas'),files=await result(bucket.list(a.id,{limit:100}))
 if(!files.length)add(s,'p','Todavía no hay fotos.')
 for(const file of files){const blob=await result(bucket.download(a.id+'/'+file.name)),img=add(s,'img','','photo');img.alt='Foto en revisión';img.onload=()=>URL.revokeObjectURL(img.src);img.src=URL.createObjectURL(blob)}
 })
 }}
 }}
 if(view==='Mi perfil'){
 const s=section('Mi semblanza'),name=input(s,'Nombre para mostrar',profile.nombre||''),bio=input(s,'Semblanza',profile.semblanza||'','textarea')
 const getPersonal=identity(s,name,bio);const choices=visibility(s,name,bio);add(s,'small','Al guardar se aplican los destinos seleccionados. Tus tareas, horas y permisos no se muestran.');
 button(s,'Guardar perfil',async()=>{const record={usuario:user,nombre:name.value.trim(),semblanza:bio.value.trim(),...choices(),personal:getPersonal()};if(!demo&&(record.equipo||record.paginas.length)&&!await vvPreguntarEnPagina('¿Publicar este nombre y semblanza en las páginas elegidas?','Sí, publicar','Publicar perfil'))return;if(!record.nombre)throw Error();if(demo)fixture.profiles[user]=record;else await result(table('perfiles').upsert(record));await load();add(root,'p','Perfil guardado.')})
 add(root,'h3','Mi identificador de cuenta');add(root,'code',user);add(root,'p','Compártelo solo con la coordinación que te dará acceso.')
 add(root,'h3','Proyectos en los que participo');for(const p of projects)add(root,'p',p.nombre)
 }
 }
function projectSheet(p){
 const s=section(p.nombre),role=roles.find(r=>r.usuario===user&&r.proyecto===p.id).rol
 if(role==='participa'){add(s,'p',p.objetivo);add(s,'strong',['c9','c11'].includes(user)&&p.id==='p0'?'Voluntariado · Parque El Rodeo':'Colaboración');detailFields(s,p);return}
 const name=input(s,'Nombre del proyecto',p.nombre),goal=input(s,'Objetivo',p.objetivo,'textarea')
 const saveDetails=detailFields(s,p);button(s,'Guardar proyecto',async()=>{if(!name.value.trim())return;saveDetails();const changes={nombre:name.value.trim(),objetivo:goal.value.trim()};if(!changes.nombre)throw Error();if(demo)Object.assign(p,changes);else await result(table('proyectos').update(changes).eq('id',p.id).select('id').single());await load();add(root,'p','Proyecto actualizado.')})
 }

function manage(only){if(!coord(only))return;
 add(root,'h2','Accesos por proyecto')
 add(root,'p','Cada permiso es independiente. Para dar de baja a una persona revisa también sus tareas y permisos de fotos. Retirar una tarea elimina su registro.')
 for(const p of projects.filter(p=>coord(p.id)&&(!only||p.id===only))){
 const s=section(p.nombre),who=demo?choose(s,'Persona',Object.entries(sample).filter(([id])=>!['general','ciudad','rev'].includes(id))):input(s,'Identificador de cuenta del integrante')
 const kind=choose(s,'Permiso',[['foto','Subir fotos de una actividad'],['tarea','Asignar una tarea'],['participa','Consultar el proyecto y sus actividades'],['edita','Editar nombre y objetivo del proyecto']])
 kind.dataset.kind='1';const scope=acts.filter(a=>a.proyecto_id===p.id),activity=choose(s,'Actividad',scope.map(a=>[a.id,a.nombre])),task=input(s,'Tarea concreta')
 const taskGroup=add(s,'div'),taskMetrics=metrics(taskGroup);function sync(){taskGroup.hidden=kind.value!=='tarea';activity.parentNode.hidden=!['foto','tarea'].includes(kind.value);task.parentNode.hidden=kind.value!=='tarea'}
 kind.onchange=sync;sync()
 const groups=[['miembros',roles,'roles'],['fotografia',photos,'photos'],['tareas',tasks,'tasks']]
 button(s,'Dar acceso',async()=>{
 const usuario=who.value.trim(),actividad=activity.value
 if(!usuario||(!activity.parentNode.hidden&&!actividad)||(kind.value==='tarea'&&!task.value.trim()))throw Error()
 const idx=kind.value==='foto'?1:kind.value==='tarea'?2:0
 const record=idx===0?{usuario,proyecto:p.id,rol:kind.value}:idx===1?{usuario,actividad}:{usuario,actividad,tarea:task.value.trim(),...taskMetrics(),minutos:0}
 const [name,,key]=groups[idx]
 if(demo){
 if(idx!==2&&fixture[key].some(r=>r.usuario===usuario&&(idx===0?r.proyecto===p.id:r.actividad===actividad)))throw Error()
 fixture[key].push(idx===2?{...record,id:crypto.randomUUID(),estado:'Pendiente',inicio:scope.find(x=>x.id===actividad).fecha,fin:scope.find(x=>x.id===actividad).fecha}:record)
 }else await result(table(name).insert(record))
 await load();add(root,'p','Permiso registrado.')
 })
 add(s,'h3','Accesos vigentes')
 for(const [name,records,key] of groups)for(const r of records.filter(r=>r.proyecto===p.id||scope.some(a=>a.id===r.actividad))){
 const line=add(s,'div','','line'),act=scope.find(a=>a.id===r.actividad)
 add(line,'span',[whoName(r.usuario),r.rol||act?.nombre,r.tarea||(!r.rol?'Subir fotos':''),r.estado].filter(Boolean).join(' · '))
 if(r.rol!=='coordina')button(line,'Retirar',async()=>{
 if(!await vvPreguntarEnPagina('¿Retirar este permiso? Si es una tarea se eliminará también su avance.','Sí, retirar','Retirar permiso'))return
 if(demo)fixture[key]=fixture[key].filter(x=>x!==r)
 else await result(table(name).delete().match(r.id?{id:r.id}:r.proyecto?{usuario:r.usuario,proyecto:r.proyecto}:{usuario:r.usuario,actividad:r.actividad}).select().single())
 await load()
 },'soft')
 }
 }}
const areas=['Administración','Logística','Comunicación','Finanzas','Alianzas','Territorio'],energy=['Baja','Media','Alta'],themes=['Agua','Biodiversidad','Residuos','Espacio público'],towns=['Armería','Colima','Comala','Coquimatlán','Cuauhtémoc','Ixtlahuacán','Manzanillo','Minatitlán','Tecomán','Villa de Álvarez']
const opts=arr=>arr.map(v=>[v,v]),fmt=n=>Math.floor(n/60)+' h '+n%60+' min'
let pf='',af='',uf='',reviewer=false,records=[],requests=[]
const now=()=>new Date().toISOString()
if(demo){
 fixture.projects[0].pagina='parques-vivos'
 fixture.tasks.push(...[['ana','Diseñar la convocatoria','En curso',2,90,45,'Media'],['leo','Confirmar transporte','Aceptada',1,60,0,'Baja'],['ana','Revisar el presupuesto','Lista',3,100,120,'Alta'],['luz','Contactar a la escuela','Lista',4,60,45,'Media']].map(([usuario,tarea,estado,i,estimado,minutos,energia])=>({id:crypto.randomUUID(),usuario,tarea,estado,area:areas[i],estimado,minutos,energia,actividad:'a'})))
 fixture.tasks.forEach(t=>{t.area??=areas[0];t.energia??='Media';t.minutos??=0;t.estimado??=30})
 fixture.profiles.ana={nombre:'Ana',semblanza:'Acompaño recorridos por los parques de Colima.'}
 fixture.records=Array.from({length:7},(_,i)=>({id:crypto.randomUUID(),autor:'sol',actividad:i===1?'a':null,municipio:'Colima',tema:'Agua',latitud:19.24+i/1000,longitud:-103.72,nota:i===0?'Ubicación de una vivienda':'',estado:i<2?'Pendiente':'Verificado',creado:now()}))
 fixture.requests=[{id:crypto.randomUUID(),solicitante:'sol',nombre:'Sol · ejemplo',tema:'Agua',motivo:'Comparar indicadores municipales en una tarea escolar.',estado:'Pendiente',creado:now()}]
}
function check(p,label,on=false){const l=add(p,'label',label,'check'),x=add(l,'input');x.type='checkbox';x.checked=on;return x}
function visibility(s,name,bio){
 add(s,'h3','¿Dónde quiero aparecer?')
 const general=check(s,'Quiénes somos · Equipo',!!profile.equipo),links=projects.filter(p=>p.pagina).map(p=>[p,check(s,'Proyecto · '+p.nombre,profile.paginas?.includes(p.id))])
 general.disabled=!projects.length
 if(!projects.length)add(s,'small','La aparición pública requiere membresía en un proyecto.')
 const preview=add(s,'div','','preview')
 function paint(){
 preview.replaceChildren()
 const pages=[general.checked&&'Quiénes somos',...links.filter(([,box])=>box.checked).map(([p])=>p.nombre)].filter(Boolean)
 add(preview,'small',pages.length?'Vista previa · '+pages.join(' / '):'Privada · Sin publicación')
 if(pages.length){add(preview,'h3',name.value);add(preview,'p',bio.value)}
 }
 for(const f of [name,bio,general,...links.map(v=>v[1])])f.addEventListener('input',paint)
 paint()
 return ()=>({equipo:general.checked&&!general.disabled,paginas:links.filter(([,x])=>x.checked).map(([p])=>p.id)})
}
function metrics(s,t={}){
 const group=add(s,'div','','filters')
 const area=choose(group,'Área',opts(areas)),en=choose(group,'Energía',opts(energy)),est=input(group,'Minutos previstos',t.estimado??0,'number')
 area.value=t.area||areas[0];en.value=t.energia||'Media'
 est.min=0;est.max=60000
 return ()=>{if(!est.reportValidity())throw Error();return {area:area.value,energia:en.value,estimado:+est.value}}
}
function board(scoped=false){
 add(root,'h2','Avances por proyecto')
 add(root,'p',scoped?'Tareas del proyecto seleccionado.':'Tus tareas de todos los proyectos. Para ver al equipo, abre Mis proyectos.')
 const filters=add(root,'div','','filters')
 const projectOf=t=>acts.find(a=>a.id===t.actividad)?.proyecto_id
 const people=[...new Set(tasks.filter(t=>scoped?projectOf(t)===projectId:t.usuario===user).map(t=>t.usuario))]
 const label=id=>id===user?'Yo':whoName(id)
 for(const [title,entries,val,change] of [['Proyecto',[['','Todos'],...projects.map(p=>[p.id,p.nombre])],pf,v=>pf=v],['Área',[['','Todas'],...opts(areas)],af,v=>af=v],['Persona',[['','Equipo visible'],...people.map(v=>[v,label(v)])],uf,v=>uf=v]]){
 if((scoped&&title==='Proyecto')||(!scoped&&title==='Persona'))continue;const sel=choose(filters,title,entries);sel.value=val;sel.onchange=()=>{change(sel.value);render()}
 }
 const list=tasks.filter(t=>(scoped||t.usuario===user)&&t.estado!=='Declinada'&&(!pf||projectOf(t)===pf)&&(!af||t.area===af)&&(!uf||t.usuario===uf))
 const total=(prop,rows=list)=>rows.reduce((n,t)=>n+Number(t[prop]||0),0)
 const done=list.filter(t=>t.estado==='Lista').length
 const stats=add(root,'div','','stats')
 for(const [name,n] of [['Terminadas',done+' / '+list.length],['Tiempo previsto',fmt(total('estimado'))],['Tiempo aportado',fmt(total('minutos'))],['Energía alta',list.filter(t=>t.energia==='Alta').length]]){const x=add(stats,'div');add(x,'small',name);add(x,'h3',n)}
 const progress=add(root,'progress');progress.max=list.length||1;progress.value=done
 const columns=add(root,'div','','kanban')
 async function update(t,values){
 if(t.usuario!==user)return
 if(demo)Object.assign(t,values);else await result(table('tareas').update(values).eq('id',t.id).select('id').single())
 await load()
 }
 for(const state of ['Pendiente','Aceptada','En curso','Lista']){
 const col=add(columns,'div','','column'),items=list.filter(t=>t.estado===state)
 add(col,'strong',({Pendiente:'Por aceptar',Aceptada:'Por hacer','En curso':'En curso',Lista:'Listas'})[state]+' · '+items.length)
 col.ondragover=e=>e.preventDefault()
 col.ondrop=e=>{e.preventDefault();const t=list.find(x=>x.id===e.dataTransfer.getData('text/plain')&&x.usuario===user);if(t&&(t.estado!=='Pendiente'||state==='Aceptada'))perform(()=>update(t,{estado:state}))}
 for(const t of items){
 const card=add(col,'div','','ticket');if(t.fin&&state!=='Lista')add(card,'small',(t.fin<stamp(0)?'Atrasada · ':t.fin===stamp(0)?'Hoy · ':'Próxima · ')+nice(t.fin),t.fin<stamp(0)?'late':'next');add(card,'small',(t.prioridad||'Media')+' · '+t.area+' · '+t.energia);add(card,'h3',t.tarea);add(card,'small',label(t.usuario));add(card,'p',fmt(t.minutos||0)+' de '+fmt(t.estimado||0))
 if(t.usuario!==user)continue
 card.draggable=true;card.ondragstart=e=>e.dataTransfer.setData('text/plain',t.id)
 if(state==='Pendiente'){button(card,'Aceptar',()=>update(t,{estado:'Aceptada'}));continue}
 const select=choose(card,'Estado',opts(['Aceptada','En curso','Lista']));select.value=state;select.onchange=()=>perform(()=>update(t,{estado:select.value}))
 const details=add(card,'details');add(details,'summary','Registrar tiempo')
 const values=metrics(details,t),minutes=input(details,'Minutos reales totales',t.minutos||0,'number');minutes.min=0;minutes.max=60000
 button(details,'Guardar',()=>{if(minutes.reportValidity())return update(t,{...values(),minutos:+minutes.value})})
 }
 }
 const summary=section('Aportaciones del equipo')
 for(const id of new Set(list.map(t=>t.usuario))){
 const rows=list.filter(t=>t.usuario===id)
 add(summary,'p',label(id)+' · '+fmt(total('minutos',rows))+' · '+rows.filter(t=>t.estado==='Lista').length+' listas · '+energy.map(e=>e+' '+rows.filter(t=>t.energia===e).length).join(' / '))
 }
 if(scoped)return;const own=tasks.filter(t=>t.usuario===user&&t.estado!=='Declinada'),real=total('minutos',own)
 const award=section('Mis reconocimientos · privados')
 add(award,'p',own.some(t=>t.estado==='Lista')?'✳ Primera tarea terminada':'Tu primer reconocimiento se activa al terminar una tarea.')
 add(award,'p',real>=300?'✳ Cinco horas de colaboración':'Tiempo aportado en todos tus proyectos · '+fmt(real))
 if(real)button(award,'Descargar mi resumen',()=>download('Mi-aportacion.txt','Volcán Vivo · Resumen personal de horas declaradas\n'+(profile.nombre||'')+'\n'+areas.map(a=>a+' · '+fmt(total('minutos',own.filter(t=>t.area===a)))).join('\n')+'\nTotal · '+fmt(real)+'\nNo es una constancia oficial.'))
}
function download(name,text){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\uFEFF'+text],{type:'text/plain;charset=utf-8'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
}

let mapTab='Mapa'
async function geoLoad(){
 if(demo){reviewer=user==='rev';records=fixture.records.filter(r=>reviewer||r.autor===user);requests=fixture.requests.filter(r=>reviewer||r.solicitante===user)}
 else [reviewer,records,requests]=await Promise.all([result(client.rpc('vv_revisor')),result(table('aportes').select().order('creado',{ascending:false})),result(table('solicitudes').select().order('creado',{ascending:false}))])
}
function flags(r){
 const alerts=[]
 if(/@|https?:|\d{7}|(?:\d[ .-]?){9}/i.test(r.nota))alerts.push('Contacto o enlace')
 if(/calle|avenida|vivienda|domicilio|casa|escuela|menor|nombre|direcci[oó]n|tel[eé]fono/i.test(r.nota))alerts.push('Personas o domicilio')
 if(/nido|madriguera|refugio|amenazad|peligro|protegida|end[eé]mica/i.test(r.nota)||r.tema==='Biodiversidad')alerts.push('Posible sitio sensible')
 return alerts
}
async function send(rows){
 if(!rows.length||rows.length>100||rows.some(r=>!towns.includes(r.municipio)||!themes.includes(r.tema)||![r.latitud,r.longitud].every(n=>/^-?\d+(\.\d+)?$/.test(n))||Math.abs(r.latitud)>90||Math.abs(r.longitud)>180||r.nota.length>400))return alert('Revisa municipio, tema, coordenadas y nota. Máximo 100 filas por carga.')
 const alerts=rows.filter(r=>flags(r).length)
 if(alerts.length&&!await vvPreguntarEnPagina(alerts.length+' registros con alertas. Revisa antes de enviar. ¿Confirmas que no contienen datos personales ni ubicaciones vulnerables?','Sí, enviar','Enviar registros'))return
 if(demo)fixture.records.unshift(...rows.map(r=>({...r,id:crypto.randomUUID(),autor:user,creado:now(),estado:'Pendiente'})))
 else await result(table('aportes').insert(rows))
 mapTab='Revisión';await load()
}
function geo(){
 add(root,'h2','Participación y datos')
 const tabs=add(root,'div','','choices')
 for(const k of (reviewer?['Aportar','Revisión','Descargas']:['Aportar','Mis envíos','Descargas']))button(tabs,k==='Aportar'?'＋ Agregar datos':k,()=>{mapTab=k==='Mis envíos'?'Revisión':k;render()},(mapTab===k||k==='Mis envíos'&&mapTab==='Revisión')?'':'soft')
 if(mapTab==='Aportar'){
 const s=section('Nuevo registro')
 add(s,'p','No incluyas nombres, contactos, domicilios, ubicaciones de especies vulnerables ni información de menores. La ubicación exacta será visible para ti y el equipo de revisión.')
 const eligible=acts.filter(a=>roles.some(m=>m.usuario===user&&m.proyecto===a.proyecto_id&&m.rol!=='participa'))
 const source=choose(s,'Origen',[['','Cartografía digital · aporte ciudadano'],...eligible.map(a=>[a.id,'Actividad · '+a.nombre])])
 const fields=add(s,'div','','filters'),town=choose(fields,'Municipio',opts(towns)),topic=choose(fields,'Tema',opts(themes))
 const lat=input(fields,'Latitud','','number'),lon=input(fields,'Longitud','','number');lat.step=lon.step='any'
 const note=input(s,'Nota opcional (400 caracteres)','','textarea');note.required=false;note.maxLength=400
 const hint=add(s,'p')
 function scan(){const list=flags({tema:topic.value,nota:note.value});hint.textContent=list.length?'Revisar · '+list.join(' / '):'El filtro es orientativo. Hace falta revisión humana.'}
 note.oninput=topic.onchange=scan;scan()
 button(s,'Enviar a revisión',()=>send([{actividad:source.value||null,municipio:town.value,tema:topic.value,latitud:lat.value,longitud:lon.value,nota:note.value}]))
 if(eligible.length){
 const bulk=section('Cargar datos de una actividad')
 add(bulk,'p','Elige la actividad en Origen. Usa un CSV sencillo sin comas en la nota. Se rechazan columnas adicionales.')
 const header='municipio,tema,latitud,longitud,nota'
 button(bulk,'Descargar plantilla CSV',()=>download('Plantilla.csv',header+'\r\n'),'soft')
 const file=input(bulk,'Archivo CSV','','file');file.accept='.csv'
 button(bulk,'Verificar y enviar lote',async()=>{
 if(!source.value||!file.files[0]||file.files[0].size>200000)return alert('Selecciona una actividad y un CSV de hasta 200 KB.')
 const lines=(await file.files[0].text()).trim().split(/\r?\n/)
 if(lines.shift()!==header||lines.some(l=>l.split(',').length!==5))return alert('El archivo no coincide con la plantilla.')
 await send(lines.map(l=>{const [municipio,tema,latitud,longitud,nota]=l.split(',').map(v=>v.trim());return {municipio,tema,latitud,longitud,nota,actividad:source.value}}))
 })
 }
 }
 if(mapTab==='Revisión'){
 add(root,'p',reviewer?'Revisa contexto, ubicación y posibles identificadores. No puedes aprobar tus propios aportes. Solo los verificados cuentan para los totales.':'Aquí ves únicamente tus envíos y su estado.')
 const f=add(root,'div','','filters'),origin=choose(f,'Origen',opts(['Ambos','Actividad','Ciudadanía'])),state=choose(f,'Estado',opts(['Todos','Pendiente','Verificado','Restringido','Rechazado'])),risk=choose(f,'Alertas',opts(['Todas','Con alertas','Sin alertas']))
 const categories=choose(f,'Tipo de aporte',opts(['Todos','Problemática','Solución','Sentipensar','Iniciativa ciudadana','Registro general']));const box=add(root,'div')
 function paint(){
 box.replaceChildren()
 for(const r of records){
 if(categories.value!=='Todos'&&categories.value!==(r.categoria||'Registro general'))continue;const warnings=flags(r)
 if(origin.value!=='Ambos'&&origin.value!==(r.actividad?'Actividad':'Ciudadanía')||state.value!=='Todos'&&state.value!==r.estado||risk.value!=='Todas'&&!!warnings.length!==(risk.value==='Con alertas'))continue
 const s=add(box,'section')
 add(s,'small',(r.actividad?'Actividad · '+(acts.find(a=>a.id===r.actividad)?.nombre||r.actividad):'Aporte ciudadano')+' · '+r.estado)
 add(s,'h3',r.municipio+' · '+r.tema);add(s,'strong',r.categoria||'Registro general');add(s,'p',warnings.length?'⚑ '+warnings.join(' / '):'Sin alertas automáticas. Revisar de todos modos.')
 const detail=add(s,'details');add(detail,'summary','Revisar ubicación y nota privadas');add(detail,'p',r.latitud+', '+r.longitud+' · '+r.nota)
 if(reviewer&&r.autor!==user){
 const ok=check(detail,'Revisé el contexto y autorizo incluirlo solo en conteos municipales.')
 const row=add(s,'div','','choices')
 for(const v of ['Verificado','Restringido','Rechazado'])button(row,({Verificado:'Verificar',Restringido:'Restringir',Rechazado:'Rechazar'})[v],()=>{if(v==='Verificado'&&!ok.checked)return alert('Abre la ubicación y confirma la revisión.');return decide('aporte',r,v)},v==='Verificado'?'':'soft')
 }
 }
 if(!box.childElementCount)add(box,'p','Sin registros con estos filtros.')
 }
 categories.onchange=origin.onchange=state.onchange=risk.onchange=paint;paint()
 }
 if(mapTab==='Descargas')downloads()
}
async function decide(tipo,r,decision){
 if(demo){r.estado=decision;r.reviso=user;r.fecha_revision=now()}
 else await result(client.rpc('vv_decidir',{tipo,registro:r.id,decision}))
 await load()
}
function downloads(){
 const s=section('Solicitar datos agregados')
 add(s,'p','Solo se entregan conteos municipales con al menos cinco registros verificados por tema. Cada permiso permite una descarga durante siete días. El equipo de revisión recibe tu nombre, cuenta y propósito.')
 const name=input(s,'Nombre de quien solicita',profile.nombre||''),type=choose(s,'Tema',opts(themes)),why=input(s,'¿Para qué se utilizarán los datos?','','textarea')
 button(s,'Solicitar autorización',async()=>{
 const req={nombre:name.value.trim(),motivo:why.value.trim(),tema:type.value}
 if(req.nombre.length<2||req.nombre.length>120||req.motivo.length<10||req.motivo.length>500)return alert('Indica un nombre y un propósito de 10 a 500 caracteres.')
 if(demo)fixture.requests.unshift({...req,id:crypto.randomUUID(),solicitante:user,creado:now(),estado:'Pendiente'})
 else await result(table('solicitudes').insert(req))
 await load()
 })
 for(const r of requests){
 const item=section(r.nombre+' · '+r.tema)
 add(item,'small','Cuenta · '+r.solicitante+' · '+r.creado.slice(0,10))
 add(item,'p',r.motivo);add(item,'strong',r.estado+(r.descarga?' · '+r.descarga.slice(0,10):''))
 const row=add(item,'div','','choices')
 if(reviewer&&r.solicitante!==user&&r.estado!=='Descargada'){
 for(const v of ['Autorizada','Denegada'])button(row,v==='Autorizada'?'Autorizar 7 días':'Denegar o revocar',()=>decide('solicitud',r,v),'soft')
 }
 if(r.solicitante===user&&r.estado==='Autorizada'){
 if(Date.now()-Date.parse(r.fecha_revision)>=604800000){add(item,'p','Permiso vencido. Solicita uno nuevo.');continue}
 button(row,'Descargar CSV una vez',async()=>{
 let values
 if(demo){
 values=towns.map(municipio=>({municipio,tema:r.tema,total:fixture.records.filter(v=>v.estado==='Verificado'&&v.municipio===municipio&&v.tema===r.tema).length})).filter(v=>v.total>=5)
 if(!values.length)return alert('Aún no hay grupos suficientes. Se conserva el permiso.')
 r.estado='Descargada';r.descarga=now()
 }else{const response=await client.rpc('vv_descargar',{registro:r.id});if(response.error)return alert('Sin grupos suficientes o permiso no disponible. Actualiza el panel.');values=response.data}
 download('Totales.csv','municipio,tema,total\r\n'+values.map(v=>[v.municipio,v.tema,v.total].join(',')).join('\r\n'));await load()
 })
 }
 }
}

const mapOnly=document.documentElement.hasAttribute('data-cartografia'), privateNames=null
const names=['Parques Vivos','Residuos','ecoUrbanidad','Agua','Transición energética justa','Volcanikas']
const memberships=[[0,1],[0,2,5],[0,1,5],[0,3],[4],[0,2,5],[3],[2],[0,2],[1],[3],[4]]
let projectId='',panel='Resumen',metricsList=[],readings=[],attendance=[],directory=[]
const bands={menores:'Menores de 18',jovenes:'18 a 29',adultos:'30 a 59',mayores:'60 o más',sin_dato:'Sin dato'}
if(demo){
 for(const k of Object.keys(sample))delete sample[k]
 memberships.forEach((ids,i)=>sample['c'+i]=privateNames?.[i]||(i===10?'Colaboración':'Coordinación '+(i+1)))
 Object.assign(sample,{v1:'Voluntariado A',v2:'Voluntariado B',v3:'Voluntariado C',ciudad:'Aporte ciudadano',rev:'Revisión cartográfica'})
 fixture.projects=[];fixture.roles=[];fixture.tasks=[];fixture.acts=[];fixture.photos=[];fixture.profiles={};fixture.metricsList=[];fixture.readings=[];fixture.attendance=[]
 fixture.requests.forEach(r=>{r.solicitante='ciudad';r.nombre='Ejemplo ciudadano'})
 fixture.records.forEach(r=>{r.autor='ciudad';if(r.actividad)r.actividad='a00'})
 const date=n=>stamp(n-14)
 const activityNames=[['Recorrido de biodiversidad','Taller de semillas'],['Diagnóstico de residuos','Jornada de separación'],['Caminata urbana','Taller de movilidad'],['Monitoreo comunitario','Encuentro por el agua'],['Diagnóstico energético','Taller de transición justa'],['Encuentro de cuidados','Círculo de ecofeminismo']]
 const aims=['Reconocer la biodiversidad de los parques con la comunidad.','Reducir los residuos y aprovechar materiales recuperables.','Mejorar los espacios públicos con participación vecinal.','Fortalecer el cuidado comunitario del agua.','Explorar alternativas energéticas con las comunidades.','Ecofeminismo, cuidados y cambio climático.']
 names.forEach((nombre,i)=>{
 const id='p'+i
 fixture.projects.push({id,nombre,objetivo:aims[i],pagina:i===0?'parques-vivos':null})
 memberships.forEach((ids,k)=>{if(ids.includes(i))fixture.roles.push({usuario:'c'+k,proyecto:id,rol:'coordina'})})
 for(let j=0;j<2;j++){
 const a='a'+i+j;fixture.acts.push({id:a,proyecto_id:id,nombre:activityNames[i][j],fecha:date(14+i+j*15),lugar:'Sede de ejemplo'})
 fixture.attendance.push({actividad:a,menores:4+j,jovenes:15+i+j,adultos:11+i,mayores:3+j,sin_dato:2})
 }
 fixture.photos.push({actividad:'a'+i+'0',usuario:'v1'})
 if(i===5)for(const usuario of ['c3','c10'])fixture.roles.push({usuario,proyecto:id,rol:'participa'})
 if(i===0)for(const usuario of ['c9','c11'])fixture.roles.push({usuario,proyecto:id,rol:'participa'})
 const owner=fixture.roles.find(r=>r.proyecto===id).usuario
 const titles=['Preparar el plan de trabajo','Confirmar materiales','Diseñar la convocatoria','Revisar presupuesto','Contactar colectivos','Documentar la jornada']
 titles.forEach((t,j)=>{const start=2+i+j*4
 fixture.tasks.push({id:crypto.randomUUID(),actividad:'a'+i+(j<3?0:1),usuario:[owner,i===0?'c9':'v1','v2',owner,'v3',i===0?'c5':'v1'][j],tarea:t,area:areas[j],energia:energy[(j+i)%3],estado:['Lista','Lista','En curso','Aceptada','En curso','Pendiente'][j],estimado:60+15*j,minutos:[60,90,30,0,45,0][j],inicio:date(start),fin:date(start+4+j%3)})
 })
 const indicador='m'+i
 fixture.metricsList.push({id:indicador,proyecto:id,nombre:['Especies observadas','Material recuperado','Calles recorridas','Puntos de monitoreo','Hogares participantes','Círculos de cuidados'][i],unidad:['especies','kg','calles','sitios','hogares','círculos'][i],meta:50})
 ;[8,17,25+i].forEach((valor,j)=>fixture.readings.push({proyecto:id,indicador,fecha:date(4+j*6),valor}))
 })
}
async function projectLoad(){
 if(demo){
 metricsList=fixture.metricsList.filter(x=>coord(x.proyecto));readings=fixture.readings.filter(x=>coord(x.proyecto));attendance=fixture.attendance.filter(x=>acts.some(a=>a.id===x.actividad&&coord(a.proyecto_id)))
 }else if(projects.some(p=>coord(p.id))){
 ;[metricsList,readings,attendance,directory]=await Promise.all([result(table('indicadores').select()),result(table('mediciones').select()),result(table('asistencia').select()),result(client.rpc('vv_directorio'))])
 }
 if(!available().some(x=>x.id===projectId))projectId=projects.find(p=>coord(p.id))?.id||available()[0]?.id||''
}
const whoName=id=>demo?sample[id]:directory.find(row=>row.usuario===id)?.nombre||id
const nice=date=>new Date(date+'T12:00:00').toLocaleDateString('es-MX',{day:'numeric',month:'short',year:'numeric'})
const sum=(arr,prop)=>arr.reduce((n,r)=>n+Number(r[prop]||0),0)
function graph(parent,label,val,max,caption){
 const box=add(parent,'div','','barRow');add(box,'span',label)
 const rail=add(box,'div','','rail'),fill=add(rail,'div')
 fill.style.width=Math.min(100,100*val/Math.max(Number.EPSILON,max))+'%'
 add(box,'b',caption??String(val))
}
function summaryCards(entries){
 const group=add(root,'div','','stats')
 for(const [title,val] of entries){const x=add(group,'div');add(x,'small',title);add(x,'h3',String(val))}
}

function available(){
 return fixture.projects.filter(p=>user==='general'||projects.some(x=>x.id===p.id)||acts.some(a=>a.proyecto_id===p.id)||calls.some(c=>c.p===p.id&&(c.open||applications.some(a=>a.call===c.id&&a.user===user))))
}
function generalAccess(p){
 if(!isGeneral())return
 const box=section('Co-coordinación · '+p.nombre)
 add(box,'p','Puedes nombrar o retirar coordinaciones en este proyecto. Este permiso no incluye revisar datos cartográficos, postulaciones ni documentos privados.')
 const team=fixture.roles.filter(r=>r.proyecto===p.id&&r.rol==='coordina')
 const opts=Object.entries(sample).filter(([id])=>!['general','ciudad','rev'].includes(id)&&!team.some(r=>r.usuario===id))
 if(opts.length){
 const person=choose(box,'Persona para coordinar',opts)
 button(box,'Nombrar coordinación',async()=>{
 if(!isGeneral()||!await vvPreguntarEnPagina('¿Dar a '+sample[person.value]+' la coordinación de '+p.nombre+'?','Sí, dar coordinación','Coordinación de proyecto'))return
 const earlier=fixture.roles.find(r=>r.usuario===person.value&&r.proyecto===p.id)
 if(earlier){earlier.antes=earlier.rol;earlier.rol='coordina'}
 else fixture.roles.push({proyecto:p.id,usuario:person.value,rol:'coordina'})
 await load()
 })
 }
 for(const member of team){
 const row=add(box,'div','','line');add(row,'strong',sample[member.usuario])
 if(team.length===1)add(row,'small','Nombra un reemplazo antes de retirar la última coordinación.')
 else button(row,'Retirar coordinación',async()=>{
 if(!isGeneral()||!await vvPreguntarEnPagina('¿Retirar la coordinación de '+sample[member.usuario]+' en '+p.nombre+'? Los otros permisos se conservan.','Sí, retirar','Retirar coordinación'))return
 if(member.antes){member.rol=member.antes;delete member.antes}else fixture.roles=fixture.roles.filter(r=>r!==member)
 await load()
 },'soft')
 }
}
function projectHub(){
 const list=available(),p=list.find(x=>x.id===projectId)
 if(!p){add(root,'h2','Mis proyectos');add(root,'p','Aún no tienes proyectos asignados ni hay convocatorias abiertas.');return}
 const select=choose(root,'Mis proyectos · Selecciona un proyecto',list.map(x=>[x.id,x.nombre]));select.value=p.id
 select.onchange=()=>{projectId=select.value;af=uf='';pf=projectId;render()}
 add(root,'h2',p.nombre)
 if(user==='general')return generalAccess(p)
 const role=roles.find(r=>r.proyecto===p.id&&r.usuario===user)?.rol
 const team=roles.filter(r=>r.proyecto===p.id&&r.rol==='coordina').map(r=>whoName(r.usuario))
 if(coord(p.id)){
 add(root,'p','Coordinación · '+team.join(' · '))
 const partners=roles.filter(r=>r.proyecto===p.id&&r.rol==='participa').map(r=>whoName(r.usuario))
 if(partners.length)add(root,'p','Participación · '+partners.join(' · '))
 }else add(root,'p',role==='edita'?'Edición de ficha':role==='participa'?(['c9','c11'].includes(user)&&p.id==='p0'?'Voluntariado · El Rodeo':'Colaboración'):'Acceso limitado')
 const nav=add(root,'div','','choices')
 const tabs=coord(p.id)?['Resumen','Ficha','Diseñar página','Materiales','Tareas','Tablero','Gantt','Voluntariado','Participación','Indicadores','Accesos']:[...(role?['Ficha']:[]),...(role==='edita'?['Diseñar página','Materiales']:['Materiales']),...(acts.some(a=>a.proyecto_id===p.id)?['Mis actividades']:[]),'Voluntariado']
 if(!tabs.includes(panel))panel=tabs[0]
 for(const name of tabs)button(nav,name,()=>{panel=name;pf=p.id;af=uf='';render()},panel===name?'':'soft')
 if(panel==='Voluntariado')return volunteers(p.id)
 if(panel==='Ficha')return projectSheet(p);if(panel==='Diseñar página')return pageEditor(p);if(panel==='Materiales')return library(p)
 if(panel==='Mis actividades'){
 for(const a of acts.filter(a=>a.proyecto_id===p.id)){
 const s=section(a.nombre);add(s,'p',a.fecha+' · '+a.lugar)
 for(const t of tasks.filter(t=>t.actividad===a.id&&t.usuario===user))add(s,'p',t.tarea+' · '+t.estado)
 if(mayUpload(a))button(s,'Simular carga de foto',()=>add(s,'p','Foto simulada para revisión.'))
 }
 return
 }
 if(!coord(p.id))return
 if(panel==='Tablero'){pf=p.id;return board(true)}
 const events=acts.filter(a=>a.proyecto_id===p.id),allTasks=tasks.filter(t=>events.some(a=>a.id===t.actividad)&&t.estado!=='Declinada')
 if(panel==='Resumen'||panel==='Tareas')overview(p,events,allTasks);const people=[...new Set(allTasks.map(t=>t.usuario))],done=allTasks.filter(t=>t.estado==='Lista')
 if(panel==='Accesos')return manage(p.id)
 if(panel==='Gantt')return gantt(allTasks,events)
 if(panel==='Indicadores')return indicators(p,events)
 if(panel==='Tareas'){
 const s=section('Distribución del trabajo')
 for(const area of areas){const rows=allTasks.filter(t=>t.area===area);if(!rows.length)continue
 add(s,'h3',area);for(const t of rows){const row=add(s,'div','','line');add(row,'strong',t.tarea);add(row,'span',whoName(t.usuario)+' · '+t.estado+' · '+fmt(t.minutos))}}
 button(s,'Abrir tablero filtrado',()=>{pf=p.id;af=uf='';panel='Tablero';render()})

 return
 }
 if(panel==='Participación'){
 add(root,'p','Tiempo autodeclarado. Verifica las horas y la identidad antes de firmar una constancia. Solo se incluyen tareas terminadas en cada borrador.')
 for(const id of people){
 const rows=allTasks.filter(t=>t.usuario===id),closed=rows.filter(t=>t.estado==='Lista')
 const s=section(whoName(id));add(s,'p',closed.length+' de '+rows.length+' tareas terminadas · '+fmt(sum(rows,'minutos'))+' registradas · '+fmt(sum(closed,'minutos'))+' en tareas terminadas')
 for(const t of rows)add(s,'p',t.tarea+' · '+t.estado+' · '+fmt(t.minutos))
 if(sum(closed,'minutos'))button(s,'Habilitar constancia de prueba',()=>{certs.push({id,project:p.nombre,text:'SIMULACIÓN · SIN VALIDEZ OFICIAL\nVolcán Vivo reconoce la colaboración de '+whoName(id)+' en '+p.nombre+' durante '+fmt(sum(closed,'minutos'))+'.'});add(s,'p','Disponible en Mis constancias del perfil seleccionado.')})
 if(sum(closed,'minutos'))button(s,'Descargar borrador de constancia',()=>{
 const hours=fmt(sum(closed,'minutos'))
 download('Borrador-constancia.txt',(demo?'SIMULACIÓN · DATOS DE EJEMPLO\n':'')+'VOLCÁN VIVO · BORRADOR PARA VALIDACIÓN\n\nParticipante: '+whoName(id)+'\nProyecto: '+p.nombre+'\nHoras declaradas en tareas terminadas: '+hours+'\n\n'+closed.map(t=>t.area+' · '+fmt(t.minutos)).join('\n')+'\n\nVerificación de horas y firma de coordinación: __________________\nNo tiene validez oficial sin revisión y firma.')
 })
 }
 return
 }
 add(root,'p',p.objetivo)
 summaryCards([['Tareas terminadas',done.length+' / '+allTasks.length],['Avance',Math.round(done.length*100/(allTasks.length||1))+' %'],['Horas registradas',fmt(sum(allTasks,'minutos'))],['Personas con tareas',people.length]])
 const s=section('Avance por área')
 for(const area of areas){const rows=allTasks.filter(t=>t.area===area),count=rows.filter(t=>t.estado==='Lista').length;graph(s,area,count,rows.length,count+' / '+rows.length)}
 const t=section('Distribución de horas')
 for(const id of people){const minutes=sum(allTasks.filter(v=>v.usuario===id),'minutos');graph(t,whoName(id),minutes,sum(allTasks,'minutos'),fmt(minutes))}
 if(!people.length)add(t,'p','Asigna una tarea desde Accesos para empezar.')
}
function gantt(rows,events){
 const s=section('Cronograma de tareas')
 if(!rows.length)return add(s,'p','Todavía no hay tareas asignadas.')
 const items=rows.map(t=>{const fallback=events.find(a=>a.id===t.actividad).fecha;return {...t,inicio:t.inicio||fallback,fin:t.fin||fallback}}).sort((a,b)=>a.inicio.localeCompare(b.inicio))
 const day=x=>Date.parse(x)/86400000,start=day(items[0].inicio),end=Math.max(...items.map(x=>day(x.fin))),span=end-start+1
 add(s,'p','Selecciona una tarea para ajustar las fechas. Si no has elegido fechas, se usa el día de la actividad.')
 const box=add(s,'div','','timeline'),grid=add(box,'div','','chart')
 const top=add(grid,'div','','gline');add(top,'b','Tarea y responsable')
 const axis=add(top,'div','','axis')
 const divisions=Math.min(5,span)
 for(let i=0;i<divisions;i++){const d=new Date((start+Math.floor(span*i/divisions))*86400000);add(axis,'small',d.toLocaleDateString('es-MX',{month:'short',day:'numeric',timeZone:'UTC'}))}
 for(const t of items){
 const row=add(grid,'div','','gline'),title=add(row,'div'),edit=add(title,'button',t.tarea,'tasklink')
 add(title,'small',whoName(t.usuario)+' · '+t.estado)
 const track=add(row,'div','','track'),bar=add(track,'div','','duration')
 bar.style.left=(day(t.inicio)-start)*100/span+'%';bar.style.width=(day(t.fin)-day(t.inicio)+1)*100/span+'%'
 bar.style.background=({Lista:'#38836a','En curso':'#9876d6',Aceptada:'#e7a42b',Pendiente:'#e98472'})[t.estado]
 bar.title=nice(t.inicio)+' — '+nice(t.fin)
 const details=add(grid,'div','','line');details.hidden=true
 const from=input(details,'Inicio',t.inicio,'date'),to=input(details,'Fin',t.fin,'date')
 edit.onclick=bar.onclick=()=>{details.hidden=!details.hidden}
 button(details,'Guardar fechas',async()=>{
 if(!from.value||!to.value||from.value>to.value||day(to.value)-day(from.value)>3660)return alert('Revisa el intervalo de fechas.')
 if(demo)Object.assign(fixture.tasks.find(v=>v.id===t.id),{inicio:from.value,fin:to.value})
 else await result(client.rpc('vv_planificar',{registro:t.id,desde:from.value,hasta:to.value}))
 await load()
 })
 }
 add(s,'small','Verde · lista   /   Violeta · en curso   /   Amarillo · aceptada   /   Coral · pendiente')
}
function numberBox(p,title,val=0,max=1000000){
 const x=input(p,title,val,'number');x.min=0;x.max=max;return x
}
function indicators(p,events){sourcePanel(p,events);const historyPanel=add(root,'details','','sourceHistory');add(historyPanel,'summary','Configurar indicadores, captura manual y asistencia');const section=title=>{const item=add(historyPanel,'section');add(item,'h3',title);return item}
 add(historyPanel,'h2','Mediciones manuales')
 add(historyPanel,'p','Registra un valor acumulado a cada fecha. El avance usa la medición más reciente. Registrar otra cifra en la misma fecha reemplaza la anterior.')
 for(const m of metricsList.filter(x=>x.proyecto===p.id)){
 const s=section(m.nombre),history=readings.filter(r=>r.indicador===m.id).sort((a,b)=>a.fecha.localeCompare(b.fecha))
 const value=history.at(-1)?.valor??0
 graph(s,'Meta · '+m.meta+' '+m.unidad,value,m.meta,Math.round(value*100/m.meta)+' %')
 const high=Math.max(m.meta,...history.map(r=>r.valor))
 for(const r of history)graph(s,nice(r.fecha),r.valor,high,r.valor+' '+m.unidad)
 const form=add(s,'div','','filters'),date=input(form,'Fecha de corte',new Date().toLocaleDateString('sv-SE'),'date'),n=numberBox(form,'Valor acumulado',value,1000000000);n.step='any'
 button(s,'Registrar medición',async()=>{
 if(!date.reportValidity()||!n.reportValidity())return
 const record={indicador:m.id,proyecto:p.id,fecha:date.value,valor:+n.value}
 const exists=history.find(r=>r.fecha===record.fecha)
 if(exists&&!await vvPreguntarEnPagina('¿Sustituir la medición de esta fecha?','Sí, sustituir','Sustituir medición'))return
 if(demo){if(exists)Object.assign(exists,record);else fixture.readings.push(record)}
 else await result(table('mediciones').upsert(record,{onConflict:'indicador,fecha'}))
 await load()
 })
 }
 const create=section('Nuevo indicador')
 const form=add(create,'div','','filters'),name=input(form,'Resultado que queremos medir'),unit=input(form,'Unidad'),target=numberBox(form,'Meta',1,1000000000);target.min='0.000001';target.step='any';name.maxLength=130;unit.maxLength=48
 button(create,'Añadir indicador',async()=>{
 if(!name.value.trim()||!unit.value.trim()||!target.reportValidity())return alert('Completa el resultado, la unidad y una meta positiva.')
 const record={proyecto:p.id,nombre:name.value.trim(),unidad:unit.value.trim(),meta:+target.value}
 if(demo)fixture.metricsList.push({...record,id:crypto.randomUUID()})
 else await result(table('indicadores').insert(record))
 await load()
 })
 const charts=section('Participación por actividad y edad')
 add(charts,'p','Registra únicamente cantidades por rango, sin nombres ni fechas de nacimiento. Una persona que asiste a dos actividades cuenta dos veces.')
 if(!events.length)return add(charts,'p','Necesitas una actividad del proyecto para registrar asistencia.')
 const totals=attendance.filter(x=>events.some(a=>a.id===x.actividad))
 const count=x=>Object.keys(bands).reduce((n,k)=>n+x[k],0)
 const total=totals.reduce((n,x)=>n+count(x),0)
 add(charts,'h3',total+' asistencias acumuladas')
 for(const [key,title] of Object.entries(bands))graph(charts,title,sum(totals,key),total)
 add(charts,'h3','Asistencia por actividad')
 for(const a of events){const r=totals.find(x=>x.actividad===a.id);graph(charts,a.nombre,r?count(r):0,total,r?count(r):'Sin registro')}
 const event=choose(charts,'Capturar asistencia',events.map(a=>[a.id,a.nombre+' · '+a.fecha]))
 const inputs=add(charts,'div','','filters'),fields=Object.fromEntries(Object.entries(bands).map(([k,v])=>[k,numberBox(inputs,v)]))
 function sync(){const r=totals.find(x=>x.actividad===event.value);for(const k in fields)fields[k].value=r?.[k]??0}
 event.onchange=sync;sync()
 button(charts,'Guardar asistencia',async()=>{
 const record={actividad:event.value}
 for(const k in fields){if(!fields[k].reportValidity())return;record[k]=+fields[k].value}
 const previous=totals.find(x=>x.actividad===event.value)
 if(previous&&!await vvPreguntarEnPagina('¿Reemplazar los conteos de esta actividad?','Sí, reemplazar','Reemplazar conteos'))return
 if(demo){if(previous)Object.assign(previous,record);else fixture.attendance.push(record)}
 else await result(table('asistencia').upsert(record,{onConflict:'actividad'}))
 await load()
 })
}

const applications=[],calls=[],certs=[],care={},descriptions={}
const personLabel=k=>sample[k]||k
function stamp(n){return new Date(Date.now()+n*86400000).toLocaleDateString('sv-SE')}
function detailFields(s,p){
 const fields={}
 for(const name of ['Contexto y problemática','Territorio y comunidades','Líneas de acción','Metodología','Resultados esperados','Alianzas y formas de colaborar']){
 const value=descriptions[p.id]?.[name]||''
 if(coord(p.id)||roles.some(r=>r.usuario===user&&r.proyecto===p.id&&r.rol==='edita'))fields[name]=input(s,name,value,'textarea')
 else if(value){add(s,'strong',name);add(s,'p',value)}
 }
 return ()=>{descriptions[p.id]=Object.fromEntries(Object.entries(fields).map(([k,v])=>[k,v.value]))}
}
function identity(s,name,bio){
 const last=profile.personal||{},theme=choose(s,'Color del perfil',opts(['Lavanda','Mango','Bosque','Océano','Rosa'])),animal=choose(s,'Animal que me representa',opts(['Sin animal','🦋 Mariposa','🐆 Jaguar','🐢 Tortuga','🐦 Colibrí','🐸 Rana','🐝 Abeja','🦇 Murciélago','🦎 Iguana']))
 theme.value=last.theme||'Lavanda';animal.value=last.animal||'Sin animal'
 let photo=last.photo||''
 const photoField=input(s,'Foto favorita · JPG, PNG o WebP','','file');photoField.accept='image/png,image/jpeg,image/webp';photoField.required=false
 button(s,'Quitar foto',()=>{photo='';photoField.value='';paint()},'soft')
 const links={}
 for(const n of ['LinkedIn','Instagram','Otra red','Correo']){
 const x=input(s,n,last[n]||'',n==='Correo'?'email':'url');x.required=false;x.placeholder=n==='Correo'?'Opcional':'https://…';links[n]=x
 }
 const share=check(s,'Mostrar mis enlaces en la ficha general',last.share)
 const email=check(s,'Mostrar mi correo en la ficha general',last.email)
 const kids=check(s,'En la vista infantil mostrar mi animal en lugar de la foto',last.kids??true)
 const box=add(s,'div','','profileCard')
 let kid=false
 function paint(){
 box.replaceChildren();box.style.background=['#d8c8ff','#ffda83','#b9ddb8','#bce1f2','#f7c6da'][theme.selectedIndex]
 if(photo&&!(kid&&kids.checked)){const pic=add(box,'img');pic.src=photo;pic.alt='Foto elegida'}
 if(animal.selectedIndex)add(box,'div',animal.value.split(' ')[0],'animal')
 add(box,'h2',name.value);add(box,'p',bio.value)
 if(!kid)for(const [label,x] of Object.entries(links)){
 const mail=label==='Correo'
 if(!x.value||!x.validity.valid||!(mail?email.checked:share.checked)||(!mail&&!x.value.startsWith('https://')))continue
 const a=add(box,'a',label+' ↗ ');a.href=mail?'mailto:'+x.value:x.value;a.target='_blank';a.rel='noopener noreferrer'
 }
 button(box,kid?'Vista general':'Vista para niñeces',()=>{kid=!kid;paint()},'soft')
 }
 photoField.onchange=async()=>{const file=photoField.files[0];if(!file)return
 if(file.size>8000000||!['image/jpeg','image/png','image/webp'].includes(file.type))return alert('Usa una foto de hasta 8 MB.')
 try{const b=await createImageBitmap(file),canvas=document.createElement('canvas'),size=Math.min(b.width,b.height);canvas.width=canvas.height=400;canvas.getContext('2d').drawImage(b,(b.width-size)/2,(b.height-size)/2,size,size,0,0,400,400);photo=canvas.toDataURL('image/jpeg',.85);b.close();paint()}catch{alert('No se pudo abrir la foto.')}
 }
 for(const f of [name,bio,theme,animal,share,email,kids,...Object.values(links)])f.addEventListener('input',paint)
 paint()
 return ()=>{for(const x of Object.values(links))if(!x.reportValidity()||x.type==='url'&&x.value&&!x.value.startsWith('https://'))throw Error()
 return {theme:theme.value,animal:animal.value,photo,share:share.checked,email:email.checked,kids:kids.checked,...Object.fromEntries(Object.entries(links).map(([n,x])=>[n,x.value]))}}
}
function carePanel(){
 const s=section('Cuidados · Mi ritmo de hoy')
 const state=care[user]||{},level=choose(s,'¿Con cuánta energía cuentas?',opts(['Prefiero no decir','Baja','Media','Alta']))
 level.value=state.level||'Prefiero no decir'
 const cap=input(s,'Minutos disponibles hoy',state.cap??45,'number');cap.min=0;cap.max=1440
 const out=add(s,'p')
 function suggest(){
 const open=tasks.filter(t=>t.usuario===user&&['Aceptada','En curso'].includes(t.estado)).sort((a,b)=>a.fin.localeCompare(b.fin))
 const candidate=open.find(t=>(!level.selectedIndex||energy.indexOf(t.energia)<level.selectedIndex)&&Math.max(1,t.estimado-t.minutos)<=+cap.value)
 out.textContent=!+cap.value?'Hoy puedes descansar. Tu progreso se conserva.':candidate?'Siguiente paso sugerido · '+candidate.tarea:'No hay una tarea que se ajuste ahora. Puedes pedir apoyo o tomar una pausa.'
 }
 level.onchange=cap.oninput=suggest;suggest()
 button(s,'Guardar mi ritmo',()=>{if(cap.reportValidity()){care[user]={cap:+cap.value,level:level.value};add(s,'small',' Guardado solo en esta sesión.')}})
 const completed=tasks.filter(t=>t.usuario===user&&t.estado==='Lista').length
 graph(s,'Pasos completados',completed%3,3,completed+' tareas · '+Math.floor(completed/3)+' 🌱')
 add(s,'small','Una semilla por cada tres tareas terminadas. Descansar no resta puntos. Tu energía no se comparte con coordinación.')
}
function volunteers(id){
 add(root,'h2','Voluntariado y colaboración')
 add(root,'p','Puedes proponer otras formas de colaborar aunque no haya una convocatoria abierta. Demostración sin envíos reales.')
 for(const p of projects.filter(p=>coord(p.id)&&p.id===id)){
 const s=section('Abrir convocatoria · '+p.nombre)
 if(p.id==='p0'&&privateNames){const doc=add(s,'a','Referencia interna · Protocolo de cuidado colectivo 2026 ↗');doc.href="";doc.target='_blank';doc.rel='noopener noreferrer'}const title=input(s,'Actividad o rol'),criteria=input(s,'Criterios y proceso de selección','','textarea'),schedule=input(s,'Fechas, dedicación y apoyos'),ethics=input(s,'Enlace al código de ética'),protocol=input(s,'Enlace al protocolo de género'),contact=input(s,'Canal de dudas y acompañamiento')
 for(const v of [ethics,protocol]){v.type='url';v.placeholder='https://…'}
 button(s,'Abrir en la demostración',()=>{
 if(![title,criteria,schedule,ethics,protocol,contact].every(x=>x.value.trim()&&x.reportValidity())||![ethics,protocol].every(v=>v.value.startsWith('https://')))return alert('Completa todos los campos y ambos enlaces HTTPS.')
 calls.push({id:crypto.randomUUID(),p:p.id,title:title.value,criteria:criteria.value,schedule:schedule.value,ethics:ethics.value,protocol:protocol.value,contact:contact.value,open:true});render()
 })
 }
 if(!calls.some(c=>c.p===id&&(c.open||coord(id)||applications.some(a=>a.call===c.id&&a.user===user))))add(root,'p','Aún no hay convocatorias abiertas en este proyecto.')
 for(const c of calls.filter(c=>c.p===id&&(c.open||coord(c.p)||applications.some(a=>a.call===c.id&&a.user===user)))){
 const s=section(c.title+' · '+fixture.projects.find(p=>p.id===id).nombre);add(s,'p',c.schedule);add(s,'strong','Cómo se elige al equipo');add(s,'p',c.criteria);add(s,'p','Acompañamiento · '+c.contact)
 for(const [title,url] of [['Código de ética',c.ethics],['Protocolo de género',c.protocol]]){const link=add(s,'a',title+' ↗   ');link.href=url;link.target='_blank';link.rel='noopener noreferrer'}
 if(coord(c.p)){
 const rows=applications.filter(a=>a.call===c.id)
 const row=add(s,'div','','choices')
 button(row,c.open?'Cerrar convocatoria':'Reabrir',()=>{c.open=!c.open;render()})
 if(rows.length)button(row,'CSV para Drive',()=>{const csv=v=>'"'+String(v).replace(/^[\s=+@-]+/,"'").replaceAll('"','""')+'"';download('Postulaciones.csv',['Nombre,Motivación,Disponibilidad,Estado,Justificación',...rows.map(a=>[personLabel(a.user),a.why,a.when,a.status,a.reason].map(csv).join(','))].join('\r\n'))})
 for(const a of rows){
 add(s,'h3',personLabel(a.user));add(s,'p',a.why+' · '+a.when)
 const state=choose(s,'Decisión',opts(['En revisión','Seleccionada','Lista de espera','No seleccionada']));state.value=a.status
 const reason=input(s,'Justificación que verá la persona',a.reason)
 button(s,'Guardar decisión',()=>{if(!reason.value.trim())return alert('Explica el criterio aplicado.');a.status=state.value;a.reason=reason.value.trim();render()})
 }
 }else{
 const existing=applications.find(a=>a.call===c.id&&a.user===user)
 if(existing)add(s,'p',existing.status+' · '+existing.reason)
 else if(c.open){
 const why=input(s,'¿Cómo te gustaría aportar?','','textarea'),when=input(s,'Disponibilidad'),ok=check(s,'Revisé los documentos y autorizo que coordinación lea mi solicitud de prueba.')
 button(s,'Enviar solicitud de prueba',()=>{if(!ok.checked||!why.value.trim()||!when.value.trim())return alert('Completa la solicitud y revisa los documentos.');applications.push({user,call:c.id,why:why.value,when:when.value,status:'En revisión',reason:''});render()})
 }
 }
 }
}
function certificates(){
 add(root,'h2','Mis constancias')
 add(root,'p','Solo aparecen los documentos de ejemplo que coordinación haya habilitado para tu perfil.')
 for(const c of certs.filter(c=>c.id===user)){const s=section(c.project);button(s,'Descargar constancia de ejemplo',()=>download('Constancia-ejemplo.txt',c.text))}
}



let child=false,zoom=1,offset=[0,0],layer='Todo'
function portal(){
 document.body.classList.add('geo')
 const host=add(root,'div','','portal')
 const top=add(host,'div','','maptop')
 add(top,'h2',child?'Explora Colima':'Cartografía viva')
 button(top,child?'Vista general':'Para niñeces',()=>{child=!child;render()},'soft')
 button(top,'＋ Agregar datos',()=>{if(!host.querySelector('.floating'))contribution(host,svg,g,change)})
 button(top,'Más opciones',()=>{mapTab='Descargas';render()},'soft')
 const controls=add(host,'div','','mapfilters')
 for(const k of ['Todo','Proyectos','Próximos eventos'])button(controls,k,()=>{layer=k;render()},layer===k?'':'soft')
 const stage=add(host,'div','','stage')
 stage.innerHTML='<svg viewBox="-30 -25 1070 815" xmlns="http://www.w3.org/2000/svg" aria-label="Municipios de Colima"><g><path data-town="Manzanillo" d="M175,368 176,368 175,368 176,368 176,369 177,369 176,369 176,370 176,369 176,370 175,370 175,371 175,370 175,371 174,371 174,370 173,370 174,370 173,370 174,370 174,369 173,369 173,368 174,368 175,368Z" fill="#adcda0" stroke="#658e71" stroke-width="1.4"/><path data-town="Manzanillo" d="M374,190 374,191 375,191 376,191 377,191 378,192 379,192 380,192 381,192 382,192 382,193 383,193 383,194 384,194 384,195 385,195 386,195 387,195 387,196 388,196 388,197 389,197 390,197 391,197 391,198 390,198 388,199 388,201 389,201 389,200 394,202 398,203 401,204 405,206 408,207 410,205 410,206 412,206 413,207 415,207 418,208 419,209 421,209 427,211 428,211 429,211 432,213 434,214 434,215 432,219 433,219 438,220 438,221 441,221 444,222 446,222 446,223 448,223 449,224 453,225 455,226 457,226 459,227 462,226 463,226 465,226 468,227 472,227 473,227 477,228 475,231 475,232 474,235 477,237 479,238 481,238 482,238 487,240 493,241 498,243 512,241 512,242 514,244 515,244 515,245 517,245 518,246 518,247 522,254 513,264 511,266 501,269 497,270 495,272 489,272 489,274 489,276 491,277 493,279 495,279 496,279 497,280 499,281 499,280 500,281 500,282 501,282 502,284 502,286 500,287 501,287 502,288 504,291 505,292 506,292 508,295 510,296 514,300 515,301 520,306 523,309 527,306 529,308 528,309 534,315 534,317 531,319 526,321 522,325 522,327 524,327 525,329 524,332 521,333 520,335 518,342 517,344 517,346 517,347 523,356 522,357 518,370 522,371 527,378 532,382 536,386 538,387 539,387 539,388 540,388 540,390 541,391 541,392 546,396 548,398 550,400 549,402 549,403 549,405 552,407 550,409 552,413 552,414 552,418 551,419 553,422 555,424 555,425 554,426 553,428 552,429 551,429 550,430 549,430 548,431 547,431 546,434 546,436 546,437 548,437 545,439 544,440 549,448 544,449 540,448 539,448 533,451 532,451 531,450 530,450 530,449 528,447 527,447 526,448 524,447 523,447 519,451 518,453 518,454 517,455 517,456 516,457 515,459 514,460 514,461 513,464 512,464 512,465 511,468 510,469 501,468 500,468 499,467 498,467 498,469 497,470 496,470 495,470 494,470 493,470 492,470 492,471 491,472 490,472 490,473 489,474 489,475 484,486 479,497 478,499 478,500 478,501 477,501 477,502 477,503 477,504 478,504 479,505 478,507 477,507 477,506 476,506 476,507 475,506 473,505 471,504 469,503 468,503 467,503 467,502 466,502 465,502 465,501 464,501 463,501 463,500 462,500 457,498 450,495 442,491 437,489 433,487 429,485 424,483 423,483 422,483 422,482 421,482 420,482 420,481 419,481 418,481 413,479 410,477 404,475 397,473 396,472 395,471 394,471 393,471 392,470 391,470 390,470 389,469 388,469 387,468 385,468 384,467 383,467 382,467 381,466 380,466 379,466 378,465 377,465 376,465 375,464 374,464 373,464 372,463 371,463 370,462 369,462 368,462 367,461 366,461 365,461 364,461 363,462 363,463 363,462 363,461 364,460 363,460 362,460 361,460 360,460 361,460 360,459 360,460 359,460 359,461 359,460 359,459 358,459 358,458 357,458 357,457 356,457 355,457 354,456 353,456 352,455 351,455 349,454 348,454 347,453 346,453 345,452 343,451 342,451 341,451 340,451 339,450 337,449 334,448 332,448 331,447 330,447 329,447 328,446 327,446 326,446 325,445 324,445 323,445 322,445 322,444 321,444 320,444 319,444 318,443 317,443 316,443 315,443 314,443 314,442 313,443 312,442 310,442 309,442 308,442 307,442 307,441 306,441 305,441 304,441 304,442 304,443 303,443 302,443 302,442 301,442 301,441 300,441 299,441 300,441 299,441 299,440 299,439 298,439 299,439 299,438 299,437 299,436 300,436 300,435 299,435 299,434 299,433 298,433 299,433 300,433 299,433 300,432 299,432 300,432 300,433 300,432 301,432 300,431 301,431 301,430 300,430 300,429 301,429 300,429 301,429 301,428 302,428 302,427 303,427 303,426 303,425 303,424 302,424 303,424 303,423 302,423 302,422 302,421 302,420 302,419 302,418 303,418 303,419 303,418 304,418 304,417 304,416 303,416 304,416 304,415 304,414 304,415 304,414 303,414 304,414 304,413 304,414 304,413 304,414 305,414 304,413 305,413 305,414 305,413 306,413 307,413 307,412 308,412 308,411 309,411 309,410 310,410 311,410 311,409 312,409 313,408 313,407 314,407 315,407 315,406 316,406 315,406 315,407 314,407 314,408 314,407 314,408 314,407 315,408 314,408 313,408 313,409 313,410 314,410 314,409 315,409 314,409 315,409 314,409 314,410 313,410 314,410 313,411 314,411 315,411 316,411 316,412 316,411 316,410 317,409 318,408 318,409 317,409 316,410 317,410 316,412 317,412 318,411 317,411 318,411 318,412 318,411 318,412 319,412 319,411 319,412 320,412 320,411 321,411 321,410 322,410 322,409 322,410 323,410 323,409 324,409 324,408 325,408 325,407 324,407 324,406 324,405 325,405 325,404 325,403 326,402 325,401 325,399 325,398 325,397 325,396 324,395 324,394 324,393 323,391 322,390 322,389 322,388 321,388 321,387 320,386 319,385 319,384 318,383 318,382 317,382 317,381 316,381 315,380 314,379 314,378 312,377 311,376 309,375 308,374 307,374 306,373 305,372 304,372 302,371 301,371 301,370 300,370 299,370 298,369 297,369 296,369 295,368 295,369 294,369 293,369 292,369 291,369 291,370 290,370 290,371 289,371 290,371 290,372 291,372 290,372 290,373 291,373 292,372 292,373 291,373 291,374 290,374 289,374 288,375 288,376 288,377 288,378 287,378 288,378 287,379 287,380 287,379 287,380 286,380 286,379 285,379 285,380 284,379 284,380 284,379 283,379 284,379 283,379 284,379 283,379 283,378 283,377 284,377 283,377 283,376 282,376 283,376 283,375 282,375 282,374 283,374 283,373 284,373 285,373 285,372 286,372 286,371 286,370 287,370 287,369 287,368 286,368 286,367 285,368 284,368 284,369 284,368 283,368 283,367 284,367 285,367 285,366 286,366 286,365 286,364 285,364 286,364 286,363 286,362 286,361 285,361 285,360 284,360 284,359 283,359 281,358 279,357 277,357 276,356 274,356 273,356 273,355 272,355 271,355 270,355 269,355 268,355 266,355 265,355 263,355 262,355 261,355 260,356 259,356 258,356 257,356 256,357 254,357 254,358 253,358 252,359 251,359 250,360 250,361 249,362 248,362 248,363 247,364 247,365 247,366 247,367 247,368 248,368 248,369 249,369 249,370 250,370 251,370 252,371 253,371 253,372 253,373 254,374 254,375 254,376 253,376 253,377 252,377 253,377 252,377 252,378 253,378 252,378 252,379 253,379 252,379 251,379 251,380 250,380 250,381 250,382 251,382 250,382 249,382 249,383 250,383 250,384 250,383 250,384 250,385 249,385 249,384 249,383 248,382 248,383 247,383 248,383 248,382 248,381 247,381 247,380 247,379 247,378 246,378 246,377 245,377 245,376 245,375 244,375 244,374 243,374 243,375 243,374 242,374 242,373 242,372 242,371 241,371 241,372 241,371 240,371 240,370 241,370 241,369 240,369 239,369 239,368 238,368 238,369 237,369 237,368 237,367 237,366 236,366 236,367 235,367 234,367 233,367 232,367 231,367 231,368 231,369 230,369 230,370 230,371 229,371 228,371 227,371 227,372 227,373 227,374 226,374 225,374 225,375 224,375 224,376 223,377 223,378 224,378 223,379 223,378 222,378 222,379 221,379 221,378 221,379 221,378 221,377 220,378 220,377 219,377 219,376 219,377 218,377 218,376 218,375 217,374 216,373 215,373 214,373 214,374 214,375 214,376 214,377 214,378 215,378 214,378 215,379 216,379 216,380 216,381 215,381 214,381 215,381 215,382 216,382 215,383 215,384 216,384 215,384 216,384 216,385 215,385 215,386 214,386 215,386 215,385 214,385 213,385 213,386 212,386 213,386 212,386 211,386 212,386 212,385 212,384 211,384 211,383 211,384 211,383 210,383 210,382 210,381 209,381 209,380 209,379 208,379 208,380 207,380 206,380 207,380 207,379 208,379 209,379 208,378 208,377 207,377 206,377 205,377 206,377 206,376 206,375 206,374 207,374 207,373 206,372 206,371 205,371 204,372 203,372 203,371 204,371 205,371 204,370 205,370 204,370 205,370 205,369 204,369 204,368 204,369 204,368 204,369 205,369 205,368 204,368 204,367 205,367 204,367 204,366 204,365 203,364 202,364 201,363 200,363 200,364 200,363 199,363 199,364 199,363 199,362 198,362 198,363 197,363 196,362 195,362 195,363 195,362 195,363 194,363 194,362 193,362 192,362 192,363 191,363 190,363 190,362 189,362 188,362 189,362 189,361 188,361 187,361 187,360 188,360 188,359 187,359 187,358 186,358 185,357 184,357 183,356 182,356 181,355 179,354 178,353 177,353 176,352 174,351 173,351 172,351 171,350 170,350 169,350 168,349 167,349 166,349 165,349 164,348 163,348 161,347 155,346 151,344 150,344 148,343 146,343 143,342 140,341 135,340 129,338 121,336 118,335 112,334 110,333 105,332 100,332 97,331 95,331 93,330 88,330 87,330 85,329 82,329 81,328 79,328 76,327 72,326 67,324 66,324 64,323 62,322 59,321 57,320 55,319 54,319 52,318 50,317 48,317 47,316 45,316 43,315 41,314 40,314 39,314 39,313 38,313 37,313 36,313 36,312 35,312 34,312 32,311 30,311 29,310 28,310 27,310 27,309 26,309 25,309 24,309 24,308 22,308 21,308 20,307 19,307 18,307 17,307 17,306 16,306 15,306 14,306 13,306 12,305 10,305 9,305 8,305 8,306 8,305 8,304 8,303 8,302 9,301 9,299 10,299 10,298 11,298 11,299 12,299 12,300 12,301 13,301 14,301 15,300 16,300 16,299 15,299 16,299 16,298 15,297 14,296 15,296 15,295 14,295 14,294 13,294 14,294 14,293 16,291 16,292 17,292 17,293 17,294 18,294 18,295 19,296 19,297 20,297 20,298 21,298 22,298 23,298 24,298 25,298 26,298 26,299 27,299 28,299 28,300 29,300 30,300 31,300 32,300 32,301 33,300 33,301 34,301 34,300 34,301 34,300 35,300 36,300 37,300 38,300 38,301 39,301 40,302 41,302 42,302 42,303 43,303 44,303 45,304 46,304 47,304 48,305 49,305 51,306 52,306 52,307 53,307 54,307 55,307 56,307 56,308 57,309 57,308 58,308 58,309 59,309 59,308 59,307 60,307 60,306 61,306 60,305 61,304 62,304 63,303 64,303 65,303 65,302 66,302 67,302 67,303 67,304 68,304 69,304 69,305 69,306 69,307 69,308 69,309 69,310 69,311 68,311 68,312 67,312 66,313 67,314 68,314 68,315 68,316 68,317 69,318 69,319 70,319 71,319 72,319 73,319 73,320 72,321 72,322 71,322 71,323 71,324 72,324 73,324 74,325 74,324 75,324 76,325 77,325 78,326 79,327 80,327 81,327 82,327 83,327 84,327 85,327 85,328 86,328 88,329 89,329 90,329 91,328 92,327 93,326 93,325 93,323 93,322 93,320 94,319 94,318 93,318 92,317 91,317 90,317 89,318 88,318 87,317 86,317 85,317 85,316 85,315 85,314 85,313 85,312 85,311 85,310 85,309 84,308 84,307 83,306 82,305 82,304 82,303 83,302 84,302 84,301 84,300 85,300 85,299 86,299 87,298 88,298 89,297 90,297 91,297 92,297 92,298 93,298 93,299 94,300 94,301 94,303 95,304 96,305 97,305 98,305 99,304 100,304 100,303 101,303 101,302 102,301 102,300 103,299 103,298 103,297 103,295 103,294 103,293 103,292 103,291 104,290 106,289 107,288 108,287 108,286 109,285 109,284 109,283 109,282 108,282 108,281 107,281 107,280 107,279 107,278 107,277 107,276 106,275 106,274 106,273 106,272 107,271 107,270 107,269 108,269 108,268 109,268 110,269 111,269 111,270 112,270 113,270 113,269 114,269 115,268 115,267 115,266 115,265 114,264 114,263 115,262 115,261 115,260 116,259 117,259 117,258 117,257 118,257 118,256 119,255 119,254 119,253 120,253 121,252 122,251 123,250 123,249 124,249 124,248 125,248 126,247 127,247 128,246 129,245 130,245 130,244 131,244 132,243 132,242 133,242 134,241 135,240 135,238 136,238 136,236 136,235 137,235 138,234 139,234 140,234 141,233 143,233 144,233 145,233 145,234 146,235 147,236 148,237 149,238 150,240 151,241 151,242 152,243 152,244 153,244 154,244 155,246 156,246 156,247 157,247 158,247 159,246 159,245 160,245 161,244 161,243 161,242 162,241 162,240 163,240 164,239 165,239 165,238 166,238 167,238 168,239 170,240 171,241 171,242 172,242 172,243 173,243 173,244 173,245 173,246 173,247 173,248 173,249 172,250 173,250 173,251 172,252 172,254 172,256 172,257 173,259 173,260 174,260 176,260 177,259 178,258 179,258 180,256 180,255 181,254 182,253 182,252 183,252 184,252 184,253 185,253 185,254 186,255 186,256 186,257 186,258 186,259 186,260 187,260 187,261 188,260 189,260 189,259 190,259 191,259 192,259 193,259 193,258 194,258 194,257 194,256 195,255 194,254 194,253 194,252 193,252 193,251 192,251 192,250 191,249 191,248 191,247 191,246 192,246 192,245 193,245 194,245 194,244 195,245 196,245 196,246 197,246 197,245 198,245 199,244 200,244 200,243 199,242 199,241 198,241 198,240 198,239 197,239 197,238 197,237 197,236 198,235 199,234 200,234 201,234 202,234 203,234 204,234 205,234 206,234 207,234 207,233 208,233 209,233 210,233 211,233 211,232 212,232 213,231 214,231 215,231 215,230 215,229 215,228 216,228 216,227 216,226 217,225 216,224 216,223 216,222 215,222 215,221 214,220 214,219 213,219 214,218 215,217 216,217 217,217 218,217 219,217 220,217 221,217 222,217 223,216 224,216 225,216 226,215 226,214 227,214 227,215 228,215 228,216 229,216 229,217 230,217 230,216 231,216 232,216 233,215 234,215 234,214 235,214 235,213 235,212 236,212 237,211 238,211 239,211 240,211 241,211 242,210 243,210 244,209 245,209 245,208 246,209 247,209 247,210 248,210 248,211 248,212 247,213 247,214 246,214 246,215 245,215 245,216 245,217 244,217 244,218 244,219 245,219 245,220 244,221 244,222 243,222 243,223 244,224 244,225 245,225 244,226 244,227 245,227 245,228 246,228 246,227 247,226 247,225 248,225 249,225 249,224 250,224 251,224 252,224 253,223 253,224 254,224 254,223 255,223 256,224 257,224 257,223 258,223 259,223 260,223 260,222 260,221 261,221 261,220 262,220 262,219 263,219 263,218 264,217 265,216 266,216 266,215 267,215 268,215 269,215 270,216 271,216 271,217 272,217 273,218 274,218 275,219 275,220 276,220 276,221 276,222 276,223 276,224 275,225 276,226 277,226 278,226 278,225 279,225 280,225 280,224 281,224 281,223 282,223 282,222 283,222 283,221 283,220 284,220 284,219 285,218 285,217 286,216 287,215 288,214 289,213 289,212 290,212 290,211 291,211 291,210 291,209 292,209 292,208 293,208 294,208 295,208 296,208 297,208 298,209 299,210 300,210 300,211 301,210 302,210 303,210 304,210 304,211 305,211 306,212 307,212 307,213 308,213 308,214 309,214 309,215 310,216 311,215 311,216 312,216 313,216 314,216 315,216 315,217 316,217 317,216 318,216 318,215 318,214 319,213 319,212 319,211 319,209 319,208 320,208 320,207 321,207 322,206 323,205 324,204 325,204 326,204 327,203 328,203 328,202 328,201 329,201 329,200 329,199 329,198 329,197 330,197 331,196 332,196 333,196 334,196 335,197 336,197 337,198 338,199 339,199 339,200 339,201 339,202 340,202 341,202 342,201 343,200 342,199 342,198 342,197 343,197 344,196 345,196 345,197 346,197 346,198 347,198 348,198 349,198 350,198 351,198 352,198 352,197 353,197 354,196 354,195 355,195 356,194 357,194 357,193 358,193 359,193 359,192 359,191 360,191 360,190 359,189 360,189 361,189 362,189 363,189 364,190 366,190 367,190 368,190 369,189 370,189 371,188 372,189 373,189 373,190 374,190Z" fill="#adcda0" stroke="#658e71" stroke-width="1.4"/><path data-town="Coquimatlán" d="M534,197 536,197 536,198 537,198 538,198 539,198 539,199 539,200 540,200 540,201 539,202 539,203 540,203 541,203 541,205 542,205 543,205 544,204 544,205 545,205 545,206 546,206 547,205 548,205 549,205 550,205 550,206 553,207 556,210 565,209 566,208 570,207 572,208 582,210 584,214 585,214 588,214 600,210 604,209 609,207 610,208 613,210 616,212 618,213 620,214 622,216 624,217 625,218 627,219 628,219 630,222 628,227 630,228 631,229 634,228 641,226 645,227 645,229 645,231 651,234 652,234 659,238 662,238 664,238 665,238 666,238 667,239 668,239 669,239 670,239 670,238 671,238 672,238 673,238 674,238 674,239 675,240 680,240 686,240 688,240 696,241 697,241 701,241 703,242 704,242 704,241 704,242 704,244 703,245 701,249 701,250 700,253 701,254 703,256 703,260 703,262 704,262 704,265 705,265 705,267 708,268 708,266 707,265 707,264 706,264 705,263 704,263 704,262 704,261 703,260 704,257 704,256 704,255 704,254 703,253 702,251 704,250 705,247 705,246 705,244 706,243 706,242 708,240 708,239 708,238 708,237 709,235 709,234 710,234 710,236 711,236 712,236 713,236 713,237 714,237 715,238 716,238 717,238 718,238 718,239 719,238 720,238 721,238 724,239 727,239 728,239 728,240 729,239 729,238 730,237 731,236 730,235 731,235 731,234 732,233 733,233 733,232 734,232 735,231 736,230 737,230 739,232 743,235 743,236 743,237 743,238 744,238 745,238 745,239 746,239 746,240 747,240 747,241 748,241 748,240 752,240 753,240 753,242 752,242 751,243 750,243 749,243 746,244 745,245 750,248 753,249 753,250 753,249 754,249 754,248 755,248 755,247 755,246 755,245 756,246 757,246 757,247 757,248 758,248 758,249 758,250 759,251 759,252 760,252 761,252 761,253 760,253 759,253 759,254 758,254 757,254 755,255 754,255 753,256 751,256 752,256 752,257 753,257 754,258 755,258 755,259 756,259 757,259 757,260 759,260 759,261 758,261 758,263 758,267 759,267 759,268 759,269 759,270 759,271 758,271 758,272 757,272 757,273 756,273 755,273 754,273 754,274 754,275 754,276 753,277 752,277 752,278 752,279 752,280 753,280 754,280 755,280 755,281 755,282 754,282 755,283 754,290 753,294 752,300 752,306 754,312 754,315 754,317 754,320 750,318 749,317 747,316 746,319 744,323 744,324 743,324 743,325 741,330 740,330 740,329 739,329 738,327 734,330 733,331 732,332 731,332 718,340 717,341 724,353 729,357 740,367 745,373 749,378 752,382 752,384 751,388 751,391 750,394 748,394 746,394 747,399 748,402 750,403 752,404 752,406 752,407 751,407 750,407 747,407 705,416 700,418 696,418 695,418 694,418 693,419 691,419 692,397 692,390 692,389 688,383 692,385 695,386 696,382 697,380 697,378 698,369 698,367 698,365 695,366 694,366 693,367 692,366 690,368 682,371 681,370 681,369 679,369 675,363 670,362 669,361 670,361 670,360 671,360 670,359 671,359 670,358 670,357 670,356 669,355 669,354 669,353 669,354 668,355 668,356 668,357 667,357 667,358 666,358 665,358 666,359 666,360 666,361 664,362 663,363 662,363 662,364 662,365 661,366 660,367 659,368 659,369 658,369 658,370 658,371 658,372 658,373 659,374 657,374 651,371 647,368 646,368 643,365 640,363 640,364 639,363 639,362 638,362 637,362 637,361 636,360 635,359 631,358 630,358 629,358 628,358 627,357 626,356 625,356 624,356 623,356 622,356 620,356 618,356 617,356 616,356 615,356 614,357 613,357 613,358 612,358 611,358 610,357 609,357 608,357 607,357 606,357 606,356 605,355 605,354 605,353 604,353 603,353 602,353 601,353 600,352 599,352 598,351 598,350 597,350 597,349 595,349 591,346 590,345 589,345 588,343 586,344 585,343 583,343 583,344 582,344 581,345 580,345 578,344 577,344 576,344 575,344 574,344 573,345 573,344 572,344 572,343 571,343 570,343 569,343 569,342 570,340 569,340 567,340 566,340 565,340 563,340 563,339 560,338 559,336 558,336 555,336 554,336 554,335 553,334 551,334 547,331 546,329 545,329 544,327 543,328 542,328 541,328 540,328 539,327 538,326 537,326 537,327 537,328 536,327 534,327 533,326 534,326 534,325 533,325 532,325 532,326 531,326 532,327 531,327 530,326 529,327 524,327 522,327 522,325 526,321 531,319 534,317 534,315 528,309 529,308 527,306 523,309 520,306 515,301 514,300 510,296 508,295 506,292 505,292 504,291 502,288 501,287 500,287 502,286 502,284 501,282 500,282 500,281 499,280 499,281 497,280 496,279 495,279 493,279 491,277 489,276 489,274 489,272 495,272 497,270 501,269 511,266 513,264 522,254 518,247 518,246 527,243 530,242 531,241 534,243 537,242 538,241 538,239 540,235 541,235 541,234 541,233 542,232 544,231 546,228 547,226 548,225 548,219 545,220 540,222 538,221 533,221 531,221 531,219 530,219 529,216 528,214 528,212 524,215 523,215 522,216 521,216 520,216 520,215 518,211 517,211 520,210 520,209 523,207 525,207 526,207 526,206 527,206 526,206 526,205 526,204 525,204 525,203 524,203 523,202 523,201 523,200 523,199 522,198 522,197 523,197 525,197 525,196 526,196 526,195 527,195 527,194 528,194 528,195 529,195 530,195 530,194 531,194 532,193 534,197Z" fill="#c8ddab" stroke="#658e71" stroke-width="1.4"/><path data-town="Tecomán" d="M670,358 671,359 670,359 671,360 670,360 670,361 669,361 670,362 675,363 679,369 681,369 681,370 682,371 690,368 692,366 693,367 694,366 695,366 698,365 698,367 698,369 697,378 697,380 696,382 695,386 692,385 688,383 692,389 692,390 692,397 691,419 693,419 694,418 695,418 696,418 700,418 705,416 747,407 750,407 751,407 752,407 752,406 752,404 750,403 748,402 747,399 746,394 748,394 750,394 751,391 760,390 760,391 760,392 760,393 759,393 759,394 759,395 758,395 758,396 759,397 763,399 764,400 762,402 761,402 761,403 759,407 759,408 760,409 760,410 760,411 760,412 760,413 761,414 761,415 761,416 761,417 762,417 762,419 762,420 762,421 762,422 761,424 761,426 761,427 761,428 762,429 763,431 763,433 764,435 761,440 762,440 762,442 762,443 762,444 763,457 763,458 754,459 754,460 756,472 756,477 756,478 756,480 751,496 758,501 759,501 763,503 761,505 760,506 759,506 758,507 758,508 757,508 767,510 769,503 778,506 776,509 770,515 768,519 767,520 766,520 762,524 761,526 758,530 758,531 760,532 761,531 761,529 762,529 763,529 763,528 764,527 765,525 768,527 765,531 764,532 764,533 763,535 765,536 781,537 781,536 782,531 783,530 785,530 786,530 787,530 787,531 787,533 787,536 788,538 788,540 789,541 786,543 786,544 787,544 788,543 789,542 791,543 792,540 794,538 795,538 796,539 797,542 797,541 797,540 797,539 796,538 796,537 795,536 795,535 795,534 796,534 801,540 803,544 804,543 805,543 806,543 807,543 807,544 808,544 809,544 810,544 811,544 811,550 813,551 815,551 816,552 818,552 816,554 821,557 823,558 822,559 824,560 825,560 825,559 827,560 827,559 829,560 830,560 831,561 830,562 830,564 829,565 827,570 825,575 831,579 838,581 840,582 843,584 844,584 846,581 854,586 859,589 858,592 860,593 861,596 866,599 881,608 882,609 883,611 884,612 885,613 885,614 885,615 885,617 885,618 885,620 884,621 884,622 884,623 885,624 885,626 885,627 886,628 886,629 886,630 884,633 883,634 882,635 880,637 879,639 878,639 877,640 876,640 875,640 874,641 872,644 872,645 871,646 870,646 869,646 868,646 867,646 865,647 864,647 863,648 862,649 860,651 859,651 858,652 857,651 856,651 855,650 854,649 852,650 851,650 850,650 849,651 848,651 847,652 846,653 845,654 844,654 843,654 842,654 841,655 840,655 838,654 837,655 836,655 836,656 835,657 834,660 833,663 833,664 832,666 832,667 832,668 830,670 829,671 828,671 827,671 826,670 824,670 823,670 822,670 821,670 820,671 819,671 819,672 818,674 817,676 817,678 818,679 818,680 818,681 817,683 817,684 816,686 816,687 815,688 815,689 814,690 814,691 813,692 812,693 811,693 810,694 810,695 809,697 809,698 808,699 808,700 807,702 807,704 806,705 806,707 804,709 802,710 801,710 799,711 798,713 798,715 797,716 797,717 796,718 795,719 794,720 793,720 792,720 790,721 790,722 789,723 789,724 789,725 789,726 790,726 790,728 790,729 790,730 790,731 789,731 789,732 788,732 788,731 787,731 788,731 788,730 787,729 787,728 787,727 786,727 786,726 785,724 781,721 780,718 777,715 774,713 771,710 769,708 768,708 758,697 748,687 744,683 737,678 735,676 728,670 724,667 721,665 718,663 716,661 715,660 713,659 710,657 709,656 706,654 700,649 691,643 675,632 659,622 642,611 629,602 622,598 617,595 614,593 613,592 612,591 611,590 610,589 609,588 608,588 608,587 607,586 607,585 606,585 606,584 605,584 605,583 604,582 603,581 602,580 601,580 601,579 600,578 599,578 598,577 598,576 598,575 599,573 597,572 598,570 601,567 605,568 606,567 608,566 609,564 609,563 611,561 612,561 613,561 613,560 613,559 613,558 613,557 613,556 613,554 614,553 614,552 614,551 614,550 614,548 614,547 614,545 613,542 613,540 613,538 614,536 615,536 615,534 616,533 616,532 616,531 616,530 617,530 618,529 619,529 619,528 619,527 620,526 620,525 619,525 620,525 620,524 620,522 620,519 620,518 620,517 620,516 619,515 619,513 619,512 619,511 619,510 619,509 619,508 618,508 619,507 620,506 621,505 621,504 621,503 621,502 620,500 619,499 619,498 618,497 618,496 619,495 620,495 621,495 622,494 623,494 624,495 625,495 626,495 626,494 628,494 629,494 630,494 631,494 632,494 632,493 633,493 633,492 634,492 635,491 637,490 637,489 637,488 638,488 637,485 638,485 638,484 639,483 638,481 638,480 638,479 638,478 639,478 639,477 639,476 639,475 639,474 640,473 640,472 640,471 641,468 642,468 643,464 644,463 644,462 644,461 644,459 644,456 644,455 644,454 644,453 644,452 644,450 643,450 642,450 643,449 643,448 643,447 643,446 642,446 642,444 641,444 641,443 642,442 642,441 642,440 643,440 643,439 644,436 645,434 645,433 646,432 645,430 645,429 645,427 646,428 647,428 644,426 642,426 642,422 643,418 644,418 644,417 644,416 643,415 644,413 644,412 644,410 644,409 644,407 645,405 645,404 647,401 649,399 649,397 650,396 650,394 650,393 651,392 652,391 652,389 653,388 654,386 654,384 655,384 654,383 654,382 655,382 656,380 658,377 659,374 658,373 658,372 658,371 658,370 658,369 659,369 659,368 660,367 661,366 662,365 662,364 662,363 663,363 664,362 666,361 666,360 666,359 665,358 666,358 667,358 667,357 668,357 668,356 668,355 669,354 669,353 669,354 669,355 670,356 670,357 670,358Z" fill="#d4df9f" stroke="#658e71" stroke-width="1.4"/><path data-town="Cuauhtémoc" d="M892,36 891,37 892,37 892,38 892,39 891,40 891,41 891,42 890,42 890,43 891,43 891,44 890,44 890,45 890,46 890,47 889,47 889,48 890,48 890,49 891,49 891,50 891,51 892,51 892,52 893,52 894,52 895,52 895,53 895,54 895,55 896,55 896,56 897,56 898,56 899,56 899,57 900,57 900,58 901,58 901,59 902,60 902,61 902,62 903,63 903,64 904,64 903,65 904,65 904,64 904,65 905,65 905,66 905,65 906,66 907,67 907,68 908,68 908,69 909,69 909,70 909,71 910,71 910,72 911,72 911,73 912,74 913,74 913,75 913,76 913,77 913,78 914,79 915,79 915,80 916,81 917,81 918,81 919,81 919,82 919,83 920,83 920,84 919,84 920,85 920,86 920,87 920,88 920,89 920,90 919,90 920,90 920,91 920,92 921,92 921,93 921,94 922,95 922,96 921,96 921,97 921,98 921,99 922,99 923,99 923,100 923,101 923,102 923,103 924,103 924,104 925,104 926,105 926,106 926,105 927,106 927,107 928,107 929,107 930,107 931,107 931,106 931,105 932,105 932,106 933,106 934,106 934,105 935,105 936,105 936,106 937,106 938,106 938,107 938,108 939,108 939,109 939,110 939,111 940,111 941,111 941,112 941,113 942,113 943,113 943,114 944,114 945,114 945,115 946,115 946,116 947,117 948,117 948,118 949,118 949,119 949,120 949,121 950,121 951,121 951,122 952,122 953,122 953,123 953,124 953,125 954,125 954,126 954,127 954,128 954,129 955,129 956,129 956,130 955,130 956,130 957,129 957,130 957,131 958,131 958,132 959,132 959,133 960,133 960,134 961,135 961,136 962,136 962,137 962,138 963,138 963,139 964,139 964,140 964,141 965,142 965,143 965,144 965,145 964,145 965,145 965,146 965,147 965,148 966,148 966,149 967,149 968,149 968,150 968,151 969,150 970,150 969,150 969,151 969,152 970,152 971,152 971,153 971,154 972,154 973,154 974,154 975,154 975,155 975,154 975,155 976,155 977,155 977,156 978,156 979,156 979,157 980,157 981,158 981,159 982,159 982,160 983,160 984,161 985,161 985,160 986,159 986,158 987,158 988,158 988,159 989,159 990,159 991,159 991,160 990,160 990,161 991,161 992,162 992,163 993,163 993,164 994,164 995,165 995,166 995,167 995,168 995,169 994,170 994,171 994,172 995,172 995,173 995,174 995,175 994,175 994,176 993,177 992,177 992,178 992,179 991,179 990,179 989,180 988,181 988,182 988,183 989,183 989,184 990,184 991,185 992,186 992,187 992,188 992,189 992,190 992,191 991,191 991,192 990,192 989,191 989,190 988,190 987,191 986,191 985,191 985,192 984,192 984,193 984,194 984,195 984,196 983,197 983,198 983,199 982,199 982,200 981,199 980,199 980,200 979,201 979,202 978,202 977,202 977,203 976,203 977,203 977,204 977,205 978,205 978,206 979,206 979,207 979,208 978,208 978,209 978,210 978,211 979,212 978,212 978,213 978,214 978,215 978,216 978,217 978,218 978,219 978,220 977,220 978,221 978,222 978,223 978,224 977,224 977,225 977,226 977,227 977,228 978,228 978,227 978,228 979,228 978,229 978,230 978,231 978,232 978,233 978,234 978,235 978,236 979,237 979,238 980,238 980,239 980,240 979,241 979,242 978,242 978,243 977,243 977,244 978,245 978,246 977,246 977,247 976,247 976,248 976,249 976,250 976,251 977,251 977,252 978,252 978,253 979,253 979,254 979,255 978,255 978,256 978,257 978,258 978,259 978,260 979,260 979,261 979,262 978,262 978,263 977,263 976,264 975,264 975,265 975,266 975,267 974,267 974,268 973,268 973,269 972,269 972,270 972,271 970,271 969,271 968,272 967,272 965,272 964,272 962,272 961,272 959,272 957,271 952,271 951,271 950,272 949,272 945,271 944,271 942,271 940,271 938,271 934,271 933,271 933,272 931,271 930,271 929,270 929,269 929,268 928,266 927,263 927,261 926,262 923,260 922,261 921,262 920,262 920,263 919,263 918,263 917,263 916,264 915,264 914,264 913,264 913,265 912,265 911,265 907,267 906,267 905,268 905,267 904,267 903,267 903,268 902,269 902,268 901,268 901,269 900,269 901,270 901,271 900,271 899,271 899,272 899,273 898,273 897,272 897,273 896,273 896,274 896,275 895,275 894,276 893,276 893,275 892,275 892,276 893,277 892,277 891,277 891,276 890,277 889,277 888,278 889,278 889,279 888,279 888,278 887,278 886,278 886,279 885,279 885,278 885,279 884,279 883,279 883,280 882,280 882,281 882,282 881,282 881,281 880,281 879,282 879,283 878,283 878,284 877,284 877,285 877,284 876,284 876,285 876,286 875,286 874,286 873,286 873,287 873,288 872,288 872,289 872,290 871,290 870,290 870,291 869,291 868,291 867,291 867,292 868,292 868,293 867,293 867,294 867,295 866,295 866,296 866,295 865,295 865,294 864,294 863,294 863,293 864,293 863,292 863,293 862,293 862,294 861,292 861,291 861,290 861,291 864,287 865,286 867,283 870,280 869,280 868,279 863,277 859,275 857,274 857,273 858,273 859,273 859,272 858,272 858,271 859,271 859,270 860,270 860,271 860,270 861,270 861,269 860,269 860,268 860,267 860,266 861,265 862,265 862,264 862,263 861,263 861,262 860,262 860,261 860,260 860,259 861,259 860,258 860,257 858,257 858,258 856,258 855,258 852,259 849,260 850,259 848,259 848,258 846,258 844,257 843,257 842,256 841,256 840,256 841,255 841,254 841,253 841,251 840,251 840,250 841,250 843,248 847,244 850,241 853,239 854,237 851,237 851,236 851,235 852,234 853,233 853,232 852,232 852,231 852,230 851,226 850,225 849,225 847,225 846,226 845,227 845,226 842,225 841,226 839,227 837,228 835,230 834,230 833,229 831,228 830,226 831,225 831,224 832,224 833,223 833,222 834,222 835,221 836,221 836,220 837,217 838,216 839,215 840,215 840,214 841,213 841,212 841,211 842,211 842,210 842,209 843,207 844,206 844,205 844,203 843,203 843,202 844,202 843,201 844,200 845,198 845,197 846,196 846,195 847,195 847,194 848,194 848,193 849,192 849,191 850,191 850,190 849,190 849,189 848,189 849,189 849,188 850,188 851,188 852,188 852,187 852,186 852,184 852,183 851,181 850,181 849,181 846,180 845,179 843,179 841,178 839,178 838,177 837,177 838,175 839,173 840,172 840,171 841,171 841,170 841,169 841,168 841,167 841,166 842,166 839,166 838,165 838,166 838,167 837,168 834,168 833,168 831,168 830,167 828,166 828,164 829,162 830,160 830,158 831,158 832,159 833,160 836,161 838,162 838,161 838,160 839,159 839,158 840,158 840,157 840,156 840,155 841,155 841,154 842,153 842,152 843,151 843,150 844,150 843,149 842,148 841,147 841,146 842,146 842,145 843,143 842,140 841,140 840,139 839,137 841,135 837,134 837,133 837,132 837,131 837,130 838,130 838,129 839,129 839,128 840,128 840,127 840,126 841,125 841,124 842,124 842,123 842,122 842,121 842,120 843,120 843,119 844,119 844,118 845,118 845,116 847,119 848,120 850,120 852,118 852,119 853,119 854,119 854,120 855,120 855,121 855,122 856,123 856,124 857,124 857,123 857,122 857,121 858,121 858,120 858,119 859,119 859,118 860,118 860,117 860,116 860,115 859,114 858,113 858,112 858,110 859,110 860,109 862,108 863,106 862,105 864,105 863,104 863,103 862,101 862,100 861,101 861,100 861,99 861,97 861,96 861,95 861,94 861,93 862,93 862,92 862,90 862,89 863,89 863,88 861,88 859,88 856,87 851,87 848,87 847,86 845,86 843,86 842,85 843,83 843,80 843,78 843,76 841,75 841,74 841,73 844,73 844,72 845,69 846,66 845,64 846,59 847,58 852,57 852,55 853,55 857,55 858,55 863,52 864,51 867,51 864,47 870,43 871,44 872,47 871,50 871,51 872,54 873,53 873,52 873,51 876,48 877,48 879,40 880,40 881,38 892,36Z" fill="#abd3b2" stroke="#658e71" stroke-width="1.4"/><path data-town="Minatitlán" d="M523,28 532,28 535,32 542,39 544,40 548,42 549,42 550,42 551,43 552,43 553,44 554,44 555,45 556,45 557,46 558,46 559,47 560,47 561,47 563,48 564,48 565,48 566,49 567,49 569,50 570,50 574,53 576,50 581,51 583,51 584,51 584,49 585,48 595,48 595,51 596,55 598,58 599,61 603,66 617,70 631,73 639,76 644,78 647,79 656,83 656,84 657,84 657,85 658,85 658,86 659,86 659,87 660,87 661,87 661,88 662,88 662,89 663,89 663,90 664,90 664,91 664,92 665,92 666,92 667,92 668,92 668,93 668,94 668,95 668,96 669,97 669,98 669,99 669,100 669,102 667,107 667,108 670,117 671,118 670,124 670,125 669,133 669,134 668,140 671,149 667,152 657,162 656,163 655,163 654,163 653,163 652,163 651,163 651,164 651,165 650,164 649,164 649,163 648,163 643,148 647,144 646,143 644,145 626,157 627,159 626,159 624,158 624,157 621,155 615,153 614,153 612,152 610,152 607,147 606,145 605,145 602,146 600,145 599,145 599,144 596,143 595,143 594,143 594,144 593,144 593,145 592,144 590,144 589,144 590,145 588,146 587,157 582,156 578,155 575,154 575,156 575,158 575,159 576,161 576,164 575,166 572,167 571,167 570,169 570,170 569,171 568,174 567,175 565,175 564,176 562,177 559,182 556,183 555,183 555,184 555,185 554,185 553,185 553,186 553,187 553,188 554,189 555,190 555,191 556,191 556,192 557,192 556,193 556,194 556,195 555,195 555,196 554,197 554,200 553,201 553,202 553,203 552,203 550,206 550,205 549,205 548,205 547,205 546,206 545,206 545,205 544,205 544,204 543,205 542,205 541,205 541,203 540,203 539,203 539,202 540,201 540,200 539,200 539,199 539,198 538,198 537,198 536,198 536,197 534,197 532,193 531,194 530,194 530,195 529,195 528,195 528,194 527,194 527,195 526,195 526,196 525,196 525,197 523,197 522,197 522,198 523,199 523,200 523,201 523,202 524,203 525,203 525,204 526,204 526,205 526,206 527,206 526,206 526,207 525,207 523,207 520,209 520,210 517,211 518,211 520,215 520,216 521,216 522,216 523,215 524,215 528,212 528,214 529,216 530,219 531,219 531,221 533,221 538,221 540,222 545,220 548,219 548,225 547,226 546,228 544,231 542,232 541,233 541,234 541,235 540,235 538,239 538,241 537,242 534,243 531,241 530,242 527,243 518,246 517,245 515,245 515,244 514,244 512,242 512,241 498,243 493,241 487,240 482,238 481,238 479,238 477,237 474,235 475,232 475,231 477,228 473,227 472,227 468,227 465,226 463,226 462,226 459,227 457,226 455,226 453,225 449,224 448,223 446,223 446,222 444,222 441,221 438,221 438,220 433,219 432,219 434,215 434,214 432,213 429,211 428,211 427,211 421,209 419,209 418,208 415,207 413,207 412,206 410,206 410,205 408,207 405,206 401,204 398,203 394,202 389,200 389,201 388,201 388,199 390,198 391,198 391,197 391,198 392,198 393,198 393,197 393,198 394,198 394,199 394,200 395,200 396,200 396,199 397,199 397,198 398,198 398,197 399,197 400,197 401,197 401,198 402,198 403,198 403,199 404,199 405,199 405,198 405,197 406,196 407,196 407,197 408,197 408,198 409,199 410,200 411,200 412,200 412,201 413,201 413,202 414,202 415,203 416,203 416,204 416,205 416,206 417,206 418,206 418,205 419,204 419,203 419,202 419,201 419,200 419,199 418,198 418,197 419,197 420,196 421,196 422,196 423,196 423,195 422,195 422,194 422,193 423,193 424,193 425,193 425,192 426,192 426,191 427,191 426,190 425,190 425,189 426,189 426,188 427,188 428,188 429,188 430,187 431,187 432,187 433,187 433,188 434,187 434,188 435,188 435,189 436,189 436,190 436,191 436,192 435,192 436,192 437,192 438,192 439,192 440,192 440,193 440,194 440,195 440,196 441,196 441,197 442,196 443,195 443,194 443,193 444,192 444,191 444,190 445,190 445,189 446,189 447,189 448,189 448,188 448,187 448,186 449,186 449,187 450,187 451,187 452,187 453,188 454,188 454,189 455,189 456,189 456,188 456,187 457,187 457,186 458,186 458,185 459,185 460,186 460,187 461,187 461,188 462,188 463,188 463,187 463,186 462,185 463,185 463,184 463,183 464,183 464,182 465,182 465,181 466,181 467,181 467,182 467,183 468,184 468,183 469,183 470,182 471,182 471,181 472,182 473,182 474,182 473,181 473,180 472,180 472,179 471,178 471,177 472,176 473,176 473,175 474,175 474,176 474,175 473,175 473,174 472,174 469,166 465,154 465,152 469,150 475,147 477,137 479,134 483,129 484,129 489,126 493,123 499,119 500,118 503,108 504,106 505,105 505,99 507,97 516,82 510,84 508,85 509,84 508,83 508,82 508,81 507,80 506,80 506,79 505,78 505,77 504,77 503,76 504,73 511,43 512,42 512,41 513,41 514,41 515,41 515,40 516,40 517,40 518,38 519,38 519,37 519,36 520,35 520,34 521,33 521,32 522,31 522,30 523,28Z" fill="#bfd99b" stroke="#658e71" stroke-width="1.4"/><path data-town="Colima" d="M837,177 838,177 839,178 841,178 843,179 845,179 846,180 849,181 850,181 851,181 852,183 852,184 852,186 852,187 852,188 851,188 850,188 849,188 849,189 848,189 849,189 849,190 850,190 850,191 849,191 849,192 848,193 848,194 847,194 847,195 846,195 846,196 845,197 845,198 844,200 843,201 844,202 843,202 843,203 844,203 844,205 844,206 843,207 842,209 842,210 842,211 841,211 841,212 841,213 840,214 840,215 839,215 838,216 837,217 836,220 836,221 835,221 834,222 833,222 833,223 832,224 831,224 831,225 830,226 831,228 833,229 834,230 835,230 837,228 839,227 841,226 842,225 845,226 845,227 846,226 847,225 849,225 850,225 851,226 852,230 852,231 852,232 853,232 853,233 852,234 851,235 851,236 851,237 854,237 853,239 850,241 847,244 843,248 841,250 840,250 840,251 841,251 841,253 841,254 841,255 840,256 841,256 842,256 843,257 844,257 846,258 848,258 848,259 850,259 849,260 852,259 855,258 856,258 858,258 858,257 860,257 860,258 861,259 860,259 860,260 860,261 860,262 861,262 861,263 862,263 862,264 862,265 861,265 860,266 860,267 860,268 860,269 861,269 861,270 860,270 860,271 860,270 859,270 859,271 858,271 858,272 859,272 859,273 858,273 857,273 857,274 859,275 863,277 868,279 869,280 870,280 867,283 865,286 864,287 861,291 861,290 861,291 861,292 862,294 862,293 863,293 863,292 864,293 863,293 863,294 864,294 865,294 865,295 866,295 866,296 866,295 867,295 867,294 867,293 868,293 868,292 867,292 867,291 868,291 869,291 870,291 870,290 871,290 872,290 872,289 872,288 873,288 873,287 873,286 874,286 875,286 876,286 876,285 876,284 877,284 877,285 877,284 878,284 878,283 879,283 879,282 880,281 881,281 881,282 882,282 882,281 882,280 883,280 883,279 884,279 885,279 885,278 885,279 886,279 886,278 887,278 888,278 888,279 889,279 889,278 888,278 889,277 890,277 891,276 891,277 892,277 893,277 892,276 892,275 893,275 893,276 894,276 895,275 896,275 896,274 896,273 897,273 897,272 898,273 899,273 899,272 899,271 900,271 901,271 901,270 900,269 901,269 901,268 902,268 902,269 903,268 903,267 904,267 905,267 905,268 906,267 907,267 911,265 912,265 913,265 913,264 914,264 915,264 916,264 917,263 918,263 919,263 920,263 920,262 921,262 922,261 923,260 926,262 927,261 927,263 928,266 929,268 929,269 929,270 930,271 931,271 933,272 933,271 934,271 938,271 940,271 942,271 944,271 945,271 949,272 950,272 951,271 952,271 957,271 959,272 961,272 962,272 964,272 965,272 967,272 968,272 969,271 970,271 972,271 973,271 974,271 975,271 976,272 976,273 976,274 975,274 975,275 974,275 973,275 972,275 972,276 973,276 973,277 974,278 974,279 975,279 975,280 975,281 975,282 975,283 975,284 975,285 975,286 976,286 977,286 978,287 979,287 979,288 980,289 981,290 982,291 982,292 982,293 983,294 984,295 985,296 985,297 985,298 985,299 985,300 985,301 985,302 985,303 985,304 986,304 986,305 986,306 986,307 986,308 985,308 985,309 985,310 984,310 983,310 982,310 982,311 981,311 982,311 982,312 982,313 982,314 982,315 982,316 982,317 982,318 981,318 981,319 981,320 980,320 979,321 978,322 977,323 976,324 976,326 976,330 976,331 975,331 974,332 974,333 974,334 974,335 973,336 973,337 973,338 973,339 973,340 973,341 974,342 975,343 975,344 974,344 974,345 973,345 972,346 972,347 971,347 971,348 970,348 970,349 969,349 969,350 968,350 968,351 968,352 967,352 967,353 966,354 966,355 966,356 966,357 965,357 965,358 965,359 965,360 966,360 966,361 967,361 967,362 967,363 967,364 967,365 966,368 966,369 966,370 967,370 967,371 968,371 968,372 969,372 970,373 970,374 969,374 969,375 968,375 968,376 967,376 967,377 966,378 965,379 965,380 965,381 965,382 965,383 964,384 964,385 964,386 964,387 963,387 963,388 963,389 963,390 962,390 963,391 964,391 964,392 965,392 966,392 966,393 966,394 966,395 966,396 965,396 965,397 965,398 965,399 965,400 965,401 966,401 966,402 967,402 968,403 969,403 969,404 970,405 970,406 971,406 972,406 973,406 973,407 974,407 975,408 976,408 976,409 977,409 977,410 977,411 977,412 978,412 978,413 978,414 978,415 979,416 980,416 981,416 982,416 983,416 983,417 983,418 984,418 985,419 985,420 986,420 986,421 986,422 987,422 987,423 987,424 987,425 987,426 987,427 987,428 988,428 988,429 989,429 990,430 991,430 992,431 991,431 991,432 991,433 992,433 993,434 993,435 993,436 992,437 991,437 990,438 989,439 989,440 989,441 989,444 989,446 988,446 987,446 986,447 985,448 985,449 986,448 987,449 987,450 988,450 988,451 989,452 990,454 990,456 990,458 990,459 991,461 992,462 992,464 991,465 991,468 990,470 991,471 991,472 991,473 991,474 992,474 992,475 992,476 991,476 991,477 991,478 990,479 989,480 988,481 988,482 988,483 988,484 989,484 989,485 990,485 991,485 992,485 993,486 993,487 993,488 993,489 993,490 993,491 993,492 992,493 992,494 991,494 991,495 990,495 989,495 988,494 987,494 987,493 986,493 986,492 985,492 984,492 983,492 983,491 982,491 981,491 980,491 979,490 978,490 977,490 977,491 977,492 978,493 979,494 980,494 981,494 981,495 982,495 982,496 981,496 981,497 980,498 980,499 980,500 980,501 980,502 979,502 979,503 978,504 977,504 977,505 976,505 975,505 975,504 974,504 974,503 974,502 973,502 972,502 971,502 970,502 969,501 969,502 968,502 967,502 966,502 966,503 966,504 966,505 967,506 967,507 968,508 969,509 969,508 969,509 970,509 971,510 972,511 972,512 973,513 973,514 972,515 972,516 971,516 970,516 969,516 968,516 968,517 967,518 967,519 966,519 966,520 966,521 965,521 964,522 964,521 963,521 962,521 961,521 960,521 959,521 958,521 957,521 956,522 956,523 956,524 956,525 956,526 956,527 957,528 958,530 959,531 959,532 960,533 961,533 961,534 960,535 960,536 959,536 959,537 959,538 959,539 958,540 957,540 956,540 955,539 954,539 954,538 953,538 952,537 951,537 950,537 949,537 948,537 947,537 946,538 945,538 943,538 942,539 941,540 940,540 939,540 939,539 938,539 937,539 936,539 936,540 936,541 936,542 936,543 936,544 936,545 935,547 935,548 934,549 933,550 932,550 931,550 930,550 929,550 929,551 928,551 928,552 928,553 928,554 927,555 927,556 928,558 927,559 927,560 926,561 925,562 925,563 925,565 925,567 925,569 924,570 923,570 923,569 922,569 921,568 921,567 920,567 920,566 919,566 918,566 917,566 919,565 920,563 920,562 918,559 918,557 917,556 917,555 916,554 914,552 913,552 912,547 911,544 910,544 910,542 905,541 911,539 911,537 912,536 913,534 913,531 914,530 918,530 917,527 918,521 919,520 914,520 912,522 911,515 912,510 912,507 910,504 912,502 911,500 912,493 912,491 913,489 913,488 913,487 913,486 913,484 914,478 909,475 908,475 910,474 911,471 911,470 911,469 911,468 910,463 909,463 909,461 908,458 907,457 908,455 906,453 904,452 899,450 898,447 897,445 895,442 895,439 892,434 889,432 885,434 884,434 880,433 879,433 878,433 876,433 875,433 875,434 874,434 872,434 864,440 864,441 863,443 863,444 862,444 862,443 862,442 861,442 861,441 861,440 861,439 862,439 862,438 862,437 862,436 862,435 862,434 862,432 862,431 862,430 863,430 862,429 863,429 863,428 863,427 863,426 864,425 864,423 865,422 865,421 865,420 866,417 866,416 866,415 867,414 866,414 865,413 865,410 864,410 863,409 855,408 854,408 854,407 854,404 853,404 852,404 845,401 842,399 841,399 839,398 838,398 837,397 835,396 834,396 834,395 834,394 805,382 804,382 804,383 804,384 804,385 804,386 803,386 803,387 803,388 804,388 804,389 803,389 802,390 801,391 802,391 802,392 801,392 801,393 800,394 800,395 799,395 798,395 798,396 797,397 798,398 798,399 798,400 799,403 798,402 797,402 796,401 795,401 794,401 793,400 791,400 790,400 790,399 788,398 787,398 786,399 786,400 785,402 779,403 779,404 779,405 778,405 778,406 778,405 777,405 776,405 776,404 777,404 777,403 777,402 777,401 777,400 777,399 777,398 777,397 777,396 765,397 765,398 765,399 764,400 763,399 759,397 758,396 758,395 759,395 759,394 759,393 760,393 760,392 760,391 760,390 751,391 751,388 752,384 752,382 749,378 745,373 740,367 729,357 724,353 717,341 718,340 731,332 732,332 733,331 734,330 738,327 739,329 740,329 740,330 741,330 743,325 743,324 744,324 744,323 746,319 747,316 749,317 750,318 754,320 754,317 754,315 754,312 752,306 752,300 753,294 754,290 755,283 754,282 755,282 755,281 755,280 754,280 753,280 752,280 752,279 752,278 752,277 753,277 754,276 754,275 754,274 754,273 755,273 756,273 757,273 757,272 758,272 758,271 759,271 759,270 759,269 759,268 759,267 758,267 758,263 758,261 759,261 759,260 757,260 757,259 756,259 755,259 755,258 754,258 753,257 752,257 752,256 751,256 753,256 754,255 755,255 757,254 758,254 759,254 759,253 760,253 761,253 762,253 762,252 763,252 764,252 765,252 766,251 767,251 769,250 770,250 770,249 771,249 772,249 773,249 774,249 775,249 776,249 777,249 778,248 779,248 780,247 781,247 782,247 783,247 785,247 785,246 785,245 786,245 786,244 787,244 787,243 787,242 788,242 788,241 788,240 788,239 789,239 789,238 789,237 790,237 791,237 792,238 793,238 793,237 794,237 794,236 795,236 795,235 795,233 796,233 797,233 797,234 798,234 799,234 800,235 801,235 801,234 801,233 802,232 802,231 802,230 803,229 802,228 803,227 803,226 803,225 804,225 804,224 804,223 805,223 805,222 806,222 806,221 807,221 807,222 807,221 807,220 806,219 805,219 804,218 805,217 805,216 806,216 807,217 808,217 808,216 808,215 809,215 811,211 810,211 810,210 811,209 811,208 812,206 813,204 816,202 819,199 820,197 821,196 821,195 822,194 825,191 829,187 831,187 831,186 833,184 833,180 834,180 835,179 836,179 836,178 837,177Z" fill="#adcda0" stroke="#658e71" stroke-width="1.4"/><path data-town="Villa de Álvarez" d="M828,85 829,85 830,85 830,86 831,86 833,85 833,84 834,84 837,85 838,86 842,85 843,86 845,86 847,86 848,87 851,87 856,87 859,88 861,88 863,88 863,89 862,89 862,90 862,92 862,93 861,93 861,94 861,95 861,96 861,97 861,99 861,100 861,101 862,100 862,101 863,103 863,104 864,105 862,105 863,106 862,108 860,109 859,110 858,110 858,112 858,113 859,114 860,115 860,116 860,117 860,118 859,118 859,119 858,119 858,120 858,121 857,121 857,122 857,123 857,124 856,124 856,123 855,122 855,121 855,120 854,120 854,119 853,119 852,119 852,118 850,120 848,120 847,119 845,116 845,118 844,118 844,119 843,119 843,120 842,120 842,121 842,122 842,123 842,124 841,124 841,125 840,126 840,127 840,128 839,128 839,129 838,129 838,130 837,130 837,131 837,132 837,133 837,134 841,135 839,137 840,139 841,140 842,140 843,143 842,145 842,146 841,146 841,147 842,148 843,149 844,150 843,150 843,151 842,152 842,153 841,154 841,155 840,155 840,156 840,157 840,158 839,158 839,159 838,160 838,161 838,162 836,161 833,160 832,159 831,158 830,158 830,160 829,162 828,164 828,166 830,167 831,168 833,168 834,168 837,168 838,167 838,166 838,165 839,166 842,166 841,166 841,167 841,168 841,169 841,170 841,171 840,171 840,172 839,173 838,175 837,177 836,178 836,179 835,179 834,180 833,180 833,184 831,186 831,187 829,187 825,191 822,194 821,195 821,196 820,197 819,199 816,202 813,204 812,206 811,208 811,209 810,210 810,211 811,211 809,215 808,215 808,216 808,217 807,217 806,216 805,216 805,217 804,218 805,219 806,219 807,220 807,221 807,222 807,221 806,221 806,222 805,222 805,223 804,223 804,224 804,225 803,225 803,226 803,227 802,228 803,229 802,230 802,231 802,232 801,233 801,234 801,235 800,235 799,234 798,234 797,234 797,233 796,233 795,233 795,235 795,236 794,236 794,237 793,237 793,238 792,238 791,237 790,237 789,237 789,238 789,239 788,239 788,240 788,241 788,242 787,242 787,243 787,244 786,244 786,245 785,245 785,246 785,247 783,247 782,247 781,247 780,247 779,248 778,248 777,249 776,249 775,249 774,249 773,249 772,249 771,249 770,249 770,250 769,250 767,251 766,251 765,252 764,252 763,252 762,252 762,253 761,253 761,252 760,252 759,252 759,251 758,250 758,249 758,248 757,248 757,247 757,246 756,246 755,245 755,246 755,247 755,248 754,248 754,249 753,249 753,250 753,249 750,248 745,245 746,244 749,243 750,243 751,243 752,242 753,242 753,240 752,240 748,240 748,241 747,241 747,240 746,240 746,239 745,239 745,238 744,238 743,238 743,237 743,236 743,235 739,232 737,230 736,230 735,231 734,232 733,232 733,233 732,233 731,234 731,235 730,235 731,236 730,237 729,238 729,239 728,240 728,239 727,239 724,239 721,238 720,238 719,238 718,239 718,238 717,238 716,238 715,238 714,237 713,237 713,236 712,236 711,236 710,236 710,234 709,234 709,235 708,237 708,238 708,239 708,240 706,242 706,243 705,244 705,246 705,247 704,250 702,251 703,253 704,254 704,255 704,256 704,257 703,260 704,261 704,262 704,263 705,263 706,264 707,264 707,265 708,266 708,268 705,267 705,265 704,265 704,262 703,262 703,260 703,256 701,254 700,253 701,250 701,249 703,245 704,244 704,242 704,241 704,242 703,242 701,241 697,241 696,241 688,240 686,240 680,240 675,240 674,239 674,238 673,238 672,238 671,238 670,238 670,239 669,239 668,239 667,239 666,238 665,238 664,238 662,238 659,238 652,234 651,234 645,231 645,229 645,227 641,226 634,228 631,229 630,228 628,227 630,222 628,219 627,219 625,218 624,217 622,216 620,214 618,213 616,212 613,210 610,208 609,207 604,209 600,210 588,214 585,214 584,214 582,210 572,208 570,207 566,208 565,209 556,210 553,207 550,206 552,203 553,203 553,202 553,201 554,200 554,197 555,196 555,195 556,195 556,194 556,193 557,192 556,192 556,191 555,191 555,190 554,189 553,188 553,187 553,186 553,185 554,185 555,185 555,184 555,183 556,183 559,182 562,177 564,176 565,175 567,175 568,174 569,171 570,170 570,169 571,167 572,167 575,166 576,164 576,161 575,159 575,158 575,156 575,154 578,155 582,156 587,157 588,146 590,145 589,144 590,144 592,144 593,145 593,144 594,144 594,143 595,143 596,143 599,144 599,145 600,145 602,146 605,145 606,145 607,147 610,152 612,152 614,153 615,153 621,155 624,157 624,158 626,159 627,159 626,157 644,145 646,143 647,144 643,148 648,163 649,163 649,164 650,164 651,165 651,164 651,163 652,163 653,163 654,163 655,163 656,163 657,162 658,161 659,161 660,162 661,162 661,161 662,161 662,160 662,159 663,159 664,159 665,159 670,156 672,158 673,161 674,164 674,165 675,165 688,158 689,158 691,156 693,155 694,155 711,165 711,170 709,171 705,172 709,185 712,192 712,190 713,191 713,190 714,188 714,187 715,186 712,179 711,178 715,179 719,182 721,183 722,183 722,182 722,181 723,181 723,180 724,179 724,178 725,177 725,176 726,176 727,175 727,174 728,174 729,174 730,174 730,175 730,176 730,177 730,178 729,178 728,178 727,177 726,178 725,180 725,181 724,182 724,183 723,188 722,189 721,189 720,190 721,191 721,193 722,193 726,194 728,195 727,197 733,201 740,206 741,206 742,205 742,204 743,204 743,203 743,202 744,202 744,201 744,200 745,199 745,198 746,198 746,197 747,197 749,198 751,200 751,201 750,201 751,202 753,204 755,205 759,208 757,212 756,214 755,215 759,218 759,217 759,216 760,216 760,215 761,214 761,213 762,213 763,212 764,212 764,211 765,210 766,210 766,209 766,208 767,208 767,207 767,208 768,208 769,208 770,208 773,208 775,208 776,208 777,208 778,208 779,208 779,207 780,207 781,207 779,205 779,203 778,200 777,198 776,198 776,196 777,196 777,197 781,197 781,196 782,193 783,190 781,189 782,187 782,186 782,185 783,182 784,182 785,181 787,181 787,182 788,182 787,181 788,180 788,181 788,180 789,180 790,179 790,178 790,177 789,175 790,175 790,174 790,175 791,174 792,174 793,173 794,173 795,173 796,172 797,171 801,168 802,168 803,167 805,166 807,165 809,167 810,168 810,169 811,169 812,168 813,167 814,165 815,164 816,163 816,162 817,162 818,160 817,160 817,159 816,158 817,157 817,156 818,155 817,155 817,154 818,154 818,153 819,153 819,152 820,151 820,150 820,148 821,147 821,145 821,144 822,143 823,142 823,141 823,140 824,139 824,138 825,138 825,137 826,136 826,135 827,135 827,134 828,133 828,132 829,132 829,131 830,130 830,129 831,129 832,129 832,128 832,127 832,126 833,126 833,125 833,124 834,124 834,123 834,122 834,121 833,121 831,120 831,119 832,118 832,117 832,116 833,115 830,116 829,116 829,115 828,115 827,115 826,115 825,115 825,114 824,114 823,115 822,114 822,115 822,114 821,114 821,113 822,112 823,111 824,111 825,110 826,110 826,109 826,108 827,108 827,107 828,106 829,104 831,104 832,104 833,103 834,103 835,103 835,102 835,103 836,103 837,102 838,101 838,100 839,97 838,97 836,96 835,95 834,95 834,94 833,94 833,93 832,92 831,92 830,90 829,90 828,89 827,88 825,87 825,86 827,84 828,85Z" fill="#c8ddab" stroke="#658e71" stroke-width="1.4"/><path data-town="Armería" d="M533,325 534,325 534,326 533,326 534,327 536,327 537,328 537,327 537,326 538,326 539,327 540,328 541,328 542,328 543,328 544,327 545,329 546,329 547,331 551,334 553,334 554,335 554,336 555,336 558,336 559,336 560,338 563,339 563,340 565,340 566,340 567,340 569,340 570,340 569,342 569,343 570,343 571,343 572,343 572,344 573,344 573,345 574,344 575,344 576,344 577,344 578,344 580,345 581,345 582,344 583,344 583,343 585,343 586,344 588,343 589,345 590,345 591,346 595,349 597,349 597,350 598,350 598,351 599,352 600,352 601,353 602,353 603,353 604,353 605,353 605,354 605,355 606,356 606,357 607,357 608,357 609,357 610,357 611,358 612,358 613,358 613,357 614,357 615,356 616,356 617,356 618,356 620,356 622,356 623,356 624,356 625,356 626,356 627,357 628,358 629,358 630,358 631,358 635,359 636,360 637,361 637,362 638,362 639,362 639,363 640,364 640,363 643,365 646,368 647,368 651,371 657,374 659,374 658,377 656,380 655,382 654,382 654,383 655,384 654,384 654,386 653,388 652,389 652,391 651,392 650,393 650,394 650,396 649,397 649,399 647,401 645,404 645,405 644,407 644,409 644,410 644,412 644,413 643,415 644,416 644,417 644,418 643,418 642,422 642,426 644,426 647,428 646,428 645,427 645,429 645,430 646,432 645,433 645,434 644,436 643,439 643,440 642,440 642,441 642,442 641,443 641,444 642,444 642,446 643,446 643,447 643,448 643,449 642,450 643,450 644,450 644,452 644,453 644,454 644,455 644,456 644,459 644,461 644,462 644,463 643,464 642,468 641,468 640,471 640,472 640,473 639,474 639,475 639,476 639,477 639,478 638,478 638,479 638,480 638,481 639,483 638,484 638,485 637,485 638,488 637,488 637,489 637,490 635,491 634,492 633,492 633,493 632,493 632,494 631,494 630,494 629,494 628,494 626,494 626,495 625,495 624,495 623,494 622,494 621,495 620,495 619,495 618,496 618,497 619,498 619,499 620,500 621,502 621,503 621,504 621,505 620,506 619,507 618,508 619,508 619,509 619,510 619,511 619,512 619,513 619,515 620,516 620,517 620,518 620,519 620,522 620,524 620,525 619,525 620,525 620,526 619,527 619,528 619,529 618,529 617,530 616,530 616,531 616,532 616,533 615,534 615,536 614,536 613,538 613,540 613,542 614,545 614,547 614,548 614,550 614,551 614,552 614,553 613,554 613,556 613,557 613,558 613,559 613,560 613,561 612,561 611,561 609,563 609,564 608,566 606,567 605,568 601,567 598,570 597,572 599,573 598,575 598,576 597,576 596,575 595,575 595,574 594,574 593,574 593,573 592,573 592,572 591,571 589,570 588,569 587,569 587,568 586,568 584,568 583,568 582,567 581,567 580,566 578,564 576,563 575,562 574,561 574,562 572,561 569,559 564,557 556,554 549,550 542,546 539,544 537,544 537,543 536,543 535,543 535,542 534,542 533,541 532,541 532,540 531,540 530,540 530,539 529,539 528,538 527,537 526,537 525,537 525,536 524,536 523,535 522,535 522,534 521,534 520,533 518,532 515,530 514,530 514,529 513,529 511,527 508,525 505,524 500,521 496,518 493,516 490,515 488,513 485,512 482,510 479,509 478,508 476,507 476,506 477,506 477,507 478,507 479,505 478,504 477,504 477,503 477,502 477,501 478,501 478,500 478,499 479,497 484,486 489,475 489,474 490,473 490,472 491,472 492,471 492,470 493,470 494,470 495,470 496,470 497,470 498,469 498,467 499,467 500,468 501,468 510,469 511,468 512,465 512,464 513,464 514,461 514,460 515,459 516,457 517,456 517,455 518,454 518,453 519,451 523,447 524,447 526,448 527,447 528,447 530,449 530,450 531,450 532,451 533,451 539,448 540,448 544,449 549,448 544,440 545,439 548,437 546,437 546,436 546,434 547,431 548,431 549,430 550,430 551,429 552,429 553,428 554,426 555,425 555,424 553,422 551,419 552,418 552,414 552,413 550,409 552,407 549,405 549,403 549,402 550,400 548,398 546,396 541,392 541,391 540,390 540,388 539,388 539,387 538,387 536,386 532,382 527,378 522,371 518,370 522,357 523,356 517,347 517,346 517,344 518,342 520,335 521,333 524,332 525,329 524,327 529,327 530,326 531,327 532,327 531,326 532,326 532,325 533,325Z" fill="#d4df9f" stroke="#658e71" stroke-width="1.4"/><path data-town="Comala" d="M897,25 897,26 896,27 895,28 894,28 893,30 890,30 890,31 890,32 891,33 891,34 891,35 892,35 892,36 881,38 880,40 879,40 877,48 876,48 873,51 873,52 873,53 872,54 871,51 871,50 872,47 871,44 870,43 864,47 867,51 864,51 863,52 858,55 857,55 853,55 852,55 852,57 847,58 846,59 845,64 846,66 845,69 844,72 844,73 841,73 841,74 841,75 843,76 843,78 843,80 843,83 842,85 838,86 837,85 834,84 833,84 833,85 831,86 830,86 830,85 829,85 828,85 827,84 825,86 825,87 827,88 828,89 829,90 830,90 831,92 832,92 833,93 833,94 834,94 834,95 835,95 836,96 838,97 839,97 838,100 838,101 837,102 836,103 835,103 835,102 835,103 834,103 833,103 832,104 831,104 829,104 828,106 827,107 827,108 826,108 826,109 826,110 825,110 824,111 823,111 822,112 821,113 821,114 822,114 822,115 822,114 823,115 824,114 825,114 825,115 826,115 827,115 828,115 829,115 829,116 830,116 833,115 832,116 832,117 832,118 831,119 831,120 833,121 834,121 834,122 834,123 834,124 833,124 833,125 833,126 832,126 832,127 832,128 832,129 831,129 830,129 830,130 829,131 829,132 828,132 828,133 827,134 827,135 826,135 826,136 825,137 825,138 824,138 824,139 823,140 823,141 823,142 822,143 821,144 821,145 821,147 820,148 820,150 820,151 819,152 819,153 818,153 818,154 817,154 817,155 818,155 817,156 817,157 816,158 817,159 817,160 818,160 817,162 816,162 816,163 815,164 814,165 813,167 812,168 811,169 810,169 810,168 809,167 807,165 805,166 803,167 802,168 801,168 797,171 796,172 795,173 794,173 793,173 792,174 791,174 790,175 790,174 790,175 789,175 790,177 790,178 790,179 789,180 788,180 788,181 788,180 787,181 788,182 787,182 787,181 785,181 784,182 783,182 782,185 782,186 782,187 781,189 783,190 782,193 781,196 781,197 777,197 777,196 776,196 776,198 777,198 778,200 779,203 779,205 781,207 780,207 779,207 779,208 778,208 777,208 776,208 775,208 773,208 770,208 769,208 768,208 767,208 767,207 767,208 766,208 766,209 766,210 765,210 764,211 764,212 763,212 762,213 761,213 761,214 760,215 760,216 759,216 759,217 759,218 755,215 756,214 757,212 759,208 755,205 753,204 751,202 750,201 751,201 751,200 749,198 747,197 746,197 746,198 745,198 745,199 744,200 744,201 744,202 743,202 743,203 743,204 742,204 742,205 741,206 740,206 733,201 727,197 728,195 726,194 722,193 721,193 721,191 720,190 721,189 722,189 723,188 724,183 724,182 725,181 725,180 726,178 727,177 728,178 729,178 730,178 730,177 730,176 730,175 730,174 729,174 728,174 727,174 727,175 726,176 725,176 725,177 724,178 724,179 723,180 723,181 722,181 722,182 722,183 721,183 719,182 715,179 711,178 712,179 715,186 714,187 714,188 713,190 713,191 712,190 712,192 709,185 705,172 709,171 711,170 711,165 694,155 693,155 691,156 689,158 688,158 675,165 674,165 674,164 673,161 672,158 670,156 665,159 664,159 663,159 662,159 662,160 662,161 661,161 661,162 660,162 659,161 658,161 657,162 667,152 671,149 668,140 669,134 669,133 670,125 670,124 671,118 670,117 667,108 667,107 669,102 669,100 669,99 669,98 669,97 668,96 668,95 668,94 668,93 668,92 667,92 666,92 665,92 664,92 664,91 664,90 663,90 663,89 662,89 662,88 661,88 661,87 660,87 659,87 659,86 658,86 658,85 657,85 657,84 656,84 656,83 657,82 658,82 658,81 658,80 658,79 649,67 649,66 651,64 652,63 656,61 657,61 657,60 658,60 658,59 659,59 660,59 661,59 661,58 662,58 663,58 663,57 664,57 665,57 665,58 667,59 668,62 670,64 671,66 671,67 672,69 673,74 676,75 677,75 677,74 678,74 678,73 679,73 680,73 680,74 681,74 681,73 682,73 683,73 684,72 685,72 686,72 686,71 687,75 690,80 689,82 689,84 690,85 692,85 693,86 695,85 696,85 696,84 697,84 698,84 699,83 700,83 700,82 701,82 702,82 702,81 703,81 703,80 704,80 704,79 705,79 706,79 707,79 708,79 708,78 709,78 710,78 711,78 712,78 713,78 713,79 714,79 715,79 716,79 717,79 718,79 718,80 718,81 718,82 717,82 716,83 715,83 715,84 715,85 716,85 716,86 717,86 717,87 718,87 718,88 718,89 719,89 719,90 719,91 719,92 720,93 720,94 719,94 719,95 719,96 719,97 719,98 719,99 720,99 720,100 721,101 721,102 721,103 721,104 722,105 723,105 723,104 723,103 723,102 724,102 725,102 725,101 725,100 726,100 727,100 728,100 729,100 730,99 731,99 731,98 732,98 733,97 734,97 734,96 735,96 735,95 735,94 736,94 737,94 737,93 737,94 738,94 739,94 740,94 740,93 740,92 741,92 741,91 742,91 742,90 743,90 743,89 744,89 745,88 746,88 747,88 748,87 749,87 750,87 751,87 752,87 753,86 754,86 755,86 756,86 757,86 758,86 759,86 760,85 760,84 761,84 761,83 762,83 763,83 764,83 764,82 765,82 765,81 766,81 767,80 768,80 769,79 770,79 770,78 771,78 772,77 773,77 773,76 774,76 774,75 775,75 776,74 777,74 777,73 778,73 779,73 780,73 781,73 782,73 783,73 784,73 784,74 785,74 786,74 787,75 788,75 789,75 790,75 791,75 792,75 792,74 792,73 793,73 794,73 794,72 795,72 796,72 797,71 797,70 798,69 799,69 799,68 800,68 801,67 802,67 803,67 804,67 804,66 805,66 806,66 806,65 807,64 807,63 807,62 806,61 806,60 807,60 807,59 807,58 807,57 807,56 807,55 807,54 808,54 809,54 810,54 811,54 811,53 812,53 813,52 814,51 814,50 814,49 815,49 815,48 816,48 816,47 816,46 817,46 817,45 818,44 818,43 819,43 820,43 820,42 821,42 821,41 821,40 821,39 822,38 823,38 824,38 825,38 826,37 826,36 827,35 827,34 828,33 828,32 829,32 830,32 830,31 831,31 832,31 833,31 834,32 835,32 835,31 835,30 836,30 836,29 837,29 838,29 839,29 840,29 840,28 841,28 842,28 842,27 843,27 843,26 844,26 844,25 845,25 846,25 847,25 848,24 849,24 850,24 850,23 851,23 851,24 852,24 853,24 854,24 855,24 856,24 857,24 857,25 858,25 859,25 860,25 862,24 887,15 897,25Z" fill="#abd3b2" stroke="#658e71" stroke-width="1.4"/><path data-town="Ixtlahuacán" d="M804,382 805,382 834,394 834,395 834,396 835,396 837,397 838,398 839,398 841,399 842,399 845,401 852,404 853,404 854,404 854,407 854,408 855,408 863,409 864,410 865,410 865,413 866,414 867,414 866,415 866,416 866,417 865,420 865,421 865,422 864,423 864,425 863,426 863,427 863,428 863,429 862,429 863,430 862,430 862,431 862,432 862,434 862,435 862,436 862,437 862,438 862,439 861,439 861,440 861,441 861,442 862,442 862,443 862,444 863,444 863,443 864,441 864,440 872,434 874,434 875,434 875,433 876,433 878,433 879,433 880,433 884,434 885,434 889,432 892,434 895,439 895,442 897,445 898,447 899,450 904,452 906,453 908,455 907,457 908,458 909,461 909,463 910,463 911,468 911,469 911,470 911,471 910,474 908,475 909,475 914,478 913,484 913,486 913,487 913,488 913,489 912,491 912,493 911,500 912,502 910,504 912,507 912,510 911,515 912,522 914,520 919,520 918,521 917,527 918,530 914,530 913,531 913,534 912,536 911,537 911,539 905,541 910,542 910,544 911,544 912,547 913,552 914,552 916,554 917,555 917,556 918,557 918,559 920,562 920,563 919,565 917,566 916,566 916,567 915,568 916,569 916,570 915,571 915,573 915,574 914,575 913,575 912,574 911,573 911,572 910,571 910,570 911,569 911,568 912,566 911,565 910,564 909,564 909,563 908,563 908,562 907,562 907,561 906,560 906,559 905,559 904,558 904,559 903,560 902,560 901,561 900,561 899,560 898,560 897,560 897,559 897,558 896,557 896,556 895,555 894,554 893,554 892,553 891,552 890,552 889,552 889,551 888,551 887,551 886,551 885,551 884,552 884,554 883,554 882,554 882,555 881,555 880,555 879,556 877,558 876,559 876,560 876,562 876,563 875,563 875,564 874,565 873,566 872,567 872,568 871,569 870,570 869,571 869,572 869,573 869,574 870,575 871,576 872,577 872,578 873,579 873,580 874,580 875,581 876,581 877,582 878,583 879,584 881,585 882,586 883,587 883,588 884,588 884,589 885,589 885,590 886,591 886,592 887,592 887,593 888,594 888,595 888,596 888,597 887,597 887,598 886,598 886,599 885,599 885,600 884,601 883,602 882,603 881,604 881,605 881,606 881,607 881,608 882,609 881,608 866,599 861,596 860,593 858,592 859,589 854,586 846,581 844,584 843,584 840,582 838,581 831,579 825,575 827,570 829,565 830,564 830,562 831,561 830,560 829,560 827,559 827,560 825,559 825,560 824,560 822,559 823,558 821,557 816,554 818,552 816,552 815,551 813,551 811,550 811,544 810,544 809,544 808,544 807,544 807,543 806,543 805,543 804,543 803,544 801,540 796,534 795,534 795,535 795,536 796,537 796,538 797,539 797,540 797,541 797,542 796,539 795,538 794,538 792,540 791,543 789,542 788,543 787,544 786,544 786,543 789,541 788,540 788,538 787,536 787,533 787,531 787,530 786,530 785,530 783,530 782,531 781,536 781,537 765,536 763,535 764,533 764,532 765,531 768,527 765,525 764,527 763,528 763,529 762,529 761,529 761,531 760,532 758,531 758,530 761,526 762,524 766,520 767,520 768,519 770,515 776,509 778,506 769,503 767,510 757,508 758,508 758,507 759,506 760,506 761,505 763,503 759,501 758,501 751,496 756,480 756,478 756,477 756,472 754,460 754,459 763,458 763,457 762,444 762,443 762,442 762,440 761,440 764,435 763,433 763,431 762,429 761,428 761,427 761,426 761,424 762,422 762,421 762,420 762,419 762,417 761,417 761,416 761,415 761,414 760,413 760,412 760,411 760,410 760,409 759,408 759,407 761,403 761,402 762,402 764,400 765,399 765,398 765,397 777,396 777,397 777,398 777,399 777,400 777,401 777,402 777,403 777,404 776,404 776,405 777,405 778,405 778,406 778,405 779,405 779,404 779,403 785,402 786,400 786,399 787,398 788,398 790,399 790,400 791,400 793,400 794,401 795,401 796,401 797,402 798,402 799,403 798,400 798,399 798,398 797,397 798,396 798,395 799,395 800,395 800,394 801,393 801,392 802,392 802,391 801,391 802,390 803,389 804,389 804,388 803,388 803,387 803,386 804,386 804,385 804,384 804,383 804,382Z" fill="#bfd99b" stroke="#658e71" stroke-width="1.4"/><text x="279" y="320">Manzanillo</text><text x="623" y="277">Coquimatlán</text><text x="672" y="554">Tecomán</text><text x="927" y="164">Cuauhtémoc</text><text x="525" y="138">Minatitlán</text><text x="882" y="337">Colima</text><text x="713" y="208">Villa de Álvarez</text><text x="566" y="467">Armería</text><text x="771" y="112">Comala</text><text x="828" y="476">Ixtlahuacán</text><text x="270" y="565" style="font:italic 24px Georgia;fill:#3b7084">Océano Pacífico</text></g></svg>'
 const svg=stage.firstChild,g=svg.firstChild
 const change=()=>g.setAttribute('transform','translate('+(505+offset[0])+' '+(382+offset[1])+') scale('+zoom+') translate(-505 -382)')
 const ctl=add(host,'div','','zoom')
 button(ctl,'＋',()=>{zoom=Math.min(5,zoom*1.35);change()})
 button(ctl,'−',()=>{zoom=Math.max(1,zoom/1.35);change()})
 button(ctl,'⌂',()=>{zoom=1;offset=[0,0];change()})
 let drag
 svg.onpointerdown=e=>{if(e.target.closest('[role=button]'))return;drag=[e.clientX,e.clientY,...offset];svg.setPointerCapture(e.pointerId)}
 svg.onpointermove=e=>{if(!drag)return;let z=svg.getScreenCTM().a;offset=[drag[2]+(e.clientX-drag[0])/z,drag[3]+(e.clientY-drag[1])/z];change()}
 svg.onpointerup=svg.onpointercancel=()=>drag=null
 change()
 const info=add(host,'div','','place')
 const points=[[225,245,'Residuos','Manzanillo'],[730,166,'Parques Vivos','Villa de Álvarez'],[826,300,'ecoUrbanidad','Colima'],[625,489,'Agua','Tecomán'],[772,83,'Transición energética justa','Comala'],[476,177,'Volcanikas','Minatitlán'],[360,305,'Taller de separación','Manzanillo'],[847,190,'Caminata urbana','Colima'],[551,388,'Encuentro por el agua','Armería']]
 const symbol=['♻️','🐦','🌳','💧','☀️','🦋','🗓️','🗓️','🗓️']
 points.forEach(([x,y,title,town],i)=>{
 const event=i>=6;if(layer!=='Todo'&&event!==(layer==='Próximos eventos'))return
 const node=document.createElementNS(svg.namespaceURI,'g');node.setAttribute('role','button');node.setAttribute('tabindex','0');node.setAttribute('aria-label',title);node.setAttribute('transform','translate('+x+' '+y+')')
 node.innerHTML='<circle r="'+(child?27:20)+'" stroke="#193832" stroke-width="3" fill="'+(event?'#ffae69':'#fffbe7')+'"/><text y="7" style="font:21px system-ui">'+(child?symbol[i]:event?'★':'●')+'</text>';g.append(node)
 node.onclick=()=>{info.replaceChildren();add(info,'strong',title);add(info,'div',town+' · '+(event?'Evento de ejemplo · '+(15+i)+' enero 2027':'Proyecto · punto ilustrativo'));if(child)add(info,'p',['¿Qué objetos puedes volver a usar?','¿Qué aves ves en tu parque?','¿Dónde hay sombra en tu calle?','¿A dónde llega la lluvia?','¿Qué puedes calentar al sol?','¿Cómo nos cuidamos en días de calor?'][i]||'¿Qué te gustaría aprender aquí?')}
 node.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();node.onclick()}}
 })
 add(info,'strong',child?'Elige un animal o símbolo':'● Proyectos   ★ Próximos eventos')
 add(info,'div','Puntos y eventos de ejemplo · Arrastra el mapa para moverlo.')
 const credit=add(host,'div','','credit')
 add(credit,'span','Colima continental · Límites 2023 · ')
 const a=add(credit,'a','Phantom Insights / INEGI');a.href='https://github.com/PhantomInsights/mexico-geojson';a.target='_blank';a.rel='noopener'
}


const weeks={},priorities=['Alta','Media','Baja'],drafts=[],feeds={}
function monday(date){
 const d=new Date(date+'T12:00:00Z');d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7);return d.toISOString().slice(0,10)
}
const weekKey=(id,date)=>id+'-'+monday(date)
function loadFor(id,date,except){
 const mondayDate=monday(date),end=new Date(Date.parse(mondayDate)+6*86400000).toISOString().slice(0,10)
 const mins=fixture.tasks.filter(t=>t.id!==except&&t.usuario===id&&t.estado!=='Declinada'&&t.fin>=mondayDate&&t.fin<=end).reduce((n,t)=>n+(t.estado==='Lista'?t.minutos:Math.max(t.estimado,t.minutos)),0)
 const available=weeks[weekKey(id,date)]
 return {mins,available,info:available===undefined?'Sin disponibilidad registrada':available===0?'No disponible':fmt(Math.max(0,available-mins))+' libres de '+fmt(available)}
}
function weekly(){
 const s=section('Mi disponibilidad semanal')
 add(s,'p','Elige las horas que quieres ofrecer. El equipo verá tu capacidad, no el motivo de una pausa. Para estimar la carga usamos la semana de vencimiento.')
 const f=add(s,'div','','filters'),date=input(f,'Cualquier día de la semana',stamp(0),'date'),hours=input(f,'Horas disponibles',0,'number');hours.min=0;hours.max=168;hours.step='.25'
 const off=check(s,'No estaré disponible esta semana')
 const status=add(s,'p')
 function update(){if(!date.value)return;const {available,mins,info}=loadFor(user,date.value);hours.value=available===undefined?'':available/60;off.checked=available===0;hours.disabled=off.checked;status.textContent='Semana del '+nice(monday(date.value))+' · '+info+' · Carga '+fmt(mins)}
 date.onchange=update;off.onchange=()=>hours.disabled=off.checked;update()
 const saved=add(s,'div')
 function paint(){saved.replaceChildren();for(const k of Object.keys(weeks).sort())if(k.startsWith(user+'-'))add(saved,'p',nice(k.slice(-10))+' · '+(weeks[k]?fmt(weeks[k]):'No disponible'))}
 button(s,'Guardar semana',()=>{if(!date.reportValidity()||(!off.checked&&!hours.reportValidity()))return;weeks[weekKey(user,date.value)]=off.checked?0:Math.round(60*hours.value);update();paint()});paint()
}
function newJob(p,events,old){
 const dialog=add(document.body,'dialog');dialog.onclose=()=>dialog.remove()
 const form=add(dialog,'form');add(form,'h2',old?'Editar tarea':'Nueva tarea');add(form,'p',p.nombre)
 const name=input(form,'Tarea',old?.tarea||'')
 const activity=choose(form,'Actividad',events.map(a=>[a.id,a.nombre]))
 const f=add(form,'div','','filters')
 const area=choose(f,'Área',opts(areas)),priority=choose(f,'Prioridad',opts(priorities)),energyField=choose(f,'Energía',opts(energy))
 const start=input(f,'Inicio',old?.inicio||stamp(0),'date'),end=input(f,'Vencimiento',old?.fin||stamp(3),'date'),mins=input(f,'Minutos previstos',old?.estimado??60,'number')
 mins.min=1;mins.max=60000
 const userField=choose(form,'Responsable',[['','Por asignar'],...Object.entries(sample).filter(([id])=>!['ciudad','rev'].includes(id))])
 if(old){activity.value=old.actividad;area.value=old.area;energyField.value=old.energia;userField.value=old.usuario||'';if(old.usuario)userField.disabled=true}
 priority.value=old?.prioridad||'Media'
 const note=add(form,'p')
 function availability(){note.textContent='';if(!end.value||!userField.value)return
 const l=loadFor(userField.value,end.value,old?.id);note.textContent='Semana del '+nice(monday(end.value))+' · '+l.info+(l.available!==undefined&&l.mins+Number(mins.value)>l.available?' · Supera la capacidad semanal':'')}
 for(const x of [end,mins,userField])x.oninput=availability;availability()
 const row=add(form,'div','','choices');add(row,'button','Guardar tarea');button(row,'Cancelar',()=>dialog.close(),'soft')
 form.onsubmit=async e=>{e.preventDefault()
 if(!activity.value||!name.value.trim()||end.value<start.value)return alert('Revisa el nombre, actividad y fechas.')
 if(userField.value){
 const l=loadFor(userField.value,end.value,old?.id)
 if(l.available===0)return alert('La persona marcó esta semana como no disponible. Cambia la fecha o la asignación.')
 if(l.available!==undefined&&l.mins+Number(mins.value)>l.available&&!await vvPreguntarEnPagina('Se supera la capacidad semanal. ¿Mantener la propuesta?','Sí, mantener','Capacidad semanal'))return
 }
 const t={id:old?.id||crypto.randomUUID(),tarea:name.value.trim(),actividad:activity.value,usuario:userField.value,area:area.value,prioridad:priority.value,energia:energyField.value,inicio:start.value,fin:end.value,estimado:+mins.value,minutos:old?.minutos||0,estado:old?.usuario?old.estado:'Pendiente'}
 if(old?.usuario)Object.assign(old,t)
 else{if(old)drafts.splice(drafts.indexOf(old),1);(t.usuario?fixture.tasks:drafts).push(t)}
 dialog.close();await load()}
 dialog.showModal()
}
function overview(p,events,rows){
 const today=stamp(0),next=events.filter(a=>a.fecha>=today).sort((a,b)=>a.fecha.localeCompare(b.fecha))[0]
 const pending=drafts.filter(t=>events.some(a=>a.id===t.actividad)),active=rows.filter(t=>t.estado!=='Lista')
 const overdue=active.filter(t=>t.fin<today),current=active.filter(t=>t.inicio<=today&&t.fin>=today),future=active.filter(t=>t.inicio>today)
 const row=add(root,'div','','line');add(row,'strong',next?'Próxima actividad · '+next.nombre+' · '+nice(next.fecha):'Sin próxima actividad programada')
 button(row,'＋ Nueva tarea',()=>newJob(p,events))
 const buckets=[['Vencidas',overdue],['En plazo',current],['Próximas',future],['Por asignar',pending],['Todas las abiertas',[...active,...pending]]]
 const tabs=add(root,'div','','choices'),box=add(root,'div')
 function show(title,list){
 box.replaceChildren();add(box,'h3',title+' · prioridad y vencimiento')
 for(const t of [...list].sort((a,b)=>priorities.indexOf(a.prioridad)-priorities.indexOf(b.prioridad)||a.fin.localeCompare(b.fin))){
 const r=add(box,'div','','line');add(r,'strong',t.tarea);add(r,'span',t.prioridad+' · '+(t.usuario?whoName(t.usuario):'Por asignar')+' · '+nice(t.fin),t.fin<today?'late':'');button(r,t.usuario?'Editar':'Asignar',()=>newJob(p,events,t),'soft')
 }
 if(!list.length)add(box,'p','Sin tareas en este grupo.')
 }
 for(const [title,list] of buckets)button(tabs,title+' · '+list.length,()=>show(title,list),'soft')
 show(...buckets[4])
}
for(const t of fixture.tasks)t.prioridad=t.area==='Comunicación'?'Alta':'Media'
fixture.projects.forEach((p,i)=>drafts.push({id:crypto.randomUUID(),tarea:'Preparar la bitácora de campo',actividad:'a'+i+'1',usuario:'',area:'Territorio',prioridad:'Media',energia:'Media',inicio:stamp(1),fin:stamp(6),estimado:45}))
function sourcePanel(p,events){
 const list=metricsList.filter(m=>m.proyecto===p.id)
 const s=section('Panel de resultados')
 add(s,'p','Último avance frente a la meta. Puedes vincular una bitácora o una lista de asistencia sin capturar una medición por día.')
 const counts=attendance.filter(r=>events.some(a=>a.id===r.actividad))
 for(const m of list){
 const source=feeds[m.id],history=readings.filter(r=>r.indicador===m.id).sort((a,b)=>a.fecha.localeCompare(b.fecha)),latest=history.at(-1)
 const value=source?.type==='Asistencia del proyecto'?counts.reduce((n,r)=>n+Object.keys(bands).reduce((acc,k)=>acc+r[k],0),0):source?.value??latest?.valor??0
 graph(s,m.nombre,value,m.meta,value+' / '+m.meta+' '+m.unidad+' · '+Math.round(value/m.meta*100)+' %')
 add(s,'small',source?source.type+' · '+(source.name||'Totales por actividad'):(latest?'Medición al '+nice(latest.fecha):'Sin registros'))
 if(source?.url){const a=add(s,'a',' Abrir fuente en Drive ↗');a.href=source.url;a.target='_blank';a.rel='noopener noreferrer'}
 }
 if(!list.length)return
 const details=add(s,'details');add(details,'summary','Vincular una fuente o importar bitácora')
 const target=choose(details,'Indicador',list.map(m=>[m.id,m.nombre]))
 const type=choose(details,'Cómo se calcula',opts(['Asistencia del proyecto','Sumar cantidades','Contar registros','Último acumulado','Mediciones manuales']))
 const url=input(details,'Enlace de referencia en Drive o Sheets (opcional)','','url');url.required=false
 const file=input(details,'CSV sin datos personales · columnas id,valor','','file');file.accept='.csv'
 add(details,'p','Un ID anónimo por fila. Para acumulados se toma la última fila. Una importación reemplaza la anterior. El enlace abre el original, no sincroniza el archivo.')
 button(details,'Plantilla de bitácora',()=>download('Bitacora.csv','id,valor\r\nR01,2\r\nR02,3'),'soft')
 button(details,'Aplicar fuente',async()=>{
 const id=target.value,mode=type.value,link=url.value.trim()
 if(link&&!/^https:\/\/(docs|drive)\.google\.com\//.test(link))return alert('Usa un enlace de Google Drive o Sheets.')
 if(mode==='Mediciones manuales'){delete feeds[id];return render()}
 let source={type:mode,url:link}
 if(mode!=='Asistencia del proyecto'){
 const csv=file.files[0];if(!csv||csv.size>2000000)return alert('Selecciona un archivo de hasta 2 MB.')
 const rows=(await csv.text()).trim().split(/\r?\n/);if(rows.shift()!=='id,valor'||!rows.length||rows.some(r=>!/^[-A-Za-z0-9_]+,\d+(\.\d+)?$/.test(r))||new Set(rows.map(r=>r.split(',')[0])).size!==rows.length)return alert('Revisa las columnas id,valor. Usa IDs únicos y cantidades numéricas.')
 const values=rows.map(r=>Number(r.split(',')[1]))
 source.value=mode==='Contar registros'?values.length:mode==='Último acumulado'?values.at(-1):+values.reduce((a,b)=>a+b,0).toFixed(4)
 source.name=csv.name
 }
 feeds[id]=source;render()
 })
}

function contribution(host,svg,g,change){
 const localities=[["Zinacamitlán (Los Chicos)",18.97936,-103.69601,"Ixtlahuacán"],["Zihuatlancillo",19.4,-103.75,"Comala"],["Zapote",18.95,-103.7,"Ixtlahuacán"],["Zacualpan",19.3637,-103.82331,"Comala"],["Ciudad de Villa de Álvarez",19.26722,-103.73778,"Villa de Álvarez"],["Venustiano Carranza",19.01076,-104.11049,"Manzanillo"],["Veladero de los Otates",19.26081,-104.33805,"Manzanillo"],["Vallejo",19.11667,-103.95,"Armería"],["Rancho Valenzuela",18.95556,-103.86361,"Tecomán"],["Trapichillos",19.16037,-103.52627,"Colima"],["Ticuizitán",19.1771,-103.64125,"Colima"],["Tepostitlán",18.86667,-103.65,"Ixtlahuacán"],["Puertecito de Lajas",19.23647,-104.1913,"Manzanillo"],["Teotolmoloya",19.23333,-104.25,"Manzanillo"],["Tenexcamilpa",19.4,-103.48333,"Colima"],["Tecuán",18.8,-103.86667,"Tecomán"],["Tecomán",18.91614,-103.87713,"Tecomán"],["Tecolapa",19.01871,-103.83065,"Tecomán"],["Tapeixtles",19.06912,-104.28339,"Manzanillo"],["Tamala",19.06667,-103.75,"Colima"],["Suchitlán",19.37511,-103.7103,"Comala"],["Santiago",19.1251,-104.35583,"Manzanillo"],["Santa Rosa",18.95,-103.6,"Ixtlahuacán"],["Santa Rosa",18.9,-103.93333,"Tecomán"],["Santa Rita",19.01178,-104.094,"Manzanillo"],["San José de Camotlán",19.25,-104.23333,"Manzanillo"],["San José",19.31833,-103.67694,"Colima"],["San José de Lúmber",19.18268,-104.12522,"Manzanillo"],["San Joaquín",19.2763,-103.64622,"Cuauhtémoc"],["La Culebra",19.19055,-104.68022,"Colima"],["San Emigdio",19.19722,-103.58111,"Colima"],["San Cayetano",19.26667,-103.68333,"Cuauhtémoc"],["San Buenaventura",19.01379,-104.16026,"Manzanillo"],["San Antonio",19.43333,-103.75,"Comala"],["San Antonio",19.42626,-104.02292,"Minatitlán"],["San Ángel",18.94673,-103.86568,"Tecomán"],["Sampalmar",19.35,-103.98333,"Villa de Álvarez"],["Salsipuedes",19.41667,-103.78333,"Comala"],["Salitrillos",19.09917,-103.56389,"Colima"],["Salagua",19.11145,-104.32893,"Manzanillo"],["Río Marabasco",19.22863,-104.52871,"Manzanillo"],["Rincón de López",19.05359,-103.93307,"Armería"],["El Barrio",19.1677,-103.82439,"Coquimatlán"],["Rancho Solo",18.92757,-103.70562,"Ixtlahuacán"],["Rancho del Padre",19.28333,-104.25,"Manzanillo"],["Punta de Agua de Camotlán",19.16167,-104.26632,"Manzanillo"],["Puerta Pesada",19.28333,-103.65,"Cuauhtémoc"],["Puerta Grande",19.43333,-103.66667,"Cuauhtémoc"],["Puerta de Ánzar",19.11837,-103.54963,"Colima"],["Pueblo Viejo",19.15049,-103.65085,"Colima"],["Pueblo Viejo",19.1,-104.01667,"Armería"],["Pueblo Nuevo",19.31856,-103.92169,"Villa de Álvarez"],["Providencia",19.3,-103.66667,"Cuauhtémoc"],["Potrero Grande",19.31427,-104.08653,"Minatitlán"],["Playa de Oro",19.13313,-104.51566,"Manzanillo"],["Piscila",19.15875,-103.70152,"Colima"],["Paticajo",19.30194,-104.15333,"Minatitlán"],["Paso del Río",18.95528,-103.94417,"Tecomán"],["La Parota Herrada",19.355,-103.9375,"Minatitlán"],["Palo Verde",19.27642,-104.14516,"Minatitlán"],["Palmar de Juluapan",19.13333,-104.43333,"Manzanillo"],["Palmar de Caballeros",18.96667,-103.98333,"Armería"],["Agua Caliente",19.21665,-103.63478,"Cuauhtémoc"],["Ojo de Agua",19.31667,-103.88333,"Villa de Álvarez"],["Ocotillo",19.3331,-103.64943,"Cuauhtémoc"],["Nuevo el Petatero",19.157,-104.36285,"Manzanillo"],["Nogueras",19.32361,-103.74,"Comala"],["Montitlán",19.40139,-103.62083,"Cuauhtémoc"],["Miramar",19.12257,-104.39032,"Manzanillo"],["Minatitlán",19.36667,-104.06667,"Minatitlán"],["Milán",19.35622,-104.08426,"Minatitlán"],["Manzanillo",19.11695,-104.34214,"Manzanillo"],["Lomas de Ávila Camacho",19.29069,-104.24993,"Manzanillo"],["Madrid",19.08408,-103.87032,"Tecomán"],["Los Tepames",19.09389,-103.6225,"Colima"],["Los Sauces",19.43333,-103.98333,"Minatitlán"],["Los Reyes (Zorrillos)",18.98194,-104.06313,"Armería"],["Pascuales",18.86174,-103.9508,"Tecomán"],["Los Parajes",19.2356,-104.41532,"Manzanillo"],["Los Ortices",19.11296,-103.7334,"Colima"],["Los Mezcales",19.33734,-103.77554,"Comala"],["Los Mezcales",19.15986,-103.76422,"Colima"],["Los Mezcales",18.73333,-103.71667,"Tecomán"],["Los Limones",19.23605,-103.78113,"Coquimatlán"],["Los Horcones",19.43333,-103.61667,"Cuauhtémoc"],["Los Delgados",19.1,-104.33333,"Colima"],["Los Colomos",19.40389,-103.75194,"Comala"],["Los Cocales",19.08333,-104.3,"Manzanillo"],["Los Chinos",19.03333,-103.86667,"Tecomán"],["Los Asmoles",19.12044,-103.77314,"Colima"],["Los Amoles",18.93333,-103.7,"Ixtlahuacán"],["Los Almárcigos",19.16343,-104.12659,"Manzanillo"],["Loma Alta",19.38158,-103.6074,"Cuauhtémoc"],["Lo de Villa",19.23052,-103.76787,"Colima"],["Lo de Vega",18.78333,-103.83333,"Tecomán"],["Lo de Rincón",19.03333,-103.7,"Ixtlahuacán"],["Llano Grande",19.13333,-104.5,"Manzanillo"],["La Tropicana",18.95486,-104.03908,"Armería"],["Las Truchas",19.33806,-104.08806,"Minatitlán"],["Las Trancas",19.05003,-103.71293,"Ixtlahuacán"],["Tinajitas",19.05982,-103.56356,"Colima"],["Las Pesadas",19.39959,-104.0833,"Minatitlán"],["Las Parotas",19.26667,-104.3,"Manzanillo"],["Las Parotas",19.19979,-103.7104,"Colima"],["La Sota",18.77806,-103.69306,"Tecomán"],["Las Nuevas Juntas",19.0566,-104.22212,"Manzanillo"],["Las Humedades",18.88028,-103.93889,"Tecomán"],["Las Higueras",19.17916,-103.67189,"Colima"],["Las Guásimas",19.35288,-104.06699,"Minatitlán"],["Las Golondrinas",19.13757,-103.76484,"Colima"],["Las Cuatas",19.41604,-103.6906,"Comala"],["La Salada",19.05536,-103.78511,"Tecomán"],["La Rosa de San José de Lúmber",19.18706,-104.11114,"Manzanillo"],["Quesería",19.38605,-103.57391,"Cuauhtémoc"],["Bajío de la Leona",19.2195,-103.56645,"Colima"],["La Plaza Vieja",18.81667,-103.63333,"Tecomán"],["La Piedra",19.31902,-104.21327,"Colima"],["La Peñita",19.25,-104.48333,"Colima"],["La Palma",19.28993,-103.63166,"Cuauhtémoc"],["La Noria",18.98333,-104,"Armería"],["La Noria",18.82842,-103.84693,"Tecomán"],["La Mesa",19.38333,-103.73333,"Comala"],["La Mesa",19.35,-103.76667,"Comala"],["La Manzanilla",18.8,-103.85,"Tecomán"],["Pueblo Juárez",19.16832,-103.93218,"Coquimatlán"],["La Lima",19.40289,-103.67094,"Villa de Álvarez"],["La Lima",19.22711,-104.33844,"Manzanillo"],["La Joya",19.43976,-103.65044,"Cuauhtémoc"],["Huiscolotila",19.22321,-104.37524,"Manzanillo"],["La Guayabilla",19.15,-104.53333,"Manzanillo"],["La Fundición",19.14057,-104.01945,"Armería"],["La Fundición",19.13333,-103.98333,"Coquimatlán"],["La Estancia",19.23155,-103.68158,"Colima"],["La Esperanza",19.17149,-103.86358,"Coquimatlán"],["La Cruz Vieja",19.25,-104.21667,"Manzanillo"],["La Central",19.14192,-104.43758,"Manzanillo"],["La Capacha",19.28182,-103.69162,"Colima"],["Ex-Hacienda la Cañada",19.30413,-103.77963,"Comala"],["La Caja",19.3705,-103.79897,"Comala"],["La Becerrera",19.45399,-103.71545,"Comala"],["La Audiencia",19.11038,-104.34744,"Colima"],["La Atrevida",19.25,-103.7,"Colima"],["La Atravesada",19.106,-104.02689,"Armería"],["La Armonía",19.25,-103.73333,"Colima"],["La Albarrada",19.23333,-103.71667,"Colima"],["Juluapan",19.30821,-103.83032,"Villa de Álvarez"],["Pueblo Juárez (La Magdalena)",19.16722,-103.93111,"Coquimatlán"],["Juanacatlán",19.33333,-103.9,"Villa de Álvarez"],["Jiliotupa",19.05562,-103.75472,"Ixtlahuacán"],["Jicotán Viejo",19.06667,-104.01667,"Armería"],["Jicotán Nuevo",19.1,-103.9,"Coquimatlán"],["Jayamitas",19.16083,-103.84491,"Coquimatlán"],["Jalipa",19.12064,-104.2685,"Manzanillo"],["Jala",19.12709,-103.85435,"Coquimatlán"],["Ixtlahuacán",19.001,-103.73713,"Ixtlahuacán"],["Huerta",19.25,-103.58333,"Cuauhtémoc"],["La Higuerita",18.98385,-103.93649,"Armería"],["Rancho de Guerrero",19.30222,-103.76944,"Comala"],["Guasango",18.81667,-103.9,"Tecomán"],["Ojo de Agua la Huaracha",19.06762,-103.87415,"Tecomán"],["Guadalupe",19.11667,-103.56667,"Colima"],["Las Peñitas",19.1068,-103.75984,"Colima"],["Estrecho",19.13333,-104.51667,"Manzanillo"],["Estapilla",18.97672,-103.53142,"Colima"],["El Escribano",19.22111,-103.75667,"Colima"],["Emiliano Zapata",19.18008,-104.51807,"Manzanillo"],["El Zacate",19,-104.11667,"Manzanillo"],["El Trapiche",19.27766,-103.66155,"Cuauhtémoc"],["Tecuanillo",18.81517,-103.9013,"Tecomán"],["El Tamarindo",18.73114,-103.72371,"Tecomán"],["El Cerano",19.18583,-103.84389,"Coquimatlán"],["El Rosario",19.05762,-103.87132,"Tecomán"],["El Remudadero",19.41733,-103.75095,"Comala"],["El Remate",19.41876,-103.79573,"Comala"],["El Real",18.85306,-103.91611,"Tecomán"],["El Puertecito",19.04057,-103.92138,"Armería"],["Platanarillos",19.39889,-103.96056,"Minatitlán"],["El Pedregal",19.25781,-103.83182,"Villa de Álvarez"],["El Parián",19.30146,-103.64336,"Cuauhtémoc"],["El Palo Verde",18.9,-104.05,"Colima"],["El Naranjo",19.12883,-104.41608,"Manzanillo"],["El Naranjal",19.40984,-103.65403,"Villa de Álvarez"],["El Mixcuate",19.31609,-103.93456,"Villa de Álvarez"],["El Huizcolote",19.27226,-104.29013,"Manzanillo"],["El Fresno",19.30056,-104.0675,"Minatitlán"],["Ex-Hacienda el Espinal",19.25307,-103.78169,"Villa de Álvarez"],["El Diezmo",19.25576,-103.69776,"Colima"],["El Cuastecomate",19.21667,-102.66667,"Colima"],["El Colomo",19.06015,-104.25727,"Manzanillo"],["El Cóbano",19.30541,-103.64053,"Cuauhtémoc"],["El Ciruelo",18.95611,-104.14,"Manzanillo"],["El Chino",19.11586,-103.91893,"Coquimatlán"],["El Chical",19.23619,-103.84736,"Coquimatlán"],["El Charco",19.23881,-104.49649,"Manzanillo"],["El Chocohuiztle",18.97944,-104.19083,"Manzanillo"],["El Cerrito",19.25,-104.45,"Manzanillo"],["El Centinela de Abajo",19.17075,-104.58827,"Manzanillo"],["El Carrizalillo",18.75,-103.78333,"Tecomán"],["El Carrizal",19.37012,-103.6826,"Villa de Álvarez"],["El Carrizal",18.76667,-103.81667,"Tecomán"],["El Café",19,-103.98333,"Armería"],["El Cacao",19.25417,-104.17389,"Manzanillo"],["El Balcón",19.23731,-103.78525,"Colima"],["El Arrayanal",19.2766,-104.10839,"Minatitlán"],["El Algodonal",19.23425,-103.95731,"Coquimatlán"],["El Alcomún",19.09717,-103.81936,"Coquimatlán"],["Don Tomás",19.23038,-104.39172,"Manzanillo"],["Don Tomás",19.18333,-104.35,"Manzanillo"],["Cuauhtémoc",19.32886,-103.60199,"Cuauhtémoc"],["Crucero el Naranjo",19.15,-103.48333,"Colima"],["Corralitos",19.18861,-103.55278,"Colima"],["Coquimatlán",19.20355,-103.81054,"Coquimatlán"],["Copales",19.05,-103.53333,"Colima"],["Las Compuertas",19.18414,-104.38457,"Manzanillo"],["Comala",19.32374,-103.7609,"Comala"],["Colima",19.24473,-103.7127,"Colima"],["Cofradía de Suchitlán",19.4101,-103.70216,"Comala"],["Cofradía de Juluapan",19.31667,-103.93333,"Villa de Álvarez"],["Cofradía",19.43333,-103.55,"Colima"],["Codorniz",19.33333,-103.7,"Villa de Álvarez"],["Coatán",18.99803,-103.97615,"Armería"],["Augusto Gómez Villanueva",19.02067,-104.00269,"Armería"],["Ciruelito de la Marina",19.25588,-104.22334,"Manzanillo"],["El Chupadero",18.74972,-103.80333,"Tecomán"],["El Chivato",19.32675,-103.69934,"Villa de Álvarez"],["Chiquihuixtlán",18.75,-103.71667,"Tecomán"],["Chiapa",19.33685,-103.65309,"Cuauhtémoc"],["El Chavarín",19.20132,-104.55906,"Manzanillo"],["Chandiablo",19.19883,-104.33933,"Manzanillo"],["Chamila",18.94921,-103.68541,"Ixtlahuacán"],["Chalipa",18.73333,-103.75,"Colima"],["Cerro de Ortega",18.75017,-103.719,"Tecomán"],["Los Cedros",19.28387,-104.23933,"Manzanillo"],["Caután",19.02511,-103.70778,"Ixtlahuacán"],["Cardona",19.2249,-103.65805,"Colima"],["Canoa Verde",18.94056,-104.10333,"Armería"],["Canoas",19.25621,-104.14908,"Manzanillo"],["Campos",19.02464,-104.31106,"Manzanillo"],["Campo Cuatro",19.35534,-103.85411,"Comala"],["Camotlán de Miraflores",19.22039,-104.23463,"Manzanillo"],["Camichín",19.27797,-104.17839,"Manzanillo"],["Callejones",18.81505,-103.63287,"Tecomán"],["La Coliguana",18.9935,-104.23024,"Manzanillo"],["Caleras",18.99587,-103.87853,"Tecomán"],["Calabozo",19.41667,-103.68333,"Comala"],["Cajitlán",18.96667,-103.88333,"Tecomán"],["Buenavista",19.2506,-103.61076,"Cuauhtémoc"],["Ciudad de Armería",18.93695,-103.96482,"Armería"],["La Boca de Apiza",18.6889,-103.73974,"Colima"],["Alzada",19.2586,-103.52889,"Cuauhtémoc"],["Alcaraces",19.365,-103.57617,"Cuauhtémoc"],["Agua Zarca",19.38333,-104.06667,"Minatitlán"],["Agua Zarca",19.21533,-103.9341,"Coquimatlán"],["Agua Salada",19.1,-103.8,"Coquimatlán"],["Agua Fría",19.30284,-104.06326,"Minatitlán"],["Agua Blanca",19.06323,-104.0557,"Manzanillo"],["Acatitán",19.14551,-103.72306,"Colima"],["Las Guásimas (Las Borregas)",19.11639,-103.725,"Colima"],["Agua Salada",19.44269,-104.04268,"Minatitlán"],["El Sauz",19.44528,-103.98917,"Minatitlán"],["El Terrero",19.44463,-103.94933,"Minatitlán"],["Zapote",19.43056,-103.93333,"Minatitlán"],["Rastrojitos",19.42583,-103.98778,"Minatitlán"],["Ranchitos",19.40583,-103.96667,"Minatitlán"],["Campo Dos",19.41667,-103.86667,"Comala"],["Campo Tres",19.40715,-103.85956,"Comala"],["Agosto",19.39944,-103.72917,"Comala"],["El Bordo",19.40833,-103.68194,"Villa de Álvarez"],["Rancho de Aguirre",19.39583,-103.675,"Villa de Álvarez"],["El Coyonqui",19.38124,-103.66674,"Cuauhtémoc"],["Rancho Blanco",19.35276,-103.58097,"Cuauhtémoc"],["Rancho Tene",19.33543,-103.49909,"Cuauhtémoc"],["Agua de Rana",19.28333,-103.54722,"Cuauhtémoc"],["El Camichín",19.29548,-103.55895,"Cuauhtémoc"],["La Parotita",19.29233,-103.53835,"Cuauhtémoc"],["Cerro Colorado",19.33638,-103.55511,"Cuauhtémoc"],["Palmillas",19.35186,-103.55138,"Cuauhtémoc"],["El Aguacate",19.33609,-103.57456,"Cuauhtémoc"],["Rancho Grande",19.35,-103.57917,"Cuauhtémoc"],["El Ramalazo",19.34431,-103.58378,"Cuauhtémoc"],["Hacienda Vieja",19.27085,-103.65941,"Cuauhtémoc"],["El Aguinaldo",19.30065,-103.66101,"Cuauhtémoc"],["El Carrizalillo",19.35028,-103.68667,"Villa de Álvarez"],["Las Joyitas",19.33194,-103.68028,"Villa de Álvarez"],["La Montrica",19.33639,-103.69889,"Villa de Álvarez"],["Corrales",19.34167,-103.71806,"Comala"],["Pastores",19.31389,-103.70472,"Villa de Álvarez"],["El Chanal",19.29472,-103.70583,"Colima"],["La Mojonera",19.29925,-103.71675,"Villa de Álvarez"],["Los Llanitos",19.32517,-103.74414,"Comala"],["Mina Peña",19.27567,-103.75674,"Villa de Álvarez"],["Peñitas (El Seis)",19.31917,-103.81861,"Villa de Álvarez"],["La Limonera",19.30861,-103.82083,"Villa de Álvarez"],["Los Picachos",19.30861,-103.83944,"Villa de Álvarez"],["El Pochote",19.29639,-103.86472,"Villa de Álvarez"],["Campo Cuatro",19.35417,-103.8525,"Comala"],["La Sidra",19.25069,-103.98507,"Coquimatlán"],["Puerto del Fresno",19.35056,-103.99694,"Villa de Álvarez"],["El Convento",19.34028,-104.06694,"Minatitlán"],["El Nogal",19.31598,-104.06792,"Minatitlán"],["El Reparo",19.30109,-104.1638,"Minatitlán"],["Mata de Chile",19.27194,-104.27894,"Manzanillo"],["El Corte",19.25526,-104.36853,"Manzanillo"],["El Centinela de Arriba",19.17297,-104.58415,"Manzanillo"],["San Fernando",19.1755,-104.56723,"Manzanillo"],["La Palma",19.18487,-104.57012,"Manzanillo"],["El Ventarrón",19.18616,-104.56727,"Manzanillo"],["Jaguey",19.23333,-104.54722,"Manzanillo"],["Cuatro Vientos",19.17751,-104.54198,"Manzanillo"],["Los Vishis",19.17633,-104.51291,"Manzanillo"],["Los Acida",19.17449,-104.50847,"Manzanillo"],["San Carlos",19.17804,-104.5177,"Manzanillo"],["La Ciénega",19.17923,-104.5182,"Manzanillo"],["Peña Blanca",19.1356,-104.48596,"Manzanillo"],["La Viga",19.15596,-104.46375,"Colima"],["Cantera",19.14398,-104.42169,"Manzanillo"],["Pedro Núñez",19.16374,-104.42491,"Manzanillo"],["El Toro",19.15158,-104.40035,"Manzanillo"],["El Parejo de la Central",19.17186,-104.43171,"Manzanillo"],["El Limoncito",19.19017,-104.42901,"Manzanillo"],["La Canoa",19.22937,-104.46532,"Manzanillo"],["Barranca del Parotal",19.20549,-104.41972,"Manzanillo"],["Huiscolotila",19.22306,-104.37556,"Manzanillo"],["Felipe",19.15193,-104.37873,"Manzanillo"],["Don Andrés",19.14724,-104.3792,"Manzanillo"],["El Morralito",19.14582,-104.3438,"Manzanillo"],["El Plátano",19.17287,-104.35927,"Manzanillo"],["El Pochote",19.18418,-104.36297,"Manzanillo"],["La Huisachera",19.2125,-104.36389,"Manzanillo"],["El Piloncillo",19.22913,-104.3722,"Manzanillo"],["El Corte",19.24622,-104.36753,"Manzanillo"],["El Plátano",19.16253,-104.30295,"Manzanillo"],["La Puerta del Petatero",19.15775,-104.34311,"Manzanillo"],["Altamira",19.14111,-104.34301,"Manzanillo"],["El Volantín",19.13387,-104.32532,"Manzanillo"],["El Vidrio",19.18491,-104.26351,"Manzanillo"],["Portezuelo",19.21111,-104.24028,"Manzanillo"],["Las Vueltas",19.20306,-104.24056,"Manzanillo"],["El Campo",19.19167,-104.25417,"Manzanillo"],["Veladero de Camotlán",19.17933,-104.17419,"Manzanillo"],["El Naranjo",19.2125,-104.20833,"Manzanillo"],["Agua del Venado",19.21806,-104.20833,"Manzanillo"],["Piedra Redonda",19.18194,-104.125,"Manzanillo"],["Las Canoitas",19.12863,-104.17971,"Manzanillo"],["El Encino",19.14525,-104.11834,"Manzanillo"],["La Cebolla",19.18339,-104.08659,"Manzanillo"],["Ojo de Agua de la Palma",19.20334,-104.05792,"Coquimatlán"],["El Agostadero",19.2281,-104.10727,"Manzanillo"],["El Algodonal",19.13333,-103.8875,"Coquimatlán"],["El Pochotón",19.23333,-103.9,"Coquimatlán"],["Cruz de Piedra",19.18848,-103.89406,"Coquimatlán"],["Nahualapa",19.16056,-103.88639,"Coquimatlán"],["El Cerano",19.11667,-103.87917,"Coquimatlán"],["Quizalapa",19.23149,-103.8327,"Coquimatlán"],["El Poblado",19.24083,-103.83083,"Coquimatlán"],["La Caña",19.2225,-103.82861,"Coquimatlán"],["Las Pilastras",19.1721,-103.8267,"Coquimatlán"],["El Huizilacate",19.17446,-103.81543,"Coquimatlán"],["El Canario",19.12917,-103.76667,"Colima"],["El Gallo",19.16528,-103.825,"Coquimatlán"],["La Majada",19.19834,-103.77281,"Colima"],["Corral Redondo",19.19511,-103.79416,"Coquimatlán"],["Santa Martha",19.20039,-103.78713,"Coquimatlán"],["Buenos Aires",19.22751,-103.7937,"Coquimatlán"],["El Torreón",19.23938,-103.76561,"Colima"],["El Yaqui",19.24189,-103.76008,"Villa de Álvarez"],["Albarrada",19.23333,-103.71667,"Colima"],["El Cortijo",19.24542,-103.7528,"Colima"],["Puente Quemado",19.2186,-103.75099,"Colima"],["El Cascalote",19.20837,-103.77033,"Colima"],["Las Lomas",19.20063,-103.75765,"Colima"],["El Alpuyequito",19.1809,-103.72196,"Colima"],["Loma de Juárez",19.19428,-103.74917,"Colima"],["Las Mercedes",19.20639,-103.74125,"Colima"],["Rancho Selene",19.20799,-103.75182,"Colima"],["Quiroz",19.21733,-103.737,"Colima"],["Camichines",19.24152,-103.64027,"Cuauhtémoc"],["Agua Caliente",19.20448,-103.62645,"Colima"],["El Alpuyeque",19.19951,-103.71094,"Colima"],["Altamira",19.19737,-103.7065,"Colima"],["El Salado",19.19475,-103.69391,"Colima"],["El Tamarindo",19.19661,-103.70729,"Colima"],["Los Cuates",19.18497,-103.71217,"Colima"],["El Bajío",19.18413,-103.70245,"Colima"],["Arroyo Verde",19.14345,-103.69403,"Colima"],["El Agostadero",19.12745,-103.65416,"Colima"],["El Agua de los Puercos",19.13404,-103.63749,"Colima"],["Papelillo",19.17813,-103.66798,"Colima"],["Chacalcáhuitl",19.15704,-103.64767,"Colima"],["Santa Rosa",19.15144,-103.64119,"Colima"],["El Plan",19.13196,-103.62671,"Colima"],["La Cruz",19.14835,-103.57527,"Colima"],["El Jardín",19.16256,-103.57902,"Colima"],["Paso del Zarco",19.17039,-103.59545,"Colima"],["La Tecomata",19.175,-103.58611,"Colima"],["Santa Fe",19.18321,-103.5908,"Colima"],["La Primavera",19.19262,-103.60965,"Colima"],["La Media Luna",19.21105,-103.55931,"Colima"],["El Bordo",19.2013,-103.52587,"Colima"],["El Santo Niño",19.19754,-103.5158,"Colima"],["El Astillero de Arriba",19.18703,-103.55653,"Colima"],["La Loma de Ignacio Allende",19.20507,-103.59582,"Colima"],["El Astillero de Abajo",19.18095,-103.57914,"Colima"],["La Tecomaca",19.17607,-103.58581,"Colima"],["Guaycura",19.17007,-103.54718,"Colima"],["El Calavero",19.16235,-103.5324,"Colima"],["La Soledad",19.14998,-103.52967,"Colima"],["Colomitos",19.14184,-103.53253,"Colima"],["San Juan",19.13924,-103.5629,"Colima"],["La Tijera",19.13146,-103.56693,"Colima"],["San Pablo",19.12804,-103.5422,"Colima"],["La Brújula",19.10689,-103.54314,"Colima"],["Granadillo",19.08184,-103.53833,"Colima"],["Barranca Seca",19.06162,-103.52389,"Colima"],["El Huicumo",19.02595,-103.56892,"Colima"],["La Noria",19.02374,-103.56066,"Colima"],["La Palma",19.00542,-103.56869,"Colima"],["Volcancillos",19.00521,-103.6092,"Ixtlahuacán"],["Tinajas",19.04201,-103.58383,"Colima"],["Parotas de Mejía",19.07559,-103.5541,"Colima"],["Los Brasiles",19.07217,-103.58418,"Colima"],["Los Charcos",19.07493,-103.58889,"Colima"],["La Pedregosa",19.08646,-103.60069,"Colima"],["El Amarradero",19.06091,-103.59292,"Colima"],["El Limón",19.02612,-103.62815,"Ixtlahuacán"],["La Higuerita",19.0477,-103.62923,"Colima"],["El Amarradero",19.05338,-103.63858,"Colima"],["El Curindal",19.07133,-103.62605,"Colima"],["El Naranjito",19.10751,-103.64059,"Colima"],["El Aguacate",19.06496,-103.64907,"Colima"],["El Guayabo",19.0524,-103.65003,"Ixtlahuacán"],["El Manchón",19.03569,-103.63905,"Colima"],["El Naranjito",19.02575,-103.69642,"Ixtlahuacán"],["La Tabaquera",19.02711,-103.65712,"Ixtlahuacán"],["Canoitas",19.04009,-103.68332,"Ixtlahuacán"],["El Tepehuaje Gordo",19.07067,-103.68026,"Ixtlahuacán"],["Platanitos",19.0822,-103.6661,"Colima"],["Piedra Ancha",19.08106,-103.67974,"Colima"],["La Escondida",19.10274,-103.68084,"Colima"],["Agua Cercada",19.11954,-103.68327,"Colima"],["La Zapotera",19.06078,-103.6973,"Ixtlahuacán"],["La Presa",19.01159,-103.70243,"Ixtlahuacán"],["Rancho Nuevo",19.11163,-103.76148,"Colima"],["Las Peñitas",19.10556,-103.75917,"Colima"],["La Mina",19.10944,-103.78071,"Colima"],["La Lomita",19.11307,-103.76845,"Colima"],["Aquiles Serdán (Tamala)",19.00491,-103.75713,"Ixtlahuacán"],["Crucero de Turla",19.02648,-103.79356,"Tecomán"],["El Túnel",19.04377,-103.87229,"Tecomán"],["El Ranchito",19.04657,-103.87502,"Tecomán"],["El Túnel",19.04571,-103.88272,"Tecomán"],["Las Compuertas",19.00219,-103.88717,"Tecomán"],["Excaltitán",19.01709,-103.9231,"Armería"],["Placetas",19.0279,-103.90494,"Tecomán"],["La Ilusión",19.04008,-103.90666,"Tecomán"],["El Banco",19.09382,-103.90082,"Armería"],["Coastecomatán",19.11543,-103.90012,"Coquimatlán"],["El Chino",19.1171,-103.94277,"Armería"],["El Banco de Jicotán",19.09371,-103.90094,"Armería"],["La Mina",19.03566,-104.04191,"Manzanillo"],["La Roblera",19.00858,-104.03849,"Armería"],["La Parota",19.0381,-104.07797,"Manzanillo"],["Las Guásimas",19.08883,-104.06123,"Manzanillo"],["Las Lajas",19.06897,-104.08486,"Manzanillo"],["La Calera",19.0375,-104.12965,"Manzanillo"],["El Quemado",19.04658,-104.16139,"Manzanillo"],["El Tambo",19.0639,-104.14093,"Manzanillo"],["Arroyo Seco",19.07242,-104.16447,"Manzanillo"],["Las Juntas de Arriba",19.08111,-104.14239,"Manzanillo"],["El Pará",19.1098,-104.15114,"Manzanillo"],["La Canoita",19.1131,-104.18226,"Manzanillo"],["Paso Ancho",19.07265,-104.17338,"Manzanillo"],["La Ladrillera",19.0625,-104.2125,"Manzanillo"],["La Viga",19.06962,-104.21249,"Manzanillo"],["Santa Rita de la Barranca",19.07976,-104.21212,"Manzanillo"],["El Aguacatillo",19.09726,-104.19012,"Manzanillo"],["El Águila",19.10584,-104.2055,"Manzanillo"],["El Bosque",19.12003,-104.19718,"Manzanillo"],["Francisco Villa",19.10769,-104.25807,"Manzanillo"],["Colombo",19.0625,-104.25833,"Manzanillo"],["Las Pilas",19.09722,-104.29167,"Manzanillo"],["Las Hadas",19.10278,-104.34861,"Manzanillo"],["Rancho La Cuarentena",19.12083,-104.38889,"Manzanillo"],["Sierra Madre",19.1164,-104.39312,"Manzanillo"],["Majagua",19.10711,-104.4495,"Manzanillo"],["Patty",18.99167,-104.06667,"Armería"],["Guadalupe",18.96657,-104.05571,"Armería"],["El Caminero",18.96509,-104.05186,"Armería"],["El Treinta y Tres",18.96308,-104.04901,"Armería"],["San Felipe",18.96038,-104.04567,"Armería"],["La Cruz",18.93897,-104.02068,"Armería"],["Rancho Blanco",18.93417,-104.08725,"Armería"],["Cuyutlán",18.9192,-104.06969,"Armería"],["Las Maravillas",18.92693,-104.01232,"Armería"],["Cuyutlancillo",18.92509,-104.02824,"Armería"],["El Nidito",18.93701,-104.02907,"Armería"],["Puerta Negra",18.97917,-103.98889,"Armería"],["Rincón del Diablo",18.93957,-104.00676,"Armería"],["Santander",18.93267,-104.00241,"Armería"],["Armería",18.91675,-103.96976,"Armería"],["Mendoza",18.90802,-103.96621,"Armería"],["La Curva",18.90245,-103.99072,"Armería"],["González",18.87995,-103.97196,"Armería"],["El Paraíso",18.87598,-103.99139,"Armería"],["El Paraíso",18.88538,-103.90141,"Tecomán"],["El Almeal",18.88474,-103.94568,"Tecomán"],["La Gloria",18.87257,-103.9299,"Tecomán"],["El Vergel",18.87368,-103.93054,"Tecomán"],["El Palmar",18.88752,-103.93323,"Tecomán"],["El Higueral",18.90086,-103.92685,"Tecomán"],["La Galera",18.91513,-103.93667,"Tecomán"],["Adolfo Ruíz Cortinez",18.93952,-103.93964,"Tecomán"],["Cofradía de Juárez",18.96128,-103.95559,"Armería"],["El Mangal",18.9825,-103.93194,"Armería"],["La Báscula",18.94389,-103.9311,"Tecomán"],["Colonia Bayardo",18.94667,-103.91777,"Tecomán"],["Las Ánimas",18.97461,-103.88885,"Tecomán"],["Casahuate",18.97029,-103.8888,"Tecomán"],["El Llano",18.93211,-103.90994,"Tecomán"],["Cofradía de Juárez",18.92512,-103.87424,"Tecomán"],["Casa Blanca",18.95987,-103.87901,"Tecomán"],["La Herradura",18.95564,-103.88369,"Tecomán"],["La Colmena",18.95306,-103.90417,"Tecomán"],["Campo Real",18.90157,-103.89493,"Tecomán"],["Colonia Ladislao Moreno",18.9,-103.91338,"Tecomán"],["El Vergel",18.89485,-103.9087,"Tecomán"],["El Molcajete",18.8925,-103.90031,"Tecomán"],["Los Manolos",18.88181,-103.92535,"Tecomán"],["San José",18.88263,-103.88804,"Tecomán"],["El Jarano",18.87595,-103.87429,"Tecomán"],["Ibañez",18.88647,-103.8731,"Tecomán"],["Santa Elena [Granja]",18.88724,-103.85747,"Tecomán"],["El Triángulo de Pineda",18.89779,-103.86791,"Tecomán"],["Doble \"R\"",18.89026,-103.84781,"Tecomán"],["El Delirio",18.89603,-103.85751,"Tecomán"],["La Cruz",18.91193,-103.86221,"Tecomán"],["La Atlántida",18.91871,-103.8562,"Tecomán"],["La Cuarta",18.9156,-103.84895,"Tecomán"],["La Fortaleza",18.92933,-103.85752,"Tecomán"],["Rancho Grande",18.92872,-103.86899,"Tecomán"],["Rancho Nuevo",18.94088,-103.86735,"Tecomán"],["El Bajío",18.96988,-103.86664,"Tecomán"],["Puerta de Caleras",18.97864,-103.85731,"Tecomán"],["La Vainilla",18.98338,-103.84182,"Tecomán"],["San Carlos",18.96167,-103.86083,"Tecomán"],["Las Tres Palmas",18.93844,-103.8522,"Tecomán"],["El Regimiento",18.91619,-103.84086,"Tecomán"],["Rancho Iglesias",18.87638,-103.81068,"Tecomán"],["Cofradía de Hidalgo",18.90242,-103.79205,"Tecomán"],["Las Pilas",18.91917,-103.78972,"Tecomán"],["San Miguel",18.92685,-103.83168,"Tecomán"],["Angeles de los Infiernos",18.94252,-103.76894,"Ixtlahuacán"],["El Rincón del Diablo",18.91563,-103.76659,"Ixtlahuacán"],["El Plan del Zapote",18.88716,-103.69354,"Ixtlahuacán"],["San Gabriel",18.9142,-103.73189,"Ixtlahuacán"],["San Marcos",18.92943,-103.67895,"Ixtlahuacán"],["El Alpuyeque",18.94072,-103.69152,"Ixtlahuacán"],["La Noria",18.94035,-103.71283,"Ixtlahuacán"],["El Tecualanal",18.97002,-103.71574,"Ixtlahuacán"],["Santa Inés",18.91917,-103.67207,"Ixtlahuacán"],["La Tepamera",18.99172,-103.64154,"Ixtlahuacán"],["El Guamúchil",18.96645,-103.63706,"Ixtlahuacán"],["La Tunita",18.92861,-103.65046,"Ixtlahuacán"],["Higueras de Santa Rosa",18.9115,-103.66217,"Ixtlahuacán"],["Plan de la Paracuatera",18.91667,-103.625,"Ixtlahuacán"],["El Capire",18.90817,-103.66002,"Ixtlahuacán"],["Las Conchas",18.88607,-103.63296,"Ixtlahuacán"],["Agua de la Virgen",18.9382,-103.62722,"Ixtlahuacán"],["Ojo de Agua",18.97615,-103.59012,"Ixtlahuacán"],["Las Truchas",18.97234,-103.62064,"Ixtlahuacán"],["El Camichín",18.96034,-103.59262,"Ixtlahuacán"],["Veintiséis de Julio",18.95288,-103.59363,"Ixtlahuacán"],["El Aserradero",18.92833,-103.60823,"Ixtlahuacán"],["Puerto los Perdices",18.91943,-103.58736,"Ixtlahuacán"],["El Huilanche",18.91087,-103.60131,"Ixtlahuacán"],["La Garrapata",18.89407,-103.56721,"Colima"],["Las Tunas",18.90878,-103.55229,"Colima"],["Callejones",18.84583,-103.65,"Ixtlahuacán"],["La Soledad",18.78323,-103.67215,"Tecomán"],["Galeana",18.77265,-103.70886,"Tecomán"],["El Refugio",18.77802,-103.71193,"Tecomán"],["Amela",18.77052,-103.73762,"Tecomán"],["La Cinta",18.8,-103.70833,"Tecomán"],["Cabeza de Toro",18.79139,-103.75056,"Tecomán"],["San Miguel del Ojo de Agua",18.82214,-103.70182,"Tecomán"],["Chanchopa",18.86549,-103.73706,"Tecomán"],["Zanja Prieta",18.78746,-103.78456,"Tecomán"],["El Chococo",18.76624,-103.7871,"Tecomán"],["Las Lomitas",18.77056,-103.78202,"Tecomán"],["El Chococo",18.76629,-103.78678,"Tecomán"],["San Martín",18.77795,-103.78089,"Tecomán"],["El Cortijo",18.78048,-103.80162,"Tecomán"],["Amela",18.80169,-103.78387,"Tecomán"],["El Diecinueve",18.81158,-103.80502,"Tecomán"],["El Dorado",18.81493,-103.80542,"Tecomán"],["San Francisco",18.82337,-103.8063,"Tecomán"],["La Candelaria",18.82973,-103.79165,"Tecomán"],["El Saucito",18.86554,-103.8001,"Tecomán"],["Los Álvarez Uno",18.86453,-103.80167,"Tecomán"],["Juan Pedro",18.8406,-103.80112,"Tecomán"],["Cofradía de Morelos",18.86835,-103.83551,"Tecomán"],["Los Álvarez Dos (Juan Pedro)",18.8571,-103.82321,"Tecomán"],["La Primavera",18.84903,-103.82888,"Tecomán"],["Las Rositas",18.83511,-103.81828,"Tecomán"],["El Jaral",18.82778,-103.81353,"Tecomán"],["San Miguel",18.80991,-103.8118,"Tecomán"],["Papaloapan",18.80326,-103.81734,"Tecomán"],["La Parotita",18.80071,-103.7963,"Tecomán"],["San Antonio (Valle Nuevo)",18.78665,-103.81861,"Tecomán"],["Rancho Nuevo",18.76814,-103.80184,"Tecomán"],["El Ahijadero",18.76285,-103.82063,"Tecomán"],["La Lucita",18.81833,-103.80917,"Tecomán"],["Valle Nuevo",18.79767,-103.81496,"Tecomán"],["El Carmen",18.78443,-103.82447,"Tecomán"],["San Rafael",18.78749,-103.83001,"Tecomán"],["Chanilama",18.78481,-103.85079,"Tecomán"],["El Destierro",18.7879,-103.83006,"Tecomán"],["Bella Unión",18.79763,-103.83269,"Tecomán"],["Rancho Verde",18.80367,-103.86564,"Tecomán"],["El Platanal",18.81516,-103.85597,"Tecomán"],["El Palenque",18.80937,-103.84084,"Tecomán"],["Cerrito de Aguilar",18.82447,-103.84494,"Tecomán"],["El Antojo",18.82563,-103.85011,"Tecomán"],["La Tarecua",18.84411,-103.83196,"Tecomán"],["San Juan",18.85922,-103.84527,"Tecomán"],["La Tijera",18.84172,-103.8368,"Tecomán"],["Rancho Camelina",18.83377,-103.84188,"Tecomán"],["Rancho Maritza",18.82873,-103.85715,"Tecomán"],["Yautepec",18.83034,-103.86235,"Tecomán"],["Rancho Corralejo",18.83724,-103.87442,"Tecomán"],["La Verónica",18.85795,-103.86791,"Tecomán"],["San José",18.87199,-103.88919,"Tecomán"],["El Jazmín",18.86222,-103.88853,"Tecomán"],["Las Resolanas",18.86249,-103.89205,"Tecomán"],["El Recuerdo",18.84696,-103.89221,"Tecomán"],["El Jacalón",18.84599,-103.89053,"Tecomán"],["Montecristo",18.82857,-103.89585,"Tecomán"],["La Hacienda",18.81949,-103.89497,"Tecomán"],["El Tecuanillo",18.81097,-103.89442,"Tecomán"],["Los Desmontes",18.82298,-103.89963,"Tecomán"],["El Jarocho",18.83456,-103.89297,"Tecomán"],["La Merced",18.84051,-103.92034,"Tecomán"],["La Máquina",18.84784,-103.90493,"Tecomán"],["San Martín",18.87201,-103.90734,"Tecomán"],["Nuevo México",18.86147,-103.91661,"Tecomán"],["La Primavera",18.86493,-103.92513,"Tecomán"],["La Gloria",18.873,-103.93052,"Tecomán"],["Pascuales",18.86167,-103.95083,"Tecomán"],["Santa Anita",18.85267,-103.92921,"Tecomán"],["La Cruz del Sur",18.84845,-103.92988,"Tecomán"],["Boca de Pascuales",18.85781,-103.96238,"Tecomán"],["Otero",18.74129,-103.75303,"Tecomán"],["El Tamarindo",18.73611,-103.71944,"Tecomán"],["El Ramamy",18.71854,-103.73636,"Tecomán"],["Santa Lucía",18.72885,-103.73074,"Tecomán"],["La Hacienda",18.72283,-103.72422,"Tecomán"],["Paredes Grandes",19.39028,-103.72028,"Comala"],["Manzanillo Centro Histórico",19.05222,-104.31583,"Manzanillo"],["Benito Juárez de Peña Colorada (El Poblado)",19.36222,-104.09167,"Minatitlán"],["Nuevo Cuyutlán",19.01972,-104.11778,"Manzanillo"],["Las Juntas (La Floreña)",19.05528,-104.22417,"Manzanillo"],["El Garcero",19.05583,-104.23056,"Manzanillo"],["La Nogalera",19.39472,-103.705,"Comala"],["La Cima del Progreso",19.055,-104.22778,"Manzanillo"],["La Culebra (Colimilla)",19.19,-104.68056,"Manzanillo"],["Loma de Juárez (El Mezquite)",19.19444,-103.74889,"Colima"],["El Platanar",19.34831,-104.1107,"Minatitlán"],["Agua Dulce",19.28861,-103.89,"Villa de Álvarez"],["La Colonia",18.76528,-103.72639,"Tecomán"],["Arturo Noriega Pizano",18.72889,-103.73083,"Tecomán"],["Loma de Fátima",19.18722,-103.75139,"Colima"],["La Playa (La Playita)",19.32611,-104.11861,"Minatitlán"],["Colonia Sagrado Corazón",18.93056,-103.98639,"Armería"],["La Lima",19.40389,-103.67167,"Villa de Álvarez"],["Lázaro Cárdenas",19.00694,-103.71306,"Ixtlahuacán"],["La Coconal",19.35278,-104.09806,"Minatitlán"],["Linda Vista",18.76389,-103.72861,"Tecomán"],["El Colomo",19.14778,-104.00194,"Coquimatlán"],["Laguna Seca",19.40056,-103.75083,"Comala"],["La Mameyera",19.36139,-103.71278,"Comala"],["Mascota [Balneario el Real]",18.83722,-103.93861,"Tecomán"],["Colonia Flor de Coco",18.94652,-103.94705,"Armería"],["La Yerbabuena",19.47583,-103.685,"Comala"],["Pintores Uno",19.38444,-103.69944,"Comala"],["Casitas Juluapan (Vida del Mar)",19.11333,-104.41028,"Manzanillo"],["San Ignacio",19.04944,-104.27667,"Manzanillo"],["El Seminario",19.31028,-103.63639,"Cuauhtémoc"],["El Porvenir",18.84583,-103.91778,"Tecomán"],["Laguna de Alcuzahue",18.90889,-103.78861,"Tecomán"],["Llanos de San Gabriel",18.99083,-103.73528,"Ixtlahuacán"],["Tecuanillo [Balneario]",18.815,-103.90194,"Tecomán"],["Colonia la Lupita",19.05861,-104.24028,"Manzanillo"],["San Carlos",19.16639,-104.34056,"Manzanillo"],["Rancho Kilómetro Doscientos Cincuenta y Cinco",18.97444,-103.86083,"Tecomán"],["Rebalse (Rancho Cervantes)",19.17361,-104.66278,"Manzanillo"],["El Sacrificio",18.91972,-103.82583,"Tecomán"],["Rancho Gómez",18.89972,-103.90944,"Tecomán"],["Colonia los Sauces",19.21389,-103.74083,"Colima"],["La Mira",19.15889,-104.33722,"Manzanillo"],["La Perla del Pacífico",18.72139,-103.72389,"Tecomán"],["La Frontera",19.14333,-103.72306,"Colima"],["Colonia Miguel de la Madrid Hurtado",19.33,-103.74972,"Comala"],["Las Colonias",19.315,-103.92806,"Villa de Álvarez"],["Don Fortino",19.15833,-104.23,"Manzanillo"],["Tres de Noviembre",18.89028,-103.85889,"Tecomán"],["Arturo Peña",18.90306,-103.90472,"Tecomán"],["Los Tomatillos",19.40778,-103.71167,"Comala"],["Los Ciruelos",18.98972,-103.84278,"Tecomán"],["Las Mercedes",18.88167,-103.85778,"Tecomán"],["Aráceas [Vivero]",19.23111,-103.75417,"Colima"],["Salsipuedes",18.99972,-103.88611,"Tecomán"],["Presa el Pelillo",19.00056,-103.91278,"Tecomán"],["La Sidra",19.30361,-103.71667,"Villa de Álvarez"],["Jaboncillo",19.32944,-103.71889,"Villa de Álvarez"],["Los García (El Bordo)",19.20806,-103.52028,"Colima"],["Crucero de Quizalapa",19.22278,-103.79611,"Coquimatlán"],["Residencial Camino Real",19.275,-103.66917,"Cuauhtémoc"],["San Jorge",19.04944,-104.22528,"Manzanillo"],["El Aparejito",19.37722,-103.94972,"Minatitlán"],["El Yaqui",18.83167,-103.85806,"Tecomán"],["El Fresnito",19.35889,-103.70556,"Comala"],["El Siete",18.88333,-103.8575,"Tecomán"],["Rancho Rosaritos",18.87667,-103.84611,"Tecomán"],["Las Tarjas Viejas",19.16389,-103.93667,"Coquimatlán"],["La Piña",19.24972,-104.33833,"Manzanillo"],["Las Agujas",19.46361,-104.04583,"Minatitlán"],["La Palmita",18.89278,-103.86556,"Tecomán"],["El Limón",18.87806,-103.90111,"Tecomán"],["Rancho de Jasso",18.925,-103.9,"Tecomán"],["Charco Verde",18.97611,-103.96444,"Armería"],["Las Palmas [Granja]",18.99194,-103.95361,"Armería"],["El Capricho",19.20667,-103.75917,"Colima"],["Antonio Tejeda Olivera",19.10889,-103.77861,"Colima"],["Colonia Tierra y Libertad",19.22694,-103.68639,"Colima"],["La Piedra Rajada (La Aguacatera)",19.41694,-103.72778,"Comala"],["El Frijol",19.03806,-104.21361,"Manzanillo"],["La Esmeralda",19.06528,-104.28056,"Manzanillo"],["Mi Ranchito",19.18389,-104.36333,"Manzanillo"],["El Mayorazgo",18.95556,-103.86444,"Tecomán"],["Rancho el Bonito",18.85417,-103.82,"Tecomán"],["El Fresnal",19.41333,-103.67722,"Villa de Álvarez"],["Obradores del Espinal (María Jiménez)",19.26028,-103.78222,"Villa de Álvarez"],["Colonia Carlos Vázquez",19.22167,-103.71056,"Colima"],["Felipe Torres",18.93444,-103.90972,"Tecomán"],["La Lupita",18.91611,-103.89444,"Tecomán"],["Cinco Hermanos",18.90667,-103.83167,"Tecomán"],["La Esmeralda (El Garrotero)",18.95944,-103.97806,"Armería"],["Montegrande",19.14194,-103.79889,"Colima"],["Bugambilias [Vivero]",19.19472,-103.82917,"Coquimatlán"],["Casas Gemelas",19.14083,-104.34083,"Manzanillo"],["El Sifón",18.77861,-103.715,"Tecomán"],["El Mirador",18.82694,-103.84528,"Tecomán"],["La Fortuna [Empacadora]",18.83694,-103.83944,"Tecomán"],["San Nicolás",18.80083,-103.81806,"Tecomán"],["Villa Esther",18.77889,-103.82,"Tecomán"],["Lucio Guerrero",18.90861,-103.90472,"Tecomán"],["Elena Betancourt",18.94778,-103.92333,"Tecomán"],["Rancho W",18.89444,-103.89583,"Tecomán"],["Las Cuatas",19.01639,-103.92333,"Armería"],["Don Candelario",19.00639,-103.92861,"Armería"],["La Paz",19.16639,-103.54028,"Colima"],["La Curva",19.17444,-103.6025,"Colima"],["Ignacio Carrillo",19.10583,-103.73917,"Colima"],["Tiburcio Velasco Valencia",19.22306,-103.67278,"Colima"],["Ninguno [Avícola y Ganadera de Jalisco Dos]",19.18306,-103.63667,"Colima"],["Rancho Blanco",19.34556,-103.75722,"Comala"],["Loma Alta",19.3725,-103.71833,"Comala"],["La Piedrera (La Báscula)",19.04444,-104.22,"Manzanillo"],["Rancho Fiesta",19.14056,-104.3425,"Manzanillo"],["Los Rebajes",19.19583,-104.55139,"Manzanillo"],["Javier Parra (La Lety)",19.03056,-104.20611,"Manzanillo"],["El Edén",18.99639,-104.24472,"Manzanillo"],["La Parota",19.1725,-104.34222,"Manzanillo"],["Los Horcones",18.95583,-103.87222,"Tecomán"],["Nuevo Avemaría",18.91194,-103.89139,"Tecomán"],["El Salvador (La Parotita)",18.8,-103.81306,"Tecomán"],["Rancho Leo (Mercedes del Real)",18.87222,-103.91417,"Tecomán"],["La Lagunilla",18.90778,-103.81056,"Tecomán"],["Cocoteros",18.89806,-103.87417,"Tecomán"],["Los Naranjos",18.91306,-103.90194,"Tecomán"],["Las Pilas",18.79722,-103.83306,"Tecomán"],["Rancho de Garibay",19.01444,-103.90056,"Tecomán"],["Santa María",18.99361,-103.8375,"Tecomán"],["Francisco Rojas (Corral de Chivas)",18.78583,-103.68889,"Tecomán"],["Mocambo Dos",18.82833,-103.84111,"Tecomán"],["Ninguno",19.00361,-103.8325,"Tecomán"],["Lagunas Cuatas",19.29417,-103.73056,"Villa de Álvarez"],["Los Cafetos",19.27778,-103.7825,"Villa de Álvarez"],["El Panteón",19.13,-104.01111,"Armería"],["El Lucero",18.92167,-103.96889,"Armería"],["Rafael Mora",19.05861,-103.92917,"Armería"],["Alejandro Martínez",18.95889,-103.94861,"Armería"],["El Milagro",19.15417,-103.57417,"Colima"],["San Antonio",19.23056,-103.75694,"Colima"],["Santa Azucena (Sergio Verduzco)",19.18028,-103.74611,"Colima"],["San Antonio",19.15556,-103.57083,"Colima"],["Lupe Morfín",19.17889,-103.70056,"Colima"],["Carmen Villaseñor",19.28806,-103.70944,"Colima"],["San Martín de los Pinos",19.36556,-103.72361,"Comala"],["Covechadel",19.36611,-103.72167,"Comala"],["La María",19.45778,-103.70611,"Comala"],["La Parota",19.30889,-103.79389,"Comala"],["Buenos Aires",19.40889,-103.71083,"Comala"],["Lupe Rangel",19.18833,-103.845,"Coquimatlán"],["La Higuera",19.01389,-104.15417,"Manzanillo"],["La Arena (José Luis Suárez)",19.04722,-104.22944,"Manzanillo"],["Cosme Winter",19.23333,-104.53139,"Manzanillo"],["Rincón de los Larios",19.05389,-104.235,"Manzanillo"],["La Cabaña de Don Andrés",19.11611,-104.32056,"Manzanillo"],["El Real",19.24611,-104.19889,"Manzanillo"],["La Tuna",19.44194,-104.02806,"Minatitlán"],["Los Pocitos (El Palmito)",18.8125,-103.83722,"Tecomán"],["Balleza",18.9525,-103.84833,"Tecomán"],["La Palmita",18.84306,-103.825,"Tecomán"],["El Rocío",18.74222,-103.72306,"Tecomán"],["El Rincón (San José)",18.78056,-103.78333,"Tecomán"],["El Huizache",18.9325,-103.93417,"Tecomán"],["Las Parotas (Humberto Vargas)",18.7725,-103.72611,"Tecomán"],["El Jinete",18.81472,-103.82472,"Tecomán"],["El Pedazo (Rafael Arámbula)",18.89,-103.8725,"Tecomán"],["Los Tamarindos",18.90333,-103.90722,"Tecomán"],["Ninguno [Campamento de Ejidatarios]",19.02167,-103.90389,"Tecomán"],["El Jobero",18.84583,-103.86194,"Tecomán"],["Abel Díaz Chávez",19.30528,-103.81639,"Villa de Álvarez"],["El Limoncito",19.33056,-103.72,"Villa de Álvarez"],["El Limón (El Limoncito)",19.31278,-103.98111,"Villa de Álvarez"],["El Escondido",19.30028,-103.70222,"Villa de Álvarez"],["María Dolores",18.93194,-103.99389,"Armería"],["Fernando Hernández",18.92972,-103.95833,"Armería"],["Vicente López [Cohetería]",18.93806,-103.94556,"Armería"],["Chavarín",18.98889,-103.96222,"Armería"],["Jesús María",18.8925,-104.00389,"Armería"],["La Providencia",19.12028,-103.76083,"Colima"],["La Herradura",19.19444,-103.72361,"Colima"],["Colonia las Foras",19.21889,-103.7125,"Colima"],["Los Potrillos",19.24944,-103.685,"Colima"],["Los Tres Gallos",19.26278,-103.67972,"Colima"],["El Limoncito",19.21028,-103.58167,"Colima"],["El Pitayo",19.11472,-103.62333,"Colima"],["Martha Torres Mejía",19.22722,-103.67639,"Colima"],["Hacienda el Pedregal",19.39889,-103.80194,"Comala"],["Luis Montes",19.33389,-103.75278,"Comala"],["Alberto Bolio",19.37306,-103.72306,"Comala"],["Santa Catalina",19.21472,-103.80333,"Coquimatlán"],["Los Guayabillos",19.13722,-104.00556,"Coquimatlán"],["Felipe María",19.20333,-103.80167,"Coquimatlán"],["Quizalapa (Jesús Montes de Oca)",19.23194,-103.83222,"Coquimatlán"],["Miguel González",19.18417,-103.85111,"Coquimatlán"],["El Charro Uno",19.2075,-103.82139,"Coquimatlán"],["San Isidro [Bloquera]",19.20389,-103.80278,"Coquimatlán"],["Copalito",19.30528,-103.64306,"Cuauhtémoc"],["Los Aguacates",19.31667,-103.60306,"Cuauhtémoc"],["Roberto Martínez [Vivero]",19.27611,-103.65917,"Cuauhtémoc"],["Los Chivos",18.89639,-103.60833,"Ixtlahuacán"],["Rancho Costa Rica",19.01944,-104.18806,"Manzanillo"],["San Gabriel",19.15833,-104.3425,"Manzanillo"],["Los Ciruelos",19.04944,-104.2725,"Manzanillo"],["Potrerillos",19.34778,-104.095,"Minatitlán"],["Pandol",18.86917,-103.95083,"Tecomán"],["El Chorizo",18.85056,-103.83889,"Tecomán"],["Silvestre (El Fénix)",18.93806,-103.85194,"Tecomán"],["Villa Hermosa",18.86,-103.8775,"Tecomán"],["Los Amigos",18.90722,-103.80944,"Tecomán"],["El Pilar",18.78833,-103.78472,"Tecomán"],["El Rodeo",18.88778,-103.92167,"Tecomán"],["San Miguel",19.07278,-103.88,"Tecomán"],["El Pacífico",18.81833,-103.86861,"Tecomán"],["El Tesoro",18.87722,-103.78222,"Tecomán"],["La Perla",18.87028,-103.81167,"Tecomán"],["El Casco (Pozo Nueve)",18.92972,-103.89694,"Tecomán"],["Martín Pinto",18.88472,-103.80472,"Tecomán"],["La Planta [Talleres]",19.07667,-103.78444,"Tecomán"],["Rancho Rodríguez (El Naranjo)",18.84972,-103.86361,"Tecomán"],["Salvador Palafox",18.77194,-103.78,"Tecomán"],["San Lorenzo",18.86806,-103.84139,"Tecomán"],["Villa Fantasía",18.84444,-103.89056,"Tecomán"],["Beto Verduzco",18.87972,-103.84667,"Tecomán"],["Rancho Wendy",18.80556,-103.73,"Tecomán"],["Elisa Figueroa",18.99917,-103.88472,"Tecomán"],["Campo Real",18.90111,-103.895,"Tecomán"],["Jardín Funeral Vida Eterna",18.93444,-103.8975,"Tecomán"],["Agua Fría",19.30222,-103.86583,"Villa de Álvarez"],["El Centenario Dos",19.27,-103.76222,"Villa de Álvarez"],["Ex-Hacienda el Limón",19.25111,-103.77861,"Villa de Álvarez"],["Rodolfo Salazar Carrillo",19.27,-103.79194,"Villa de Álvarez"],["El Caballero",18.92444,-103.98389,"Armería"],["El Pozo",18.91444,-103.99611,"Armería"],["Jorge Enrique Virgen",18.90806,-104.01389,"Armería"],["La Candelaria",18.90889,-104.01333,"Armería"],["Las Carmelitas",19.16472,-103.53889,"Colima"],["La Barrosa",19.095,-103.54083,"Colima"],["Rancho de Bernardo",19.14833,-103.76611,"Colima"],["El Aguaje",19.24944,-103.66889,"Colima"],["Manuel González",19.195,-103.70444,"Colima"],["Rancho Calderón",19.14222,-103.78889,"Colima"],["Salvador Hernández",19.22833,-103.68417,"Colima"],["Eduardo Otero Cervantes",19.28389,-103.70917,"Colima"],["La Parota (Rafael Contreras)",19.20778,-103.58806,"Colima"],["El Charango",19.33194,-103.7475,"Comala"],["Potrero de San Miguel",19.40528,-103.70389,"Comala"],["Efrén Rolón",19.40694,-103.72028,"Comala"],["Genaro Ramírez",19.41611,-103.7,"Comala"],["El Venado",19.35972,-103.72417,"Comala"],["Las Moras",19.47417,-103.70444,"Comala"],["Beto Llerenas",19.38556,-103.77694,"Comala"],["Everardo Arzac Gómez",19.42444,-103.69722,"Comala"],["El Bajío",19.30028,-103.75278,"Comala"],["El Capiro",19.21417,-103.82167,"Coquimatlán"],["El Palapo",19.19972,-103.915,"Coquimatlán"],["Santa Teresita",19.34194,-103.55278,"Cuauhtémoc"],["Efrén Vizcaíno",19.39667,-103.61389,"Cuauhtémoc"],["Gabriel de la Mora",19.26972,-103.66,"Cuauhtémoc"],["Calle Naranjo Número Doce",19.3975,-103.58139,"Cuauhtémoc"],["La Zacatera",19.25917,-103.64583,"Cuauhtémoc"],["Karín Urzúa",19.41,-103.64167,"Cuauhtémoc"],["Rancho Nuevo",19.00111,-103.72944,"Ixtlahuacán"],["La Cascalotera (Los Rincones)",18.97917,-103.72889,"Ixtlahuacán"],["Guadalupe Quinto Mariano",19.00167,-103.72694,"Ixtlahuacán"],["El Novillero",18.87444,-103.68056,"Ixtlahuacán"],["Las Parotas",18.90028,-103.60806,"Ixtlahuacán"],["Ojo de Agua",19.15917,-104.47278,"Manzanillo"],["La Papayera",19.17222,-104.50444,"Manzanillo"],["El Gavilancillo (Mario Magallón)",19.03361,-104.22361,"Manzanillo"],["Tierra sin Nombre",19.03139,-104.20972,"Manzanillo"],["Las Cuatas",19.04056,-104.2325,"Manzanillo"],["La Aldea",19.01389,-104.13111,"Manzanillo"],["Colomitos",19.22861,-104.38444,"Manzanillo"],["El Alazán",19.17417,-104.34361,"Manzanillo"],["Rancho de Miguel Mendoza",19.02,-104.23056,"Manzanillo"],["Los Tres Bellis",19.01222,-104.10389,"Manzanillo"],["Puente Enramada Ventanas",19.03167,-104.33222,"Manzanillo"],["El California",19.14306,-104.34194,"Manzanillo"],["Casa Culin",19.12417,-104.41944,"Manzanillo"],["Las Torres",19.25528,-104.17611,"Manzanillo"],["El Naranjo",19.10972,-104.18333,"Manzanillo"],["Agua Zarca",19.18639,-104.45056,"Manzanillo"],["Manuel Carrasco Gómez",19.14583,-104.45028,"Manzanillo"],["Las Colimillas",19.25667,-104.16972,"Manzanillo"],["Rancho Escondido (María Sandoval de la Cruz)",19.36,-104.09806,"Minatitlán"],["San Lorenzo [Villa Unión Unidad Agrícola]",18.80972,-103.82806,"Tecomán"],["Villa Chica",18.83833,-103.82139,"Tecomán"],["Las Brisas",18.86611,-103.86861,"Tecomán"],["El Verano",18.83778,-103.83722,"Tecomán"],["Humberto Moreno",18.88333,-103.86944,"Tecomán"],["El Guayabal",18.78389,-103.82444,"Tecomán"],["Alberto Gudiño",18.92889,-103.91139,"Tecomán"],["Ninguno [Pozo Cinco SARH]",18.93583,-103.91806,"Tecomán"],["Valle Viejo",18.76139,-103.73056,"Tecomán"],["Loma Bonita",18.91194,-103.89083,"Tecomán"],["La Mina",18.89972,-103.7875,"Tecomán"],["Los Retoños",18.92472,-103.90667,"Tecomán"],["La Ceiba [Vivero]",18.99194,-103.88889,"Tecomán"],["La Curva",18.77556,-103.81361,"Tecomán"],["Enrique Mendoza",18.89167,-103.81472,"Tecomán"],["Los Peña",18.9675,-103.89694,"Tecomán"],["Ejido Vicente Guerrero",18.96389,-103.83056,"Tecomán"],["El Reparito",18.80389,-103.72222,"Tecomán"],["El Cuatro",18.82056,-103.78694,"Tecomán"],["Rancho Viejo",18.87306,-103.8425,"Tecomán"],["El Retorno",18.84889,-103.84528,"Tecomán"],["Roxana",18.79222,-103.80778,"Tecomán"],["El Mangal",18.84917,-103.85111,"Tecomán"],["Isidro Galván",18.92972,-103.92667,"Tecomán"],["Daniel Arrenquín",18.91111,-103.84806,"Tecomán"],["Fábrica de Rejas",18.94139,-103.89444,"Tecomán"],["José Barreto",18.91194,-103.89528,"Tecomán"],["San Antonio",18.94833,-103.88583,"Tecomán"],["San Isidro",18.82056,-103.83583,"Tecomán"],["Santa Gertrudis",18.86889,-103.95167,"Tecomán"],["Los Olivos",18.80861,-103.8425,"Tecomán"],["San Francisco",18.84944,-103.93167,"Tecomán"],["El Diamante",18.78528,-103.82833,"Tecomán"],["Campestre el Arriero",19.30333,-103.71639,"Villa de Álvarez"],["La Higuera",19.29167,-103.88278,"Villa de Álvarez"],["Los Arteaga",19.29694,-103.70556,"Villa de Álvarez"],["Los Oseguera",19.27806,-103.82194,"Villa de Álvarez"],["Rancho Rafael",19.40667,-103.66194,"Villa de Álvarez"],["Rancho Berrondo",18.93083,-103.99778,"Armería"],["Los Camichines",18.98806,-103.95528,"Armería"],["Rancho Caraballo",18.91889,-103.99194,"Armería"],["Gerardo Chávez",18.93389,-104.01194,"Armería"],["La Providencia",18.91278,-103.96556,"Armería"],["Juan López",18.93528,-103.94556,"Armería"],["J. Trinidad Alcaraz (El Capacha)",18.96889,-103.945,"Armería"],["Rancho de Cheque",18.95611,-103.97056,"Armería"],["Granja Amalia",19.20306,-103.74361,"Colima"],["El Camichín",19.22389,-103.74222,"Colima"],["Follajes Tropicales",19.20056,-103.7475,"Colima"],["Calhidra de Occidente",19.10417,-103.77167,"Colima"],["Calhidra la Gloria",19.08444,-103.77444,"Colima"],["Ninguno [CECAF AC]",19.12944,-103.76722,"Colima"],["El Huérfano",19.18694,-103.52722,"Colima"],["Amador Macías",19.22528,-103.67583,"Colima"],["Germán Torres",19.22694,-103.74611,"Colima"],["San Pablo",19.12833,-103.54222,"Colima"],["Tampumachay",19.11,-103.73056,"Colima"],["Alberto Vergara",19.19583,-103.74667,"Colima"],["Los Novillos (Antonio Pérez)",19.21,-103.52139,"Colima"],["El Paraíso",19.2675,-103.67361,"Colima"],["Las Lomas (Ma. de Lourdes Chávez Madrigal)",19.20056,-103.60778,"Colima"],["Florencia Gutiérrez Cortés",19.26778,-103.67667,"Colima"],["La Palmera [Dulcería]",19.2625,-103.68111,"Colima"],["Plan de Parotas",19.14278,-103.63833,"Colima"],["Granadillo",19.36444,-103.7225,"Comala"],["La India (Los Macías)",19.37194,-103.72083,"Comala"],["La Teresita [Granja]",19.33722,-103.74722,"Comala"],["Rancho del Medio (Petronilo Castro)",19.3975,-103.71139,"Comala"],["El Naranjito",19.37056,-103.70556,"Comala"],["Francisco Valencia",19.38806,-103.70972,"Comala"],["Nicasio Ponce",19.41361,-103.70056,"Comala"],["Majahual [Granja]",19.40167,-103.70167,"Comala"],["Fraccionamiento Barranca del Coyote",19.37611,-103.72056,"Comala"],["El Pitayo (Casa de Piedra)",19.21667,-103.81667,"Coquimatlán"],["Agrofertilizantes de Colima",19.19833,-103.815,"Coquimatlán"],["Camichines (Esperanza Méndez)",19.20667,-103.81778,"Coquimatlán"],["El Jacalito",19.1975,-103.90611,"Coquimatlán"],["Las Bugambilias",19.24944,-103.78583,"Coquimatlán"],["Base Reyna",19.30972,-103.60667,"Cuauhtémoc"],["J. Guadalupe Madrigal",19.23639,-103.6025,"Cuauhtémoc"],["Los Avillos",19.26556,-103.50889,"Cuauhtémoc"],["Carlos Flores",19.28167,-103.64,"Cuauhtémoc"],["Luis Leonel Amezcua",19.32778,-103.59333,"Cuauhtémoc"],["La Escaramuza",19.33583,-103.58944,"Cuauhtémoc"],["Rancho de Olivera (La Peña)",19.00917,-103.71028,"Ixtlahuacán"],["Octavio Parra Arias",19.00056,-103.73111,"Ixtlahuacán"],["La Pedregosa (Rucha)",18.91083,-103.66556,"Ixtlahuacán"],["Las Parotas",19.2325,-104.54472,"Manzanillo"],["Rancho del Coco (Víctor Cernas)",19.02361,-104.29972,"Manzanillo"],["Ninguno [Trituradora del Municipio]",19.07583,-104.20361,"Manzanillo"],["Ninguno [Centro de Espectáculos Santiago]",19.14,-104.34694,"Manzanillo"],["Marcos Mendía Jiménez (Los Loros)",19.15139,-104.34361,"Manzanillo"],["Pedro Martínez",19.10111,-104.18917,"Manzanillo"],["Rafael Vera",19.04,-104.21417,"Manzanillo"],["Los Robles",19.17083,-104.50417,"Manzanillo"],["La Joya de Afuera",19.40306,-104.03611,"Minatitlán"],["El Molino",19.33222,-104.06833,"Minatitlán"],["La Escondida",18.96889,-103.84611,"Tecomán"],["El Gringo",18.93917,-103.85972,"Tecomán"],["La Mascota",18.84361,-103.92028,"Tecomán"],["El Refugio (Casa Blanca)",18.83139,-103.84361,"Tecomán"],["El Cairo",18.83528,-103.82861,"Tecomán"],["La Consentida [Granja]",18.85944,-103.72222,"Tecomán"],["Palo Cahuite (Francisco Arceo)",18.81667,-103.78472,"Tecomán"],["La Era (Lucio León)",18.90806,-103.89444,"Tecomán"],["El Marino (Ratonera)",18.88944,-103.91778,"Tecomán"],["El Triángulo (Juan Madrigal)",18.88972,-103.855,"Tecomán"],["El Ranchito",18.90806,-103.85278,"Tecomán"],["El Cazador (San Lorenzo)",18.86222,-103.83722,"Tecomán"],["La Ceiba",18.89111,-103.86556,"Tecomán"],["El Corralito",18.75972,-103.71667,"Tecomán"],["Custodio Aguilar (El Pedregal)",18.78917,-103.73444,"Tecomán"],["Microondas",18.82639,-103.8125,"Tecomán"],["La Providencia",18.85528,-103.89222,"Tecomán"],["Alejandro Alatorre",18.90889,-103.85556,"Tecomán"],["Rancho Beltrán",18.82222,-103.79694,"Tecomán"],["El Padre",19.02389,-103.79722,"Tecomán"],["Tranquilino Contreras",18.77,-103.73111,"Tecomán"],["Ninguno [Zona de Tolerancia]",18.9075,-103.84667,"Tecomán"],["Beto Gudiño",18.78139,-103.765,"Tecomán"],["El Columpio (Sergio Navarro)",18.95139,-103.9425,"Tecomán"],["Don Raúl",18.88639,-103.84,"Tecomán"],["Los Mendoza",18.93944,-103.91639,"Tecomán"],["Apasco [Mina de Yeso]",19.07056,-103.77528,"Tecomán"],["La Platanera",18.90444,-103.805,"Tecomán"],["La Ratonera (Humberto Verduzco)",18.87806,-103.92083,"Tecomán"],["El Volantín",19.30389,-103.71306,"Villa de Álvarez"],["El Capire",19.27556,-103.815,"Villa de Álvarez"],["Los Laureles",19.27111,-103.78139,"Villa de Álvarez"],["Jauja",19.36083,-103.6775,"Villa de Álvarez"],["Puente de Ladrillo",19.31806,-103.74333,"Villa de Álvarez"],["Ramón Ahumada",19.32556,-103.68389,"Villa de Álvarez"],["San Ignacio",19.36889,-103.67889,"Villa de Álvarez"],["El Tejocote",19.44149,-103.60126,"Cuauhtémoc"],["Rancho Viejo",19.37226,-103.6515,"Cuauhtémoc"],["El Zedillo",19.39042,-103.63679,"Cuauhtémoc"],["El Tarasco",19.38566,-103.62244,"Cuauhtémoc"],["La Pareja",19.41366,-103.62753,"Cuauhtémoc"],["La Cebada",19.41965,-103.62587,"Cuauhtémoc"],["La Lobera",19.41951,-103.62523,"Cuauhtémoc"],["El Gallinero",19.40437,-103.61557,"Cuauhtémoc"],["El Astillero",19.37364,-103.62098,"Cuauhtémoc"],["La Capilla",19.40611,-103.59076,"Cuauhtémoc"],["San Miguel",19.36158,-103.56457,"Cuauhtémoc"],["Las Teresitas",19.39921,-103.55437,"Cuauhtémoc"],["El Cortijo",19.3317,-103.66694,"Cuauhtémoc"],["Las Higueras",19.32086,-103.62219,"Cuauhtémoc"],["San Agustín",19.31598,-103.63016,"Cuauhtémoc"],["Las Piedras",19.32862,-103.57038,"Cuauhtémoc"],["Rancho Alegre",19.34785,-103.58088,"Cuauhtémoc"],["Los Eneficios",19.31057,-103.59087,"Cuauhtémoc"],["El Monasterio",19.31028,-103.6037,"Cuauhtémoc"],["San Juan",19.29698,-103.58679,"Cuauhtémoc"],["El Pastor",19.28787,-103.60058,"Cuauhtémoc"],["Las Yeguas",19.28352,-103.65887,"Cuauhtémoc"],["Las Berenices",19.26256,-103.64665,"Cuauhtémoc"],["Cuatro Vientos",19.28592,-103.59775,"Cuauhtémoc"],["El Barrigón",19.2652,-103.60235,"Cuauhtémoc"],["La Huizilicatera",19.25818,-103.56199,"Cuauhtémoc"],["La Eriza",19.31878,-103.53885,"Cuauhtémoc"],["Santa Rosa",19.32615,-103.52113,"Cuauhtémoc"],["Rancho Monroy",19.32728,-103.50528,"Cuauhtémoc"],["El Porvenir",19.27399,-103.64858,"Cuauhtémoc"],["Estación Fernández",19.29315,-103.51386,"Cuauhtémoc"],["Texcalama",19.40821,-104.06131,"Minatitlán"],["La Palmita",19.31226,-104.14225,"Colima"],["El Coyul",19.19295,-104.56501,"Colima"],["Puente Santiago",19.11291,-104.35164,"Manzanillo"],["Olas Altas",19.11816,-104.35881,"Manzanillo"],["Villa Florencia",19.1069,-104.32128,"Manzanillo"],["La Parota",19.10554,-104.185,"Manzanillo"],["El Agostaderillo",19.10066,-104.13412,"Manzanillo"],["Los Cafetales",19.09738,-104.10854,"Manzanillo"],["La Parota",19.24228,-104.02085,"Coquimatlán"],["La Curva del Venado",19.21438,-104.21049,"Manzanillo"],["El Carrizo",19.2133,-104.20699,"Manzanillo"],["Crucero el Vidrio",19.1844,-104.25246,"Manzanillo"],["Las Humedades",19.14399,-104.30876,"Manzanillo"],["La Palma Real",19.0917,-104.31368,"Manzanillo"],["Colonia del Pacífico",19.08076,-104.30561,"Manzanillo"],["Colonia las Brisas",19.0756,-104.3034,"Manzanillo"],["San Fernando",19.08394,-104.28708,"Manzanillo"],["Santa Martha",19.09071,-104.27521,"Manzanillo"],["Colonia la Cima del Progreso",19.05508,-104.2433,"Manzanillo"],["Perla Negra",19.01997,-104.31149,"Manzanillo"],["El Guamúchil",19.01636,-104.28853,"Manzanillo"],["Los Laureles",19.02542,-104.21652,"Manzanillo"],["Los Nopales",19.03057,-104.20723,"Manzanillo"],["Los Tres Laureles",19.0184,-104.17622,"Manzanillo"],["Rancho Viejo",19.02803,-104.16069,"Manzanillo"],["El Porvenir",19.01468,-104.14775,"Manzanillo"],["Seis Hermanos",19.01542,-104.14943,"Manzanillo"],["El Salto",19.06599,-104.11553,"Manzanillo"],["Puerta de Fierro",19.01841,-104.0997,"Manzanillo"],["Rancho Yatai",19.01412,-104.08897,"Manzanillo"],["El Oasis",19.03678,-104.0873,"Manzanillo"],["Colomito",19.10325,-104.09945,"Manzanillo"],["La Taberna",19.08983,-104.11343,"Manzanillo"],["La Cruz del Roble",19.15415,-104.12333,"Manzanillo"],["San Miguel",19.18715,-104.08578,"Manzanillo"],["El Aguacate",19.20809,-104.18603,"Manzanillo"],["Piedras Gordas",19.15223,-104.03987,"Coquimatlán"],["La Curva del Avillo",19.15587,-104.00162,"Coquimatlán"],["El Tamarindo",19.06011,-104.00641,"Armería"],["La Esperanza",19.02276,-104.24528,"Manzanillo"],["Rancho Jesmar",19.01029,-104.27396,"Manzanillo"],["La Toma",19.21463,-104.19699,"Manzanillo"],["San Antonio",19.21081,-103.89739,"Coquimatlán"],["Cruz de Piedra",19.22541,-103.88141,"Coquimatlán"],["San Diego",19.14524,-103.96863,"Coquimatlán"],["El Paraíso",19.15452,-103.88655,"Coquimatlán"],["Llano Grande",19.04477,-103.90149,"Tecomán"],["La Presa",19.12941,-103.76756,"Colima"],["El Indio",19.17925,-103.83724,"Coquimatlán"],["Los Gallos",19.16011,-103.79758,"Coquimatlán"],["Puente de Tablas",19.19492,-103.72358,"Colima"],["El Charro",19.20618,-103.72063,"Colima"],["El Sauz",19.2112,-103.72842,"Colima"],["El Higueral",19.21025,-103.73337,"Colima"],["Rancho Blanco",19.21307,-103.74028,"Colima"],["Puerta de Llerenas",19.20724,-103.75622,"Colima"],["El Milagro",19.23356,-103.83654,"Coquimatlán"],["El Tepemezquite",19.22892,-103.82276,"Coquimatlán"],["El Negrete",19.21772,-103.82066,"Coquimatlán"],["Las Mariposas",19.22811,-103.81758,"Coquimatlán"],["La Piedrera",19.2375,-103.78566,"Coquimatlán"],["San José",19.24962,-103.77266,"Villa de Álvarez"],["La Aurora",19.24237,-103.75479,"Villa de Álvarez"],["San Juan",19.22092,-103.76592,"Colima"],["San Felipe",19.23125,-103.74277,"Colima"],["La Francisca",19.20951,-103.72056,"Colima"],["Los Volcanes",19.20354,-103.71472,"Colima"],["La Palmita",19.18827,-103.70509,"Colima"],["Casa Blanca",19.17759,-103.70213,"Colima"],["La Peñita",19.00913,-103.71019,"Ixtlahuacán"],["La Cruz",19.08915,-103.88238,"Tecomán"],["Agua Mucha",19.20465,-103.9157,"Coquimatlán"],["San Francisco",19.16831,-103.54987,"Colima"],["La Puerta",19.07774,-103.62808,"Colima"],["El Naranjal",19.00598,-103.64481,"Ixtlahuacán"],["Las Anonas",19.00828,-103.63748,"Ixtlahuacán"],["La Presa",19.03107,-103.55429,"Colima"],["Buenos Aires",19.17028,-103.52437,"Colima"],["Hermosillo",18.84686,-103.91966,"Tecomán"],["Miramar",18.81625,-103.8694,"Tecomán"],["La Tarasca",18.82365,-103.83963,"Tecomán"],["San José de la Rosa",18.82451,-103.84921,"Tecomán"],["La Ordeña",18.83612,-103.87979,"Tecomán"],["El Mariachi",18.84912,-103.88409,"Tecomán"],["El Veintitrés de Infantería",18.86314,-103.89807,"Tecomán"],["Santa Rita",18.86455,-103.89792,"Tecomán"],["Santa Amalia",18.86527,-103.90794,"Tecomán"],["San Francisco",18.86673,-103.89223,"Tecomán"],["Santa María",18.87653,-103.91107,"Tecomán"],["El Triango",18.89311,-103.92099,"Tecomán"],["El Mirador",18.96587,-103.87264,"Tecomán"],["El Chahui",18.95652,-103.87316,"Tecomán"],["Valleza",18.92666,-103.83799,"Tecomán"],["Los Compadres",18.91578,-103.83718,"Tecomán"],["El Geme",18.91785,-103.84885,"Tecomán"],["El Chamizal",18.91634,-103.86051,"Tecomán"],["La Parranda",18.9143,-103.85708,"Tecomán"],["San Jorge",18.85863,-103.82904,"Tecomán"],["El Balcón",18.78279,-103.77131,"Tecomán"],["El Chalipa",18.90912,-103.81824,"Tecomán"],["El Coco",18.81892,-103.88178,"Tecomán"],["La Choque",18.99689,-103.65316,"Ixtlahuacán"],["El Manguito",18.99389,-103.65325,"Ixtlahuacán"],["La Vainilla",18.98837,-103.65256,"Ixtlahuacán"],["Las Guashimas",18.94871,-103.57283,"Colima"],["La Taberna",19.00046,-103.59077,"Colima"],["La Guadalupe",19.30237,-103.77472,"Comala"],["Las Ánimas",19.30851,-103.77004,"Comala"],["El Herradero",19.36602,-103.79377,"Comala"],["Colomitos",19.42622,-103.77829,"Comala"],["Las Cañas",19.3951,-103.68674,"Comala"],["Loma Delgada",19.39113,-103.71817,"Comala"],["La Cabaña",19.38091,-103.6743,"Cuauhtémoc"],["Las Cuevitas",19.38125,-103.66769,"Cuauhtémoc"],["La Ermita",19.27492,-103.69864,"Colima"],["La Tapatía",19.2727,-103.69865,"Colima"],["La Loma del Paso del Madroño",19.42747,-103.93328,"Colima"],["El Espinito",19.34604,-103.93699,"Minatitlán"],["La Botana",19.25327,-103.81311,"Coquimatlán"],["La Reserva Dos",19.2587,-103.77409,"Villa de Álvarez"],["Vista Hermosa",19.2911,-103.78528,"Villa de Álvarez"],["Las Glorias",19.30803,-103.82074,"Villa de Álvarez"],["Palo Alto",19.2862,-103.77094,"Comala"],["La Tescalama",19.2953,-103.76291,"Comala"],["La Parranda",19.30539,-103.76184,"Comala"],["Solidaridad",19.29336,-103.73427,"Villa de Álvarez"],["La Providencia",19.33897,-103.77728,"Comala"],["Almendros",19.28992,-103.73442,"Villa de Álvarez"],["La Travesía",19.35687,-103.72668,"Comala"],["La Presita",19.39924,-103.80307,"Comala"],["La Zacatera",19.4369,-103.74554,"Comala"],["Laguna Verde",19.49444,-103.68381,"Colima"],["El Guayabal",19.46657,-103.69626,"Comala"],["Barranca del Agua",19.44227,-103.71404,"Comala"],["El Jacal de San Antonio",19.4351,-103.69813,"Comala"],["Los Zapotes",19.43512,-103.69931,"Comala"],["Nuevo San Antonio",19.40482,-103.69347,"Comala"],["El Nuevo Naranjal",19.40158,-103.66906,"Villa de Álvarez"],["El Refugio",19.433,-103.70464,"Comala"],["El Viejo",19.4009,-103.70124,"Comala"],["El Coyote",19.38103,-103.73162,"Comala"],["El Jazmín",19.3892,-103.7088,"Comala"],["El Polvorete",19.34137,-103.68766,"Villa de Álvarez"],["El Manzano",19.30791,-103.71138,"Villa de Álvarez"],["Chatanoga",19.26643,-103.6933,"Colima"],["Alto",19.32856,-103.75407,"Comala"],["Los Aguajes",19.3283,-103.76117,"Comala"],["La Trinidad",19.32493,-103.7632,"Comala"],["Solidaridad Aguajitos",19.3295,-103.76561,"Comala"],["Cuahtemoc",19.32006,-103.76537,"Comala"],["Santa Cecilia",19.33249,-103.76315,"Comala"],["Lomas del Pedregal",19.31897,-103.76784,"Comala"],["Residencial La Huerta",19.318,-103.76227,"Comala"],["Residencial La Cañada",19.31784,-103.76195,"Comala"],["Lázaro Cárdenas",19.32283,-103.75111,"Comala"],["Los Llanitos",19.32407,-103.74945,"Comala"],["Campo Verde",19.33404,-103.76169,"Comala"],["Campestre Comala",19.31267,-103.76471,"Comala"],["Licenciado Carlos de la Madrid Virgen",19.29612,-103.73984,"Villa de Álvarez"],["Las Lagunas",19.29783,-103.73519,"Villa de Álvarez"],["Las Colinas",19.29041,-103.72677,"Villa de Álvarez"],["Loma Hermosa",19.28888,-103.73563,"Villa de Álvarez"],["Loma Dorada",19.28975,-103.74056,"Villa de Álvarez"],["Linda Vista",19.28901,-103.74241,"Villa de Álvarez"],["Sierra Bonita",19.28748,-103.74121,"Villa de Álvarez"],["Villa Izcalli Caxitlán",19.2864,-103.73492,"Villa de Álvarez"],["Villas Bugambilias",19.28452,-103.7294,"Villa de Álvarez"],["El Ángel",19.28345,-103.73446,"Villa de Álvarez"],["Cruz de Comala",19.28337,-103.73897,"Villa de Álvarez"],["Lomas de La Villa",19.28275,-103.73775,"Villa de Álvarez"],["Lomas de la Higuera",19.2815,-103.73522,"Villa de Álvarez"],["Las Águilas",19.27997,-103.74144,"Villa de Álvarez"],["Lomas Altas",19.30122,-103.73925,"Villa de Álvarez"],["Colinas del Sol",19.3009,-103.74148,"Villa de Álvarez"],["Lomas de las Flores",19.27979,-103.74011,"Villa de Álvarez"],["Real de Bugambilias",19.27962,-103.73575,"Villa de Álvarez"],["Jardines Bugambilias",19.27827,-103.73123,"Villa de Álvarez"],["Golondrinas",19.27664,-103.73323,"Villa de Álvarez"],["Azaleas",19.27591,-103.7341,"Villa de Álvarez"],["Alfredo V. Bonfil",19.27708,-103.73827,"Villa de Álvarez"],["Primaveras",19.27408,-103.73444,"Villa de Álvarez"],["Villa de Monte Albán",19.27729,-103.74191,"Villa de Álvarez"],["Villas de las Tunas",19.27822,-103.74304,"Villa de Álvarez"],["Leandro Valle",19.27711,-103.74567,"Villa de Álvarez"],["Prados de la Villa",19.27474,-103.7419,"Villa de Álvarez"],["Colinas del Carmen",19.27353,-103.73134,"Villa de Álvarez"],["Senderos del Carmen",19.27287,-103.73317,"Villa de Álvarez"],["Rinconada de La Hacienda",19.27245,-103.73157,"Villa de Álvarez"],["Burocratas del Estado",19.27476,-103.74516,"Villa de Álvarez"],["Campestre",19.27248,-103.74102,"Villa de Álvarez"],["Villas del Llano",19.27,-103.74219,"Villa de Álvarez"],["El Llano",19.26986,-103.73985,"Villa de Álvarez"],["José María Morelos",19.2678,-103.73094,"Villa de Álvarez"],["Villa Carlo",19.26661,-103.7314,"Villa de Álvarez"],["Santa Martha",19.26572,-103.73284,"Villa de Álvarez"],["Alta Villa",19.26449,-103.74145,"Villa de Álvarez"],["San Carlos",19.26734,-103.74274,"Villa de Álvarez"],["Emiliano Zapata",19.26747,-103.74569,"Villa de Álvarez"],["La Haciendita",19.26563,-103.74418,"Villa de Álvarez"],["Villas Providencia",19.26568,-103.75254,"Villa de Álvarez"],["San Miguel",19.26456,-103.74841,"Villa de Álvarez"],["Villas de Oro",19.2633,-103.75105,"Villa de Álvarez"],["Colonia del Valle",19.26205,-103.7471,"Villa de Álvarez"],["La Gloria",19.25999,-103.74197,"Villa de Álvarez"],["Jardines del Sol",19.25808,-103.73726,"Villa de Álvarez"],["Rincón del Bosque",19.25576,-103.73655,"Colima"],["Fátima",19.2518,-103.7351,"Colima"],["Villas Coliman",19.25437,-103.73986,"Villa de Álvarez"],["General Manuel M. Dieguez",19.25063,-103.74151,"Villa de Álvarez"],["Villas del Río",19.25218,-103.74378,"Villa de Álvarez"],["Azteca",19.25363,-103.7459,"Villa de Álvarez"],["Jardines de la Villa",19.25185,-103.74657,"Villa de Álvarez"],["Ramón Serrano",19.25293,-103.74917,"Villa de Álvarez"],["Juan José Ríos",19.2572,-103.74738,"Villa de Álvarez"],["Alfonso Rolón Michel",19.26625,-103.75851,"Villa de Álvarez"],["Villas Flores",19.26418,-103.76026,"Villa de Álvarez"],["Rinconada del Centenario",19.26368,-103.75786,"Villa de Álvarez"],["Jardines del Centenario",19.26125,-103.75972,"Villa de Álvarez"],["Puerta de Hierro",19.25772,-103.76239,"Villa de Álvarez"],["El Centenario",19.26021,-103.75505,"Villa de Álvarez"],["Lomas del Centenario",19.25816,-103.75187,"Villa de Álvarez"],["Puerta del Centenario",19.25666,-103.7594,"Villa de Álvarez"],["Real Centenario",19.25377,-103.75747,"Villa de Álvarez"],["El Centenario",19.25342,-103.75568,"Villa de Álvarez"],["Loma Bonita",19.25269,-103.7536,"Villa de Álvarez"],["Magisterial",19.25326,-103.72788,"Colima"],["Huertas del Sol",19.25419,-103.73107,"Colima"],["Jardines de San Francisco",19.25575,-103.7312,"Colima"],["Niños Héroes",19.25859,-103.72754,"Colima"],["Jardines de La Corregidora",19.25053,-103.72552,"Colima"],["Guadalajarita",19.25227,-103.71931,"Colima"],["Jardines Residenciales",19.25548,-103.72418,"Colima"],["Miguel Hidalgo",19.25545,-103.72099,"Colima"],["Lomas Vista Hermosa",19.25444,-103.71781,"Colima"],["Club Villa Nova",19.259,-103.71987,"Colima"],["Jardines Vista Hermosa",19.25465,-103.70952,"Colima"],["Real Vista Hermosa",19.25652,-103.70341,"Colima"],["El Porvenir",19.25229,-103.6956,"Colima"],["Residencial Puerta Paraíso",19.25727,-103.69481,"Colima"],["Puerta Paraíso",19.25855,-103.69176,"Colima"],["Las Pergolas",19.26074,-103.70483,"Colima"],["Girasoles",19.26067,-103.70837,"Colima"],["Lomas Verdes",19.26057,-103.71131,"Colima"],["Parque Royal",19.26422,-103.70899,"Colima"],["Puerta del Sol",19.26754,-103.70854,"Colima"],["Los Olivos",19.26935,-103.70777,"Colima"],["Villas Paraíso",19.26574,-103.71509,"Colima"],["Villas Colina",19.26675,-103.7182,"Colima"],["San Cayetano",19.26874,-103.71723,"Colima"],["Francisco Hernández Espinosa",19.26046,-103.72406,"Villa de Álvarez"],["San Rafael",19.26153,-103.7199,"Colima"],["Las Palmas",19.26117,-103.7176,"Colima"],["Liberación",19.26364,-103.72715,"Villa de Álvarez"],["Rosario Ibarra de Piedra",19.25989,-103.72629,"Villa de Álvarez"],["Villas del Centro",19.26271,-103.73096,"Villa de Álvarez"],["Jardines del Llano",19.2756,-103.74808,"Villa de Álvarez"],["Villas San Jose",19.24956,-103.75073,"Villa de Álvarez"],["Colinas de Santa Bárbara",19.2641,-103.71657,"Colima"],["Lomas de Circunvalación",19.25038,-103.71381,"Colima"],["Morelos",19.25021,-103.70407,"Colima"],["Antorchista",19.24935,-103.68846,"Colima"],["Lomas de la Herradura",19.28422,-103.74047,"Villa de Álvarez"],["Alfredo V Bonfil",19.27726,-103.73827,"Villa de Álvarez"],["Arboledas del Carmen",19.27738,-103.72748,"Villa de Álvarez"],["Residencial Valle Dorado",19.26124,-103.69062,"Colima"],["Residencial Esmeralda Norte",19.27344,-103.71196,"Colima"],["Bugambilias",19.28774,-103.72812,"Villa de Álvarez"],["Minatitlán",19.3875,-104.0493,"Minatitlán"],["La Ratonera Cuatro",18.87879,-103.92319,"Tecomán"],["Las Palmas",18.90338,-103.87303,"Tecomán"],["La Loma",18.99952,-103.89586,"Tecomán"],["Real del Bosque",18.92683,-103.86636,"Tecomán"],["El Rastrillo",19.24525,-103.7274,"Colima"],["Villas del Rey",18.9,-103.88056,"Tecomán"],["Emiliano Zapata",19.39296,-104.04948,"Minatitlán"],["El Gallo Giro",19.15749,-104.47532,"Manzanillo"],["Francisco Villa II",19.22393,-103.71525,"Colima"],["San Rafael",19.33589,-103.60242,"Cuauhtémoc"],["Jardines de Tecomán",18.91743,-103.86482,"Tecomán"],["Colonia de los Trabajadores",19.23487,-103.71047,"Colima"],["Barrio II",19.09586,-104.30044,"Manzanillo"],["El Tajo",19.10239,-104.33063,"Manzanillo"],["El Moralete",19.23328,-103.7137,"Colima"],["Senderos de Rancho Blanco III",19.24641,-103.76092,"Villa de Álvarez"],["El Algodonal",18.91741,-104.00781,"Armería"],["INFONAVIT",19.39105,-104.04827,"Minatitlán"],["Colonia Ocho",19.05357,-104.30017,"Manzanillo"],["Los Copales",19.3852,-104.0454,"Minatitlán"],["El Quebradero",19.23671,-104.53133,"Manzanillo"],["Puertas del Sol",19.11045,-104.32965,"Manzanillo"],["El Limonero",18.91826,-103.89216,"Tecomán"],["Constitución",18.96597,-103.9532,"Armería"],["Patria Residencial",19.26713,-103.77788,"Villa de Álvarez"],["Barranca de San Juan",19.39459,-103.71346,"Comala"],["Elva Cecilia Vega",18.93932,-103.8921,"Tecomán"],["Los Robles Residencial",19.27245,-103.77972,"Villa de Álvarez"],["Centro",19.38599,-104.04936,"Minatitlán"],["Pedro Álvarez",18.90354,-104.0129,"Armería"],["Las Torres",19.24628,-103.69257,"Colima"],["Agualuna",18.98792,-104.22054,"Manzanillo"],["Patios del FC",19.22837,-103.72524,"Colima"],["Villa Florida",18.91147,-103.86126,"Tecomán"],["La Cañita",19.21058,-104.56003,"Manzanillo"],["San José Sur",19.22989,-103.6989,"Colima"],["Parque las Flores",18.89871,-103.89145,"Tecomán"],["Villas del Centenario",18.89843,-103.87896,"Tecomán"],["Rancho Blanco",18.89407,-104.00048,"Armería"],["Las Higueras I",19.19617,-103.81075,"Coquimatlán"],["El Naranjal",18.89083,-104.00848,"Armería"],["Valle Real",19.33176,-103.6084,"Cuauhtémoc"],["El Camichín",19.16247,-104.33971,"Manzanillo"],["El Campanario",19.28287,-103.65875,"Cuauhtémoc"],["Popular",19.23289,-103.73259,"Colima"],["Nuevo Milenio II",19.22439,-103.70775,"Colima"],["El Cariño",19.32751,-103.59651,"Cuauhtémoc"],["San Jerónimo",19.32259,-103.59722,"Cuauhtémoc"],["Ejido Armería",18.93348,-103.96238,"Armería"],["Centro",18.93726,-103.96442,"Armería"],["Seis de Enero",18.99841,-103.73738,"Ixtlahuacán"],["Potrero Alto",18.91459,-103.98536,"Armería"],["San Miguel",18.90551,-103.86785,"Tecomán"],["Hacienda la Loma",18.91184,-103.88845,"Tecomán"],["La Virgencita Sur",19.23775,-103.69947,"Colima"],["Venustiano Carranza",18.95759,-103.95282,"Armería"],["La Reserva",19.26355,-103.77251,"Villa de Álvarez"],["Jardines de las Lomas",19.24762,-103.70927,"Colima"],["La Joya",19.24438,-103.75625,"Villa de Álvarez"],["El Choco",18.89244,-103.99471,"Armería"],["María Luisa Camperos",19.05812,-104.25774,"Manzanillo"],["El Mezcalito",19.23837,-103.73133,"Colima"],["Benito Juárez",19.23385,-103.74145,"Colima"],["El Paraíso",19.05838,-104.26123,"Manzanillo"],["Los Ángeles",19.23433,-103.6993,"Colima"],["Santa Sofía",19.26937,-103.75199,"Villa de Álvarez"],["La Guadalupe",19.23694,-103.69583,"Colima"],["Gregoria Chávez",18.91812,-103.99186,"Armería"],["Francisco Villa III",19.22691,-103.71701,"Colima"],["Sangre de Cristo",19.24338,-103.72492,"Colima"],["Arboledas",19.12287,-104.33803,"Manzanillo"],["Rancho Verdín",19.24454,-104.51154,"Manzanillo"],["Julio Anguiano",18.94458,-103.93677,"Tecomán"],["La Ilusión",18.95677,-104.13675,"Manzanillo"],["Arturo Noriega Pizano",18.92677,-103.87791,"Tecomán"],["Oroflor",18.92661,-103.88928,"Tecomán"],["INFONAVIT Camino Real",19.24069,-103.70519,"Colima"],["Escondido Rancho de López",19.15862,-104.48256,"Manzanillo"],["Zalatón",19.24418,-103.71557,"Colima"],["Villa Marina",18.99201,-104.23445,"Manzanillo"],["Placetas Estadio",19.24762,-103.73843,"Colima"],["El Cerrito",19.00201,-103.73357,"Ixtlahuacán"],["Refugio",19.24603,-103.7216,"Colima"],["Vuelta a la Salud",18.99927,-103.88406,"Tecomán"],["Palmas Bugambilias",18.90472,-103.87445,"Tecomán"],["Perpetuo Socorro",19.2345,-103.72749,"Colima"],["Luis Donaldo Colosio",18.92705,-103.89268,"Tecomán"],["La Merced",19.23773,-103.72191,"Colima"],["Reyes Heroles",18.92048,-103.88794,"Tecomán"],["Agua Fría",19.24528,-103.73169,"Colima"],["Siete Esquinas",19.24181,-103.7175,"Colima"],["Senderos de Rancho Blanco IV",19.24652,-103.75838,"Villa de Álvarez"],["La Villa del Señor",18.96125,-104.15415,"Manzanillo"],["Álvaro Obregón",18.92745,-103.88674,"Tecomán"],["El Palomar",18.94717,-103.93394,"Tecomán"],["Jardines del Chamizal",18.91942,-103.86716,"Tecomán"],["José Covarrubias",18.91552,-103.98129,"Armería"],["Santa Teresita",19.38812,-104.05312,"Minatitlán"],["Residencial del Valle",18.91932,-103.88188,"Tecomán"],["El Teco",18.76022,-103.72462,"Tecomán"],["Colonia del Mar",19.099,-104.32169,"Manzanillo"],["Lázaro Cárdenas I",18.9255,-103.88678,"Tecomán"],["Los Monos",19.33299,-103.59745,"Cuauhtémoc"],["Abelardo Villalobos",19.17467,-104.3517,"Manzanillo"],["Lázaro Cárdenas",19.059,-104.26489,"Manzanillo"],["La Parota",18.95014,-103.93687,"Tecomán"],["Obregón",19.24094,-103.72231,"Colima"],["Campo Deportivo",19.05868,-104.26002,"Manzanillo"],["Libramiento",19.13652,-104.35918,"Manzanillo"],["El Capiri",19.16949,-104.34292,"Manzanillo"],["Santa Elena",19.24488,-103.68733,"Colima"],["Rancho de Don José More",19.22771,-104.5457,"Manzanillo"],["Griselda Álvarez",19.33338,-103.60218,"Cuauhtémoc"],["Escondido",19.38835,-103.56744,"Cuauhtémoc"],["Los Mangos",19.39024,-104.04795,"Minatitlán"],["La Concordia",19.2385,-103.72641,"Colima"],["Cuauhtémoc",19.23185,-103.69819,"Colima"],["Solidaridad",19.38569,-103.578,"Cuauhtémoc"],["Mirador de la Cumbre I",19.22636,-103.69842,"Colima"],["Los Naranjos",19.32502,-103.61059,"Cuauhtémoc"],["Real Hacienda",19.28001,-103.72262,"Villa de Álvarez"],["Las Lomas",18.94693,-103.96506,"Armería"],["La Lomita",19.38143,-104.05116,"Minatitlán"],["La Antena",18.93703,-103.95052,"Armería"],["El Cerrito",19.1604,-104.33741,"Manzanillo"],["Vicente Guerrero",19.23466,-103.69346,"Colima"],["Real Santa Fe",19.2882,-103.72394,"Villa de Álvarez"],["Camichines I",19.20534,-103.8155,"Coquimatlán"],["San Juan",19.16402,-103.93073,"Coquimatlán"],["Centro",18.99969,-103.73784,"Ixtlahuacán"],["Floresta",18.91372,-103.86472,"Tecomán"],["Valle del Sol",19.24271,-103.77021,"Villa de Álvarez"],["Santa Fe",19.24301,-103.75413,"Villa de Álvarez"],["Nuevo Milenio I",19.22662,-103.70472,"Colima"],["Tabachines Il",19.2391,-103.77051,"Villa de Álvarez"],["El Pelillo",18.94146,-103.96875,"Armería"],["Plan de las Rosas",19.41382,-103.61875,"Cuauhtémoc"],["Barrio VI",19.10564,-104.32432,"Manzanillo"],["Santa Cristina",19.24863,-103.7441,"Villa de Álvarez"],["Gobernadores",18.99526,-103.73388,"Ixtlahuacán"],["Torres Quintero",18.95738,-103.95448,"Armería"],["Verde Valle",19.2749,-103.78241,"Villa de Álvarez"],["Julián Castillo",19.24717,-104.51801,"Manzanillo"],["El Monumento",19.38363,-104.05314,"Minatitlán"],["Centro",19.0536,-103.93305,"Armería"],["La Presa",19.3352,-103.60496,"Cuauhtémoc"],["Las Huertas",19.24331,-103.73286,"Colima"],["Los Limones",19.16431,-104.33749,"Manzanillo"],["La Cumbre",19.14565,-104.45407,"Manzanillo"],["El Astillero",19.19418,-104.54583,"Manzanillo"],["Tuxpita",19.33098,-103.60557,"Cuauhtémoc"],["Doctor Daniel Contreras Lara",19.00685,-103.73497,"Ixtlahuacán"],["La Limonera",18.94191,-103.96543,"Armería"],["Playa Azul las Brisas",19.07369,-104.3039,"Manzanillo"],["Nuevo Salahua",19.11381,-104.33762,"Manzanillo"],["La Cruz",19.23068,-103.67721,"Colima"],["El Cuajiote",19.24487,-103.71905,"Colima"],["Cristo Rey",18.94174,-103.96286,"Armería"],["Camino Real",19.23688,-103.68754,"Colima"],["Centro",19.37552,-103.71251,"Comala"],["Obrera",19.38338,-103.57005,"Cuauhtémoc"],["La Calma",19.05395,-104.26618,"Manzanillo"],["Gustavo Vázquez Montes",19.22152,-103.69897,"Colima"],["Luis Donaldo Colosio",19.24461,-103.69686,"Colima"],["El Naranjo",19.25106,-104.52182,"Manzanillo"],["La Cebada",19.38938,-103.57026,"Cuauhtémoc"],["Rancho la Y",19.19571,-104.56541,"Manzanillo"],["Primavera del Real",18.89746,-103.88324,"Tecomán"],["Miguel Hidalgo",18.93337,-103.88509,"Tecomán"],["Floresta II",18.90091,-103.87881,"Tecomán"],["Buena Vista",19.27151,-103.77696,"Villa de Álvarez"],["El Arenal",18.94501,-103.97254,"Armería"],["Santa Amalia",19.23038,-103.70161,"Colima"],["La Estrella",19.16954,-104.50376,"Manzanillo"],["Los Mangos de Maravillas",19.20714,-104.51078,"Manzanillo"],["Centro",18.91462,-103.87473,"Tecomán"],["El Toreo",19.32294,-103.60518,"Cuauhtémoc"],["La Parota",19.24964,-104.53676,"Manzanillo"],["El Alto",18.89203,-104.00412,"Armería"],["Veinte de Noviembre",19.0569,-104.26727,"Manzanillo"],["El Tierno",19.33031,-103.59755,"Cuauhtémoc"],["Mirador de la Cumbre III",19.2203,-103.69642,"Colima"],["Gardenias",19.19294,-104.55361,"Manzanillo"],["Rancho Alegre",19.21158,-104.55677,"Manzanillo"],["El Tabachín",18.90129,-104.00984,"Armería"],["Carlos de la Madrid",19.3879,-104.04567,"Minatitlán"],["Insurgentes",19.23231,-103.69035,"Colima"],["Camino Real",19.3816,-103.57529,"Cuauhtémoc"],["Cazumba II",19.21034,-103.81192,"Coquimatlán"],["Rancho Blanco Ill",19.2452,-103.762,"Villa de Álvarez"],["Josefa Ortiz de Domínguez",18.93494,-103.88636,"Tecomán"],["Manuel Álvarez",18.92902,-103.88297,"Tecomán"],["Campestre San Jerónimo",19.33306,-103.59962,"Cuauhtémoc"],["La Guayabera",19.2501,-104.22991,"Manzanillo"],["Emiliano Zapata",18.93108,-103.97909,"Armería"],["Josefa Ortiz de Domínguez",19.23905,-103.69423,"Colima"],["El Cóbano",18.99577,-103.88684,"Tecomán"],["Lomas del Valle",18.92418,-103.88975,"Tecomán"],["Real de Caná",19.28611,-103.72487,"Villa de Álvarez"],["Las Flores y Ampliación",18.92301,-103.89033,"Tecomán"],["El Delincuente",19.32684,-103.59938,"Cuauhtémoc"],["Tuxpan",18.89494,-103.87672,"Tecomán"],["López Mateos",19.05627,-104.26491,"Manzanillo"],["Centro",19.20518,-103.80982,"Coquimatlán"],["Revolución",19.24163,-103.6959,"Colima"],["Licenciado Carlos de la Madrid Virgen",18.99954,-103.73326,"Ixtlahuacán"],["Isla Navidad",19.18196,-104.67477,"Manzanillo"],["Enramada Verdemar",18.95737,-104.14623,"Manzanillo"],["Centro",18.96127,-103.95557,"Armería"],["Centro",19.3284,-103.60366,"Cuauhtémoc"],["Independencia",18.93152,-103.96996,"Armería"],["Veintisiete de Octubre",19.39047,-104.04601,"Minatitlán"],["La Higuera",18.99915,-103.8881,"Tecomán"],["Los Pinos",19.24678,-103.69506,"Colima"],["San Isidro",19.25853,-103.73454,"Villa de Álvarez"],["Las Moras",19.19387,-103.8104,"Coquimatlán"],["Tepalcates",19.0007,-104.24448,"Manzanillo"],["Mirador de la Cumbre II",19.22607,-103.69538,"Colima"],["Estatuto Jurídico",18.90799,-103.85831,"Tecomán"],["La Cayetana",19.33324,-103.59467,"Cuauhtémoc"],["Vicente Guerrero",18.9181,-103.88661,"Tecomán"],["El Pedregal",19.23693,-103.69197,"Colima"],["Villas Alameda",19.24625,-103.75219,"Villa de Álvarez"],["Benito Juárez",18.96795,-103.95775,"Armería"],["Marina Nacional",19.06406,-104.25917,"Manzanillo"],["Allende",18.96632,-103.96157,"Armería"],["Barrio III",19.10084,-104.30439,"Manzanillo"],["Oriental Sur",19.23937,-103.70277,"Colima"],["El Tecolote",19.22372,-103.72196,"Colima"],["San Pablo",19.23244,-103.71857,"Colima"],["Prados del Sur",19.23465,-103.75193,"Colima"],["La Ermita",19.39128,-103.5792,"Cuauhtémoc"],["Los Laureles",18.91814,-103.99622,"Armería"],["Senderos de Rancho Blanco Il",19.24605,-103.76115,"Villa de Álvarez"],["Los Viveros",19.23027,-103.72573,"Colima"],["Linda Vista",18.9456,-103.96307,"Armería"],["El Ancla",19.15771,-104.33697,"Manzanillo"],["Rancho Progreso",18.91005,-103.98697,"Armería"],["Virgencita Norte",19.24052,-103.69882,"Colima"],["Ponciano Arriaga",18.90987,-103.86501,"Tecomán"],["Crucero del Aeropuerto",19.19575,-104.54952,"Manzanillo"],["San Carlos",18.89584,-103.88145,"Tecomán"],["Amalia Solórzano",18.93361,-103.88175,"Tecomán"],["Parque Hidalgo",19.23171,-103.7303,"Colima"],["Rosalío González",18.89474,-104.0087,"Armería"],["Camino Real",19.24377,-103.70996,"Colima"],["Niños Héroes",18.92203,-103.89323,"Tecomán"],["La Herradura",19.15848,-104.34088,"Manzanillo"],["Colonia del Periodista",19.23113,-103.72783,"Colima"],["Los Alcatraces",19.15244,-104.45916,"Manzanillo"],["Real del Seis",19.27587,-103.77775,"Villa de Álvarez"],["Palo María",19.22876,-104.54199,"Manzanillo"],["El Balín",19.162,-104.33847,"Manzanillo"],["Verde Caxitlán",18.99405,-103.88539,"Tecomán"],["Las Higueras II",19.19498,-103.81303,"Coquimatlán"],["Hacienda el Refugio",19.16936,-104.49981,"Manzanillo"],["La Cruz",19.39189,-103.57294,"Cuauhtémoc"],["Senderos de Rancho Blanco I",19.24441,-103.75978,"Villa de Álvarez"],["Balneario Willy",19.22835,-104.55006,"Manzanillo"],["El Naranjal",18.898,-104.00406,"Armería"],["Crucero Río Marabasco",19.23264,-104.54782,"Manzanillo"],["Leonardo B. Gutiérrez",19.228,-103.7343,"Colima"],["El Progreso",19.39059,-104.05008,"Minatitlán"],["Indeco",18.90542,-103.88934,"Tecomán"],["Santa Elena",18.91642,-103.89106,"Tecomán"],["La Florida",19.23632,-103.7299,"Colima"],["Elías Zamora Verduzco",19.20845,-103.80475,"Coquimatlán"],["El Durazno",19.00013,-103.88996,"Tecomán"],["Pípila de la Cruz",19.12263,-104.3545,"Manzanillo"],["Ferrocarril",18.93297,-103.97509,"Armería"],["Emiliano Zapata",18.91616,-103.86882,"Tecomán"],["San Pedro",18.93329,-103.89522,"Tecomán"],["Pablo Silva García",18.90886,-103.86185,"Tecomán"],["Colonia del Carmen",19.23596,-103.71581,"Colima"],["El Sacrificio",18.92093,-103.98806,"Armería"],["Los Achotes",19.2091,-104.53902,"Manzanillo"],["La Limonera",19.38352,-103.57367,"Cuauhtémoc"],["Libertad",18.90204,-103.89098,"Tecomán"],["Prados del Sur II",19.2356,-103.75551,"Colima"],["El Polvorín",18.91862,-103.99186,"Armería"],["La Laguna",19.05496,-103.93644,"Armería"],["Los Suárez",19.16418,-104.34511,"Manzanillo"],["Sor Juana Inés de la Cruz",18.9223,-103.8871,"Tecomán"],["Rancho Blanco Il",19.24367,-103.7618,"Villa de Álvarez"],["Lázaro Cárdenas",18.93888,-103.95331,"Armería"],["Pozo Hondo",19.38389,-104.05075,"Minatitlán"],["México",19.39266,-103.57831,"Cuauhtémoc"],["La Escondida",19.1322,-104.35147,"Manzanillo"],["La Floresta",19.24721,-103.74618,"Villa de Álvarez"],["Luis Donaldo Colosio",19.16676,-103.92709,"Coquimatlán"],["El Campanario",18.941,-103.97255,"Armería"],["Valle Querido",18.92917,-103.87513,"Tecomán"],["Valle del Sol",18.94597,-103.97106,"Armería"],["Lázaro Cárdenas",19.24145,-103.68874,"Colima"],["La Escobera",19.32975,-103.5946,"Cuauhtémoc"],["Villas del Bosque",19.24212,-103.74174,"Colima"],["Emiliano Zapata",19.32432,-103.59875,"Cuauhtémoc"],["Villas del Sol",19.2611,-103.73638,"Villa de Álvarez"],["Real del Valle",18.92815,-103.87088,"Tecomán"],["Tabachines",19.24369,-103.76699,"Villa de Álvarez"],["La Cheripa",19.23722,-103.72516,"Colima"],["Cazumba I",19.20801,-103.81276,"Coquimatlán"],["Playa Azul Salagua",19.09307,-104.31744,"Manzanillo"],["Barrio IV",19.10528,-104.30806,"Manzanillo"],["Francisco I. Madero",19.24032,-103.6842,"Colima"],["Bugambilias",18.90484,-103.87625,"Tecomán"],["Las Haciendas",19.23333,-103.74329,"Colima"],["Los Barcinos",19.15891,-104.3369,"Manzanillo"],["Pablo Silva García",19.24579,-103.69004,"Colima"],["La Consentida",18.99942,-103.88609,"Tecomán"],["Campestre Suchitlán",19.3668,-103.70894,"Comala"],["El Tívoli",19.22655,-103.73208,"Colima"],["Llano de la Marina",19.25632,-104.21489,"Manzanillo"],["Nuevo Paraíso",19.23415,-103.70201,"Colima"],["INFONAVIT Las Huertas",18.91999,-103.87038,"Tecomán"],["Eva Reyna",18.99281,-103.89237,"Tecomán"],["Peña Cobían",19.11877,-104.33369,"Manzanillo"],["Barrio I",19.09135,-104.29707,"Manzanillo"],["Santa Mariana",19.38346,-103.57801,"Cuauhtémoc"],["Moctezuma",19.2299,-103.69573,"Colima"],["Centro",19.1675,-103.93137,"Coquimatlán"],["Sagrado Corazón de Jesús",18.76511,-103.72824,"Tecomán"],["Palma Real",18.99859,-103.89066,"Tecomán"],["Jardines de la Estancia",19.23921,-103.68913,"Colima"],["Santa Teresa",19.24686,-103.74355,"Villa de Álvarez"],["Rancho Cándida",18.91941,-103.97642,"Armería"],["El Mojotal",19.00445,-103.73565,"Ixtlahuacán"],["Rancho Blanco",19.2415,-103.76374,"Villa de Álvarez"],["Manuel M. Diéguez Segunda Sección",19.24818,-103.74199,"Villa de Álvarez"],["Las Primaveras",18.93396,-103.97317,"Armería"],["Manrique",19.23904,-103.71885,"Colima"],["El Volantín de Moreno",18.97067,-104.1682,"Manzanillo"],["Barrio V",19.10741,-104.31632,"Manzanillo"],["Palma Real",18.92438,-103.89532,"Tecomán"],["La Conchita",19.38623,-103.56613,"Cuauhtémoc"],["Lázaro Cárdenas II",18.92528,-103.88974,"Tecomán"],["Profesor Gregorio Torres Quintero",19.22769,-103.73924,"Colima"],["Griselda Álvarez",18.92792,-103.88923,"Tecomán"],["Villas Diamante",19.26828,-103.74927,"Villa de Álvarez"],["La Palmera",19.04617,-103.93006,"Armería"],["Gregorio Torres Quintero",18.94504,-103.96724,"Armería"],["Las Fuentes",19.23817,-103.74852,"Colima"],["Rinconada San Pablo",19.22433,-103.71892,"Colima"],["Centro",19.38673,-103.5732,"Cuauhtémoc"],["Francisco Villa",18.91143,-103.8857,"Tecomán"],["Las Víboras",19.24663,-103.70522,"Colima"],["Oriental Norte",19.2445,-103.6989,"Colima"],["La Garita",19.23427,-103.72309,"Colima"],["El Llanito",19.2538,-104.20644,"Manzanillo"],["Camino Real",19.27964,-103.66313,"Cuauhtémoc"],["La Playita",19.27308,-103.66253,"Cuauhtémoc"],["El Alacrán",19.15921,-104.47086,"Manzanillo"],["Santa Cecilia",19.3865,-103.5803,"Cuauhtémoc"],["Francisco Vizcaíno",19.33312,-103.60388,"Cuauhtémoc"],["Unión",18.91801,-103.88206,"Tecomán"],["Pablo Silva",19.26345,-103.73955,"Villa de Álvarez"],["Ignacio Zaragoza",19.23035,-103.68359,"Colima"],["Camichines II",19.20612,-103.81687,"Coquimatlán"],["San José Norte",19.24325,-103.69488,"Colima"],["El Libramiento",19.06463,-104.25313,"Manzanillo"],["INFONAVIT Las Palmas",18.90569,-103.88035,"Tecomán"],["Mi Último Refugio",19.16593,-104.6424,"Manzanillo"],["Díaz Ordaz",18.89631,-103.87795,"Tecomán"],["Roberto Santana",18.96511,-104.16374,"Manzanillo"],["Chato González",19.23417,-104.53017,"Manzanillo"],["San Francisco",19.06003,-104.25578,"Manzanillo"],["Martín Amezcua Gómez",18.89603,-104.0043,"Armería"],["Indeco Albarrada",19.23339,-103.73948,"Colima"],["Albarrada Uno",19.23487,-103.74354,"Colima"],["La Playa",19.32581,-104.11911,"Minatitlán"],["Las Juntas",19.05562,-104.22352,"Manzanillo"],["Amalia",19.20326,-103.74403,"Colima"],["Las Parotas",19.13115,-103.73515,"Colima"],["La Parota",19.14315,-103.63713,"Colima"],["Cuyutlán",18.90975,-104.01579,"Armería"],["Villa Unión",18.81035,-103.82837,"Tecomán"],["Los Pocitos",18.81284,-103.83718,"Tecomán"],["Chanilama",18.82432,-103.84199,"Tecomán"],["Chanilama",18.80302,-103.8547,"Tecomán"],["El Refugio",18.83183,-103.84374,"Tecomán"],["Mocambo",18.8314,-103.83801,"Tecomán"],["El Naranjo",18.85812,-103.86133,"Tecomán"],["La Primavera",18.90663,-103.89179,"Tecomán"],["El Rincón",18.78106,-103.78383,"Tecomán"],["Carrizalillo",19.41323,-103.67569,"Villa de Álvarez"],["San Isidro",19.26977,-103.823,"Villa de Álvarez"],["El Camichín",19.28874,-103.77528,"Villa de Álvarez"],["El Dos",19.29306,-103.82734,"Villa de Álvarez"],["Tomatillos",19.39726,-103.71549,"Comala"],["El Volantín",19.26574,-103.70544,"Colima"],["San José",19.24743,-103.73168,"Colima"],["Burócratas",19.23156,-103.68744,"Colima"],["Emiliano Zapata",19.20462,-103.80542,"Coquimatlán"],["La Culebra",19.1703,-104.64337,"Manzanillo"],["Centro",19.27812,-103.66143,"Cuauhtémoc"],["San Rafael",19.23417,-103.69644,"Colima"],["El Rebalse",19.17309,-104.66283,"Manzanillo"],["Casitas Juluapan",19.10596,-104.40885,"Manzanillo"],["Centro",19.26255,-103.7356,"Villa de Álvarez"],["El Columpio",18.94704,-103.9394,"Tecomán"],["El Cerrito",19.23341,-104.52932,"Manzanillo"],["Esmeralda",19.27164,-103.7147,"Colima"],["Los Olivos",19.24464,-103.75735,"Villa de Álvarez"],["Paraíso",19.23245,-103.69462,"Colima"],["Centro",19.24167,-103.72828,"Colima"],["Jardines del Sol",19.22963,-103.69188,"Colima"],["San Miguel",19.21279,-103.80977,"Coquimatlán"],["Los Acida",19.22077,-104.54563,"Manzanillo"],["Alto",19.24796,-103.71923,"Colima"],["Arboledas",19.23376,-103.73562,"Colima"],["Bugambilias",19.25887,-103.71372,"Colima"],["El Tepezcuahuitl",19.22903,-103.66302,"Colima"]]
 const panel=add(host,'aside','','floating')
 const row=add(panel,'div','','line');add(row,'h3','Agregar datos');button(row,'Cerrar',()=>{pin.remove();panel.remove()},'soft')
 const cards=add(panel,'div','','kindcards')
 const kinds=['Problemática','Solución','Sentipensar','Iniciativa ciudadana']
 let kind=kinds[0]
 const prompt=add(panel,'p')
 function select(k){kind=k;[...cards.children].forEach((b,i)=>b.className=kinds[i]===k?'':'soft');prompt.textContent=['¿Qué sucede y qué afecta?','¿Qué propuesta o práctica ha funcionado?','¿Qué sientes y piensas al estar aquí?','¿Qué proyecto se está impulsando aquí?'][kinds.indexOf(k)]}
 kinds.forEach(k=>button(cards,k,()=>select(k),'soft'));select(kind)
 const theme=choose(panel,'Tema',opts([...themes,'Cuidados','Clima','Movilidad','Otro']))
 const detail=input(panel,'Descripción (sin nombres ni domicilios)','','textarea');detail.maxLength=400
 const search=input(panel,'Buscar localidad de Colima');search.placeholder='Ej. Comala'
 const results=add(panel,'div','','matches')
 const f=add(panel,'div','','coords'),lat=input(f,'Latitud','','number'),lon=input(f,'Longitud','','number');lat.step=lon.step='any'
 const status=add(panel,'p','Selecciona un punto en el mapa, busca una localidad o introduce coordenadas.')
 const pin=document.createElementNS(svg.namespaceURI,'circle');pin.setAttribute('r','9');pin.setAttribute('fill','#db2758');pin.setAttribute('stroke','white');pin.setAttribute('stroke-width','3');pin.style.pointerEvents='none'
 let town=''
 function place(y,x,center=false){
 town='';pin.remove()
 if(y===''||x==='')return
 const px=(+x+104.7)*820,py=(19.53-y)*865
 const index=[...g.querySelectorAll('path')].findIndex(path=>path.isPointInFill(new DOMPoint(px,py)))
 if(index<0){status.textContent='El punto queda fuera del área continental mostrada. Ajusta la ubicación.';return}
 town=g.querySelectorAll('path')[index].dataset.town
 lat.value=(+y).toFixed(6);lon.value=(+x).toFixed(6)
 pin.setAttribute('cx',px);pin.setAttribute('cy',py);g.append(pin)
 if(center){zoom=2;offset=[(505-px)*zoom-135,(382-py)*zoom-85];change()}
 status.textContent='Municipio · '+town+' · Revisa el punto rosa antes de enviar.'
 }
 lat.onchange=lon.onchange=()=>place(lat.value,lon.value,true)
 const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
 search.oninput=()=>{results.replaceChildren();const q=normalize(search.value.trim());if(q.length<2)return
 const found=localities.filter(v=>normalize(v[0]).includes(q)).sort((a,b)=>a[0].length-b[0].length).slice(0,7)
 for(const [name,y,x,mun] of found)button(results,name+' · '+mun,()=>{search.value=name;results.replaceChildren();place(y,x,true)},'soft')
 if(!found.length)add(results,'small','Sin coincidencias. Selecciona el punto en el mapa.')
 }
 let picking=false
 const pick=button(panel,'Elegir en el mapa',()=>{picking=true;panel.classList.add('picking');pick.textContent='Cancelar selección'},'soft')
 pick.onclick=()=>{picking=!picking;panel.classList.toggle('picking',picking);pick.textContent=picking?'Cancelar selección':'Elegir en el mapa'}
 let start
 svg.addEventListener('pointerdown',e=>start=[e.clientX,e.clientY])
 svg.addEventListener('click',e=>{
 if(!panel.isConnected||!start||Math.hypot(e.clientX-start[0],e.clientY-start[1])>7)return
 const pt=new DOMPoint(e.clientX,e.clientY).matrixTransform(g.getScreenCTM().inverse())
 place(19.53-pt.y/865,pt.x/820-104.7)
 if(picking)pick.click()
 },true)
 add(panel,'small',' No compartas ubicaciones sensibles. El aporte queda pendiente de revisión y no aparece en el mapa público.')
 button(panel,'Enviar a revisión',async()=>{
 if(!town||!detail.value.trim())return alert('Completa la descripción y confirma la ubicación.')
 await send([{actividad:null,municipio:town,tema:theme.value,categoria:kind,latitud:lat.value,longitud:lon.value,nota:detail.value.trim()}])
 })
 const link=add(panel,'a','Localidades · GeoNames, CC BY 4.0');link.href='https://www.geonames.org/';link.target='_blank';link.rel='noopener'
}

const generalTeam={c0:'Alianzas',c2:'Comunicación',c1:'Comunicación',c4:'',c5:'Finanzas',c3:'',c8:'Comunicación',c6:''}
const isGeneral=()=>Object.hasOwn(generalTeam,user)
let selectedGov='p0',cursor=stamp(0),period='Semana',focus='',logs=[]
function govPage(){
 if(!isGeneral())return
 add(root,'h2','Co-coordinación')
 const s=section('Equipo y áreas')
 for(const [id,area] of Object.entries(generalTeam)){const r=add(s,'div','','line');add(r,'strong',sample[id]);add(r,'span',area||'Área por definir')}
 const pick=choose(root,'Administrar coordinaciones',fixture.projects.map(x=>[x.id,x.nombre]));pick.value=selectedGov;pick.onchange=()=>{selectedGov=pick.value;render()}
 generalAccess(fixture.projects.find(x=>x.id===selectedGov))
}
function agenda(){
 const d=new Date(cursor+'T12:00:00Z'),month=cursor.slice(0,7),first=month+'-01',start=monday(period==='Semana'?cursor:first)
 const addDays=(day,n)=>new Date(Date.parse(day)+n*86400000).toISOString().slice(0,10)
 const mine=tasks.filter(t=>t.usuario===user&&t.estado!=='Declinada')
 const events=acts.filter(a=>mine.some(t=>t.actividad===a.id)||mayUpload(a))
 const top=add(root,'div','','line');add(top,'h2','Mi agenda')
 for(const mode of ['Semana','Mes','Horas e insignias','Disponibilidad','Mis constancias'])button(top,mode,()=>{period=mode;focus='';render()},period===mode?'':'soft')
 if(period==='Disponibilidad')return weekly()
 if(period==='Mis constancias')return certificates()
 const control=add(root,'div','','line')
 function move(n){cursor=period==='Semana'?addDays(cursor,7*n):new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+n,1)).toISOString().slice(0,10);focus='';render()}
 vvRotularIcono(button(control,'Anterior',()=>move(-1)),'Anterior','chevron-left',true)
 add(control,'h3',period==='Semana'?nice(start)+' — '+nice(addDays(start,6)):d.toLocaleDateString('es-MX',{timeZone:'UTC',month:'long',year:'numeric'}))
 button(control,'Hoy',()=>{cursor=stamp(0);focus='';render()},'soft');vvRotularIcono(button(control,'Siguiente',()=>move(1)),'Siguiente','chevron-right',true)
 const rows=logs.filter(x=>x.user===user&&x.fecha.startsWith(month)),amount=sum(rows,'minutos'),days=new Set(rows.map(x=>x.fecha)).size
 const blurb=add(root,'p','Voluntariado de este mes · '+fmt(amount)+' en '+days+' días con registro.','tagline')
 blurb.onclick=()=>{period='Horas e insignias';render()}
 if(period==='Horas e insignias'){
 const s=section('Mis insignias mensuales')
 for(const [icon,txt,ok] of [['🌱','Primera aportación',amount>0],['🐝','Tres días de colaboración',days>=3],['🌋','Cinco horas de voluntariado',amount>=300]])add(s,'p',icon+' '+txt+' · '+(ok?'Conseguida':'Por descubrir'))
 add(s,'p','Registra horas por fecha. No se suman automáticamente los acumulados de las tarjetas, para evitar duplicarlos. Descansar no quita insignias.')
 const date=input(s,'Día de colaboración',month===stamp(0).slice(0,7)?stamp(0):first,'date');date.max=stamp(0)
 const title=input(s,'Actividad o tarea'),minutes=input(s,'Minutos aportados',30,'number');minutes.min=1;minutes.max=1440
 button(s,'Registrar tiempo',()=>{if(!date.reportValidity()||!minutes.reportValidity()||!title.value.trim()||sum(logs.filter(x=>x.user===user&&x.fecha===date.value),'minutos')+Number(minutes.value)>1440)return alert('Revisa la fecha, la actividad y los minutos del día.');logs.push({user,fecha:date.value,minutos:+minutes.value,title:title.value.trim()});cursor=date.value;render()})
 for(const x of rows){const row=add(s,'div','','line');add(row,'span',nice(x.fecha)+' · '+x.title+' · '+fmt(x.minutos));button(row,'Quitar',()=>{logs=logs.filter(v=>v!==x);render()},'soft')}
 return
 }
 const cells=add(root,'div','','calendar10')
 for(const name of ['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'])add(cells,'strong',name)
 const agendaItems=[...mine.map(t=>[t.fin,t.tarea,t.estado]),...events.map(a=>[a.fecha,a.nombre,'Actividad']),...logs.filter(x=>x.user===user).map(x=>[x.fecha,x.title,fmt(x.minutos)])].sort((a,b)=>a[0].localeCompare(b[0]))
 const n=period==='Semana'?7:42
 for(let i=0;i<n;i++){
 const day=addDays(start,i),items=agendaItems.filter(x=>x[0]===day)
 const cell=button(cells,String(+day.slice(8)),()=>{focus=focus===day?'':day;render()},focus===day?'':'soft')
 if(day===stamp(0))cell.style.outline='3px solid coral'
 if(period==='Mes'&&!day.startsWith(month))cell.style.opacity='.55'
 if(items.length){add(cell,'b',String(items.length));add(cell,'small',items[0][1])}
 }
 const list=section(focus?nice(focus):'En tu agenda')
 const visible=agendaItems.filter(([day])=>focus?day===focus:period==='Semana'?day>=start&&day<=addDays(start,6):day.startsWith(month))
 if(!visible.length)add(list,'p','Sin actividades en este periodo.')
 for(const [date,name,state] of visible)add(list,'p',nice(date)+' · '+name+' · '+state)
}

const publicShapes="<path data-town=\"Manzanillo\" d=\"M175,368 176,368 175,368 176,368 176,369 177,369 176,369 176,370 176,369 176,370 175,370 175,371 175,370 175,371 174,371 174,370 173,370 174,370 173,370 174,370 174,369 173,369 173,368 174,368 175,368Z\" fill=\"#adcda0\" stroke=\"#658e71\" stroke-width=\"1.4\"/><path data-town=\"Manzanillo\" d=\"M374,190 374,191 375,191 376,191 377,191 378,192 379,192 380,192 381,192 382,192 382,193 383,193 383,194 384,194 384,195 385,195 386,195 387,195 387,196 388,196 388,197 389,197 390,197 391,197 391,198 390,198 388,199 388,201 389,201 389,200 394,202 398,203 401,204 405,206 408,207 410,205 410,206 412,206 413,207 415,207 418,208 419,209 421,209 427,211 428,211 429,211 432,213 434,214 434,215 432,219 433,219 438,220 438,221 441,221 444,222 446,222 446,223 448,223 449,224 453,225 455,226 457,226 459,227 462,226 463,226 465,226 468,227 472,227 473,227 477,228 475,231 475,232 474,235 477,237 479,238 481,238 482,238 487,240 493,241 498,243 512,241 512,242 514,244 515,244 515,245 517,245 518,246 518,247 522,254 513,264 511,266 501,269 497,270 495,272 489,272 489,274 489,276 491,277 493,279 495,279 496,279 497,280 499,281 499,280 500,281 500,282 501,282 502,284 502,286 500,287 501,287 502,288 504,291 505,292 506,292 508,295 510,296 514,300 515,301 520,306 523,309 527,306 529,308 528,309 534,315 534,317 531,319 526,321 522,325 522,327 524,327 525,329 524,332 521,333 520,335 518,342 517,344 517,346 517,347 523,356 522,357 518,370 522,371 527,378 532,382 536,386 538,387 539,387 539,388 540,388 540,390 541,391 541,392 546,396 548,398 550,400 549,402 549,403 549,405 552,407 550,409 552,413 552,414 552,418 551,419 553,422 555,424 555,425 554,426 553,428 552,429 551,429 550,430 549,430 548,431 547,431 546,434 546,436 546,437 548,437 545,439 544,440 549,448 544,449 540,448 539,448 533,451 532,451 531,450 530,450 530,449 528,447 527,447 526,448 524,447 523,447 519,451 518,453 518,454 517,455 517,456 516,457 515,459 514,460 514,461 513,464 512,464 512,465 511,468 510,469 501,468 500,468 499,467 498,467 498,469 497,470 496,470 495,470 494,470 493,470 492,470 492,471 491,472 490,472 490,473 489,474 489,475 484,486 479,497 478,499 478,500 478,501 477,501 477,502 477,503 477,504 478,504 479,505 478,507 477,507 477,506 476,506 476,507 475,506 473,505 471,504 469,503 468,503 467,503 467,502 466,502 465,502 465,501 464,501 463,501 463,500 462,500 457,498 450,495 442,491 437,489 433,487 429,485 424,483 423,483 422,483 422,482 421,482 420,482 420,481 419,481 418,481 413,479 410,477 404,475 397,473 396,472 395,471 394,471 393,471 392,470 391,470 390,470 389,469 388,469 387,468 385,468 384,467 383,467 382,467 381,466 380,466 379,466 378,465 377,465 376,465 375,464 374,464 373,464 372,463 371,463 370,462 369,462 368,462 367,461 366,461 365,461 364,461 363,462 363,463 363,462 363,461 364,460 363,460 362,460 361,460 360,460 361,460 360,459 360,460 359,460 359,461 359,460 359,459 358,459 358,458 357,458 357,457 356,457 355,457 354,456 353,456 352,455 351,455 349,454 348,454 347,453 346,453 345,452 343,451 342,451 341,451 340,451 339,450 337,449 334,448 332,448 331,447 330,447 329,447 328,446 327,446 326,446 325,445 324,445 323,445 322,445 322,444 321,444 320,444 319,444 318,443 317,443 316,443 315,443 314,443 314,442 313,443 312,442 310,442 309,442 308,442 307,442 307,441 306,441 305,441 304,441 304,442 304,443 303,443 302,443 302,442 301,442 301,441 300,441 299,441 300,441 299,441 299,440 299,439 298,439 299,439 299,438 299,437 299,436 300,436 300,435 299,435 299,434 299,433 298,433 299,433 300,433 299,433 300,432 299,432 300,432 300,433 300,432 301,432 300,431 301,431 301,430 300,430 300,429 301,429 300,429 301,429 301,428 302,428 302,427 303,427 303,426 303,425 303,424 302,424 303,424 303,423 302,423 302,422 302,421 302,420 302,419 302,418 303,418 303,419 303,418 304,418 304,417 304,416 303,416 304,416 304,415 304,414 304,415 304,414 303,414 304,414 304,413 304,414 304,413 304,414 305,414 304,413 305,413 305,414 305,413 306,413 307,413 307,412 308,412 308,411 309,411 309,410 310,410 311,410 311,409 312,409 313,408 313,407 314,407 315,407 315,406 316,406 315,406 315,407 314,407 314,408 314,407 314,408 314,407 315,408 314,408 313,408 313,409 313,410 314,410 314,409 315,409 314,409 315,409 314,409 314,410 313,410 314,410 313,411 314,411 315,411 316,411 316,412 316,411 316,410 317,409 318,408 318,409 317,409 316,410 317,410 316,412 317,412 318,411 317,411 318,411 318,412 318,411 318,412 319,412 319,411 319,412 320,412 320,411 321,411 321,410 322,410 322,409 322,410 323,410 323,409 324,409 324,408 325,408 325,407 324,407 324,406 324,405 325,405 325,404 325,403 326,402 325,401 325,399 325,398 325,397 325,396 324,395 324,394 324,393 323,391 322,390 322,389 322,388 321,388 321,387 320,386 319,385 319,384 318,383 318,382 317,382 317,381 316,381 315,380 314,379 314,378 312,377 311,376 309,375 308,374 307,374 306,373 305,372 304,372 302,371 301,371 301,370 300,370 299,370 298,369 297,369 296,369 295,368 295,369 294,369 293,369 292,369 291,369 291,370 290,370 290,371 289,371 290,371 290,372 291,372 290,372 290,373 291,373 292,372 292,373 291,373 291,374 290,374 289,374 288,375 288,376 288,377 288,378 287,378 288,378 287,379 287,380 287,379 287,380 286,380 286,379 285,379 285,380 284,379 284,380 284,379 283,379 284,379 283,379 284,379 283,379 283,378 283,377 284,377 283,377 283,376 282,376 283,376 283,375 282,375 282,374 283,374 283,373 284,373 285,373 285,372 286,372 286,371 286,370 287,370 287,369 287,368 286,368 286,367 285,368 284,368 284,369 284,368 283,368 283,367 284,367 285,367 285,366 286,366 286,365 286,364 285,364 286,364 286,363 286,362 286,361 285,361 285,360 284,360 284,359 283,359 281,358 279,357 277,357 276,356 274,356 273,356 273,355 272,355 271,355 270,355 269,355 268,355 266,355 265,355 263,355 262,355 261,355 260,356 259,356 258,356 257,356 256,357 254,357 254,358 253,358 252,359 251,359 250,360 250,361 249,362 248,362 248,363 247,364 247,365 247,366 247,367 247,368 248,368 248,369 249,369 249,370 250,370 251,370 252,371 253,371 253,372 253,373 254,374 254,375 254,376 253,376 253,377 252,377 253,377 252,377 252,378 253,378 252,378 252,379 253,379 252,379 251,379 251,380 250,380 250,381 250,382 251,382 250,382 249,382 249,383 250,383 250,384 250,383 250,384 250,385 249,385 249,384 249,383 248,382 248,383 247,383 248,383 248,382 248,381 247,381 247,380 247,379 247,378 246,378 246,377 245,377 245,376 245,375 244,375 244,374 243,374 243,375 243,374 242,374 242,373 242,372 242,371 241,371 241,372 241,371 240,371 240,370 241,370 241,369 240,369 239,369 239,368 238,368 238,369 237,369 237,368 237,367 237,366 236,366 236,367 235,367 234,367 233,367 232,367 231,367 231,368 231,369 230,369 230,370 230,371 229,371 228,371 227,371 227,372 227,373 227,374 226,374 225,374 225,375 224,375 224,376 223,377 223,378 224,378 223,379 223,378 222,378 222,379 221,379 221,378 221,379 221,378 221,377 220,378 220,377 219,377 219,376 219,377 218,377 218,376 218,375 217,374 216,373 215,373 214,373 214,374 214,375 214,376 214,377 214,378 215,378 214,378 215,379 216,379 216,380 216,381 215,381 214,381 215,381 215,382 216,382 215,383 215,384 216,384 215,384 216,384 216,385 215,385 215,386 214,386 215,386 215,385 214,385 213,385 213,386 212,386 213,386 212,386 211,386 212,386 212,385 212,384 211,384 211,383 211,384 211,383 210,383 210,382 210,381 209,381 209,380 209,379 208,379 208,380 207,380 206,380 207,380 207,379 208,379 209,379 208,378 208,377 207,377 206,377 205,377 206,377 206,376 206,375 206,374 207,374 207,373 206,372 206,371 205,371 204,372 203,372 203,371 204,371 205,371 204,370 205,370 204,370 205,370 205,369 204,369 204,368 204,369 204,368 204,369 205,369 205,368 204,368 204,367 205,367 204,367 204,366 204,365 203,364 202,364 201,363 200,363 200,364 200,363 199,363 199,364 199,363 199,362 198,362 198,363 197,363 196,362 195,362 195,363 195,362 195,363 194,363 194,362 193,362 192,362 192,363 191,363 190,363 190,362 189,362 188,362 189,362 189,361 188,361 187,361 187,360 188,360 188,359 187,359 187,358 186,358 185,357 184,357 183,356 182,356 181,355 179,354 178,353 177,353 176,352 174,351 173,351 172,351 171,350 170,350 169,350 168,349 167,349 166,349 165,349 164,348 163,348 161,347 155,346 151,344 150,344 148,343 146,343 143,342 140,341 135,340 129,338 121,336 118,335 112,334 110,333 105,332 100,332 97,331 95,331 93,330 88,330 87,330 85,329 82,329 81,328 79,328 76,327 72,326 67,324 66,324 64,323 62,322 59,321 57,320 55,319 54,319 52,318 50,317 48,317 47,316 45,316 43,315 41,314 40,314 39,314 39,313 38,313 37,313 36,313 36,312 35,312 34,312 32,311 30,311 29,310 28,310 27,310 27,309 26,309 25,309 24,309 24,308 22,308 21,308 20,307 19,307 18,307 17,307 17,306 16,306 15,306 14,306 13,306 12,305 10,305 9,305 8,305 8,306 8,305 8,304 8,303 8,302 9,301 9,299 10,299 10,298 11,298 11,299 12,299 12,300 12,301 13,301 14,301 15,300 16,300 16,299 15,299 16,299 16,298 15,297 14,296 15,296 15,295 14,295 14,294 13,294 14,294 14,293 16,291 16,292 17,292 17,293 17,294 18,294 18,295 19,296 19,297 20,297 20,298 21,298 22,298 23,298 24,298 25,298 26,298 26,299 27,299 28,299 28,300 29,300 30,300 31,300 32,300 32,301 33,300 33,301 34,301 34,300 34,301 34,300 35,300 36,300 37,300 38,300 38,301 39,301 40,302 41,302 42,302 42,303 43,303 44,303 45,304 46,304 47,304 48,305 49,305 51,306 52,306 52,307 53,307 54,307 55,307 56,307 56,308 57,309 57,308 58,308 58,309 59,309 59,308 59,307 60,307 60,306 61,306 60,305 61,304 62,304 63,303 64,303 65,303 65,302 66,302 67,302 67,303 67,304 68,304 69,304 69,305 69,306 69,307 69,308 69,309 69,310 69,311 68,311 68,312 67,312 66,313 67,314 68,314 68,315 68,316 68,317 69,318 69,319 70,319 71,319 72,319 73,319 73,320 72,321 72,322 71,322 71,323 71,324 72,324 73,324 74,325 74,324 75,324 76,325 77,325 78,326 79,327 80,327 81,327 82,327 83,327 84,327 85,327 85,328 86,328 88,329 89,329 90,329 91,328 92,327 93,326 93,325 93,323 93,322 93,320 94,319 94,318 93,318 92,317 91,317 90,317 89,318 88,318 87,317 86,317 85,317 85,316 85,315 85,314 85,313 85,312 85,311 85,310 85,309 84,308 84,307 83,306 82,305 82,304 82,303 83,302 84,302 84,301 84,300 85,300 85,299 86,299 87,298 88,298 89,297 90,297 91,297 92,297 92,298 93,298 93,299 94,300 94,301 94,303 95,304 96,305 97,305 98,305 99,304 100,304 100,303 101,303 101,302 102,301 102,300 103,299 103,298 103,297 103,295 103,294 103,293 103,292 103,291 104,290 106,289 107,288 108,287 108,286 109,285 109,284 109,283 109,282 108,282 108,281 107,281 107,280 107,279 107,278 107,277 107,276 106,275 106,274 106,273 106,272 107,271 107,270 107,269 108,269 108,268 109,268 110,269 111,269 111,270 112,270 113,270 113,269 114,269 115,268 115,267 115,266 115,265 114,264 114,263 115,262 115,261 115,260 116,259 117,259 117,258 117,257 118,257 118,256 119,255 119,254 119,253 120,253 121,252 122,251 123,250 123,249 124,249 124,248 125,248 126,247 127,247 128,246 129,245 130,245 130,244 131,244 132,243 132,242 133,242 134,241 135,240 135,238 136,238 136,236 136,235 137,235 138,234 139,234 140,234 141,233 143,233 144,233 145,233 145,234 146,235 147,236 148,237 149,238 150,240 151,241 151,242 152,243 152,244 153,244 154,244 155,246 156,246 156,247 157,247 158,247 159,246 159,245 160,245 161,244 161,243 161,242 162,241 162,240 163,240 164,239 165,239 165,238 166,238 167,238 168,239 170,240 171,241 171,242 172,242 172,243 173,243 173,244 173,245 173,246 173,247 173,248 173,249 172,250 173,250 173,251 172,252 172,254 172,256 172,257 173,259 173,260 174,260 176,260 177,259 178,258 179,258 180,256 180,255 181,254 182,253 182,252 183,252 184,252 184,253 185,253 185,254 186,255 186,256 186,257 186,258 186,259 186,260 187,260 187,261 188,260 189,260 189,259 190,259 191,259 192,259 193,259 193,258 194,258 194,257 194,256 195,255 194,254 194,253 194,252 193,252 193,251 192,251 192,250 191,249 191,248 191,247 191,246 192,246 192,245 193,245 194,245 194,244 195,245 196,245 196,246 197,246 197,245 198,245 199,244 200,244 200,243 199,242 199,241 198,241 198,240 198,239 197,239 197,238 197,237 197,236 198,235 199,234 200,234 201,234 202,234 203,234 204,234 205,234 206,234 207,234 207,233 208,233 209,233 210,233 211,233 211,232 212,232 213,231 214,231 215,231 215,230 215,229 215,228 216,228 216,227 216,226 217,225 216,224 216,223 216,222 215,222 215,221 214,220 214,219 213,219 214,218 215,217 216,217 217,217 218,217 219,217 220,217 221,217 222,217 223,216 224,216 225,216 226,215 226,214 227,214 227,215 228,215 228,216 229,216 229,217 230,217 230,216 231,216 232,216 233,215 234,215 234,214 235,214 235,213 235,212 236,212 237,211 238,211 239,211 240,211 241,211 242,210 243,210 244,209 245,209 245,208 246,209 247,209 247,210 248,210 248,211 248,212 247,213 247,214 246,214 246,215 245,215 245,216 245,217 244,217 244,218 244,219 245,219 245,220 244,221 244,222 243,222 243,223 244,224 244,225 245,225 244,226 244,227 245,227 245,228 246,228 246,227 247,226 247,225 248,225 249,225 249,224 250,224 251,224 252,224 253,223 253,224 254,224 254,223 255,223 256,224 257,224 257,223 258,223 259,223 260,223 260,222 260,221 261,221 261,220 262,220 262,219 263,219 263,218 264,217 265,216 266,216 266,215 267,215 268,215 269,215 270,216 271,216 271,217 272,217 273,218 274,218 275,219 275,220 276,220 276,221 276,222 276,223 276,224 275,225 276,226 277,226 278,226 278,225 279,225 280,225 280,224 281,224 281,223 282,223 282,222 283,222 283,221 283,220 284,220 284,219 285,218 285,217 286,216 287,215 288,214 289,213 289,212 290,212 290,211 291,211 291,210 291,209 292,209 292,208 293,208 294,208 295,208 296,208 297,208 298,209 299,210 300,210 300,211 301,210 302,210 303,210 304,210 304,211 305,211 306,212 307,212 307,213 308,213 308,214 309,214 309,215 310,216 311,215 311,216 312,216 313,216 314,216 315,216 315,217 316,217 317,216 318,216 318,215 318,214 319,213 319,212 319,211 319,209 319,208 320,208 320,207 321,207 322,206 323,205 324,204 325,204 326,204 327,203 328,203 328,202 328,201 329,201 329,200 329,199 329,198 329,197 330,197 331,196 332,196 333,196 334,196 335,197 336,197 337,198 338,199 339,199 339,200 339,201 339,202 340,202 341,202 342,201 343,200 342,199 342,198 342,197 343,197 344,196 345,196 345,197 346,197 346,198 347,198 348,198 349,198 350,198 351,198 352,198 352,197 353,197 354,196 354,195 355,195 356,194 357,194 357,193 358,193 359,193 359,192 359,191 360,191 360,190 359,189 360,189 361,189 362,189 363,189 364,190 366,190 367,190 368,190 369,189 370,189 371,188 372,189 373,189 373,190 374,190Z\" fill=\"#adcda0\" stroke=\"#658e71\" stroke-width=\"1.4\"/><path data-town=\"Coquimatlán\" d=\"M534,197 536,197 536,198 537,198 538,198 539,198 539,199 539,200 540,200 540,201 539,202 539,203 540,203 541,203 541,205 542,205 543,205 544,204 544,205 545,205 545,206 546,206 547,205 548,205 549,205 550,205 550,206 553,207 556,210 565,209 566,208 570,207 572,208 582,210 584,214 585,214 588,214 600,210 604,209 609,207 610,208 613,210 616,212 618,213 620,214 622,216 624,217 625,218 627,219 628,219 630,222 628,227 630,228 631,229 634,228 641,226 645,227 645,229 645,231 651,234 652,234 659,238 662,238 664,238 665,238 666,238 667,239 668,239 669,239 670,239 670,238 671,238 672,238 673,238 674,238 674,239 675,240 680,240 686,240 688,240 696,241 697,241 701,241 703,242 704,242 704,241 704,242 704,244 703,245 701,249 701,250 700,253 701,254 703,256 703,260 703,262 704,262 704,265 705,265 705,267 708,268 708,266 707,265 707,264 706,264 705,263 704,263 704,262 704,261 703,260 704,257 704,256 704,255 704,254 703,253 702,251 704,250 705,247 705,246 705,244 706,243 706,242 708,240 708,239 708,238 708,237 709,235 709,234 710,234 710,236 711,236 712,236 713,236 713,237 714,237 715,238 716,238 717,238 718,238 718,239 719,238 720,238 721,238 724,239 727,239 728,239 728,240 729,239 729,238 730,237 731,236 730,235 731,235 731,234 732,233 733,233 733,232 734,232 735,231 736,230 737,230 739,232 743,235 743,236 743,237 743,238 744,238 745,238 745,239 746,239 746,240 747,240 747,241 748,241 748,240 752,240 753,240 753,242 752,242 751,243 750,243 749,243 746,244 745,245 750,248 753,249 753,250 753,249 754,249 754,248 755,248 755,247 755,246 755,245 756,246 757,246 757,247 757,248 758,248 758,249 758,250 759,251 759,252 760,252 761,252 761,253 760,253 759,253 759,254 758,254 757,254 755,255 754,255 753,256 751,256 752,256 752,257 753,257 754,258 755,258 755,259 756,259 757,259 757,260 759,260 759,261 758,261 758,263 758,267 759,267 759,268 759,269 759,270 759,271 758,271 758,272 757,272 757,273 756,273 755,273 754,273 754,274 754,275 754,276 753,277 752,277 752,278 752,279 752,280 753,280 754,280 755,280 755,281 755,282 754,282 755,283 754,290 753,294 752,300 752,306 754,312 754,315 754,317 754,320 750,318 749,317 747,316 746,319 744,323 744,324 743,324 743,325 741,330 740,330 740,329 739,329 738,327 734,330 733,331 732,332 731,332 718,340 717,341 724,353 729,357 740,367 745,373 749,378 752,382 752,384 751,388 751,391 750,394 748,394 746,394 747,399 748,402 750,403 752,404 752,406 752,407 751,407 750,407 747,407 705,416 700,418 696,418 695,418 694,418 693,419 691,419 692,397 692,390 692,389 688,383 692,385 695,386 696,382 697,380 697,378 698,369 698,367 698,365 695,366 694,366 693,367 692,366 690,368 682,371 681,370 681,369 679,369 675,363 670,362 669,361 670,361 670,360 671,360 670,359 671,359 670,358 670,357 670,356 669,355 669,354 669,353 669,354 668,355 668,356 668,357 667,357 667,358 666,358 665,358 666,359 666,360 666,361 664,362 663,363 662,363 662,364 662,365 661,366 660,367 659,368 659,369 658,369 658,370 658,371 658,372 658,373 659,374 657,374 651,371 647,368 646,368 643,365 640,363 640,364 639,363 639,362 638,362 637,362 637,361 636,360 635,359 631,358 630,358 629,358 628,358 627,357 626,356 625,356 624,356 623,356 622,356 620,356 618,356 617,356 616,356 615,356 614,357 613,357 613,358 612,358 611,358 610,357 609,357 608,357 607,357 606,357 606,356 605,355 605,354 605,353 604,353 603,353 602,353 601,353 600,352 599,352 598,351 598,350 597,350 597,349 595,349 591,346 590,345 589,345 588,343 586,344 585,343 583,343 583,344 582,344 581,345 580,345 578,344 577,344 576,344 575,344 574,344 573,345 573,344 572,344 572,343 571,343 570,343 569,343 569,342 570,340 569,340 567,340 566,340 565,340 563,340 563,339 560,338 559,336 558,336 555,336 554,336 554,335 553,334 551,334 547,331 546,329 545,329 544,327 543,328 542,328 541,328 540,328 539,327 538,326 537,326 537,327 537,328 536,327 534,327 533,326 534,326 534,325 533,325 532,325 532,326 531,326 532,327 531,327 530,326 529,327 524,327 522,327 522,325 526,321 531,319 534,317 534,315 528,309 529,308 527,306 523,309 520,306 515,301 514,300 510,296 508,295 506,292 505,292 504,291 502,288 501,287 500,287 502,286 502,284 501,282 500,282 500,281 499,280 499,281 497,280 496,279 495,279 493,279 491,277 489,276 489,274 489,272 495,272 497,270 501,269 511,266 513,264 522,254 518,247 518,246 527,243 530,242 531,241 534,243 537,242 538,241 538,239 540,235 541,235 541,234 541,233 542,232 544,231 546,228 547,226 548,225 548,219 545,220 540,222 538,221 533,221 531,221 531,219 530,219 529,216 528,214 528,212 524,215 523,215 522,216 521,216 520,216 520,215 518,211 517,211 520,210 520,209 523,207 525,207 526,207 526,206 527,206 526,206 526,205 526,204 525,204 525,203 524,203 523,202 523,201 523,200 523,199 522,198 522,197 523,197 525,197 525,196 526,196 526,195 527,195 527,194 528,194 528,195 529,195 530,195 530,194 531,194 532,193 534,197Z\" fill=\"#c8ddab\" stroke=\"#658e71\" stroke-width=\"1.4\"/><path data-town=\"Tecomán\" d=\"M670,358 671,359 670,359 671,360 670,360 670,361 669,361 670,362 675,363 679,369 681,369 681,370 682,371 690,368 692,366 693,367 694,366 695,366 698,365 698,367 698,369 697,378 697,380 696,382 695,386 692,385 688,383 692,389 692,390 692,397 691,419 693,419 694,418 695,418 696,418 700,418 705,416 747,407 750,407 751,407 752,407 752,406 752,404 750,403 748,402 747,399 746,394 748,394 750,394 751,391 760,390 760,391 760,392 760,393 759,393 759,394 759,395 758,395 758,396 759,397 763,399 764,400 762,402 761,402 761,403 759,407 759,408 760,409 760,410 760,411 760,412 760,413 761,414 761,415 761,416 761,417 762,417 762,419 762,420 762,421 762,422 761,424 761,426 761,427 761,428 762,429 763,431 763,433 764,435 761,440 762,440 762,442 762,443 762,444 763,457 763,458 754,459 754,460 756,472 756,477 756,478 756,480 751,496 758,501 759,501 763,503 761,505 760,506 759,506 758,507 758,508 757,508 767,510 769,503 778,506 776,509 770,515 768,519 767,520 766,520 762,524 761,526 758,530 758,531 760,532 761,531 761,529 762,529 763,529 763,528 764,527 765,525 768,527 765,531 764,532 764,533 763,535 765,536 781,537 781,536 782,531 783,530 785,530 786,530 787,530 787,531 787,533 787,536 788,538 788,540 789,541 786,543 786,544 787,544 788,543 789,542 791,543 792,540 794,538 795,538 796,539 797,542 797,541 797,540 797,539 796,538 796,537 795,536 795,535 795,534 796,534 801,540 803,544 804,543 805,543 806,543 807,543 807,544 808,544 809,544 810,544 811,544 811,550 813,551 815,551 816,552 818,552 816,554 821,557 823,558 822,559 824,560 825,560 825,559 827,560 827,559 829,560 830,560 831,561 830,562 830,564 829,565 827,570 825,575 831,579 838,581 840,582 843,584 844,584 846,581 854,586 859,589 858,592 860,593 861,596 866,599 881,608 882,609 883,611 884,612 885,613 885,614 885,615 885,617 885,618 885,620 884,621 884,622 884,623 885,624 885,626 885,627 886,628 886,629 886,630 884,633 883,634 882,635 880,637 879,639 878,639 877,640 876,640 875,640 874,641 872,644 872,645 871,646 870,646 869,646 868,646 867,646 865,647 864,647 863,648 862,649 860,651 859,651 858,652 857,651 856,651 855,650 854,649 852,650 851,650 850,650 849,651 848,651 847,652 846,653 845,654 844,654 843,654 842,654 841,655 840,655 838,654 837,655 836,655 836,656 835,657 834,660 833,663 833,664 832,666 832,667 832,668 830,670 829,671 828,671 827,671 826,670 824,670 823,670 822,670 821,670 820,671 819,671 819,672 818,674 817,676 817,678 818,679 818,680 818,681 817,683 817,684 816,686 816,687 815,688 815,689 814,690 814,691 813,692 812,693 811,693 810,694 810,695 809,697 809,698 808,699 808,700 807,702 807,704 806,705 806,707 804,709 802,710 801,710 799,711 798,713 798,715 797,716 797,717 796,718 795,719 794,720 793,720 792,720 790,721 790,722 789,723 789,724 789,725 789,726 790,726 790,728 790,729 790,730 790,731 789,731 789,732 788,732 788,731 787,731 788,731 788,730 787,729 787,728 787,727 786,727 786,726 785,724 781,721 780,718 777,715 774,713 771,710 769,708 768,708 758,697 748,687 744,683 737,678 735,676 728,670 724,667 721,665 718,663 716,661 715,660 713,659 710,657 709,656 706,654 700,649 691,643 675,632 659,622 642,611 629,602 622,598 617,595 614,593 613,592 612,591 611,590 610,589 609,588 608,588 608,587 607,586 607,585 606,585 606,584 605,584 605,583 604,582 603,581 602,580 601,580 601,579 600,578 599,578 598,577 598,576 598,575 599,573 597,572 598,570 601,567 605,568 606,567 608,566 609,564 609,563 611,561 612,561 613,561 613,560 613,559 613,558 613,557 613,556 613,554 614,553 614,552 614,551 614,550 614,548 614,547 614,545 613,542 613,540 613,538 614,536 615,536 615,534 616,533 616,532 616,531 616,530 617,530 618,529 619,529 619,528 619,527 620,526 620,525 619,525 620,525 620,524 620,522 620,519 620,518 620,517 620,516 619,515 619,513 619,512 619,511 619,510 619,509 619,508 618,508 619,507 620,506 621,505 621,504 621,503 621,502 620,500 619,499 619,498 618,497 618,496 619,495 620,495 621,495 622,494 623,494 624,495 625,495 626,495 626,494 628,494 629,494 630,494 631,494 632,494 632,493 633,493 633,492 634,492 635,491 637,490 637,489 637,488 638,488 637,485 638,485 638,484 639,483 638,481 638,480 638,479 638,478 639,478 639,477 639,476 639,475 639,474 640,473 640,472 640,471 641,468 642,468 643,464 644,463 644,462 644,461 644,459 644,456 644,455 644,454 644,453 644,452 644,450 643,450 642,450 643,449 643,448 643,447 643,446 642,446 642,444 641,444 641,443 642,442 642,441 642,440 643,440 643,439 644,436 645,434 645,433 646,432 645,430 645,429 645,427 646,428 647,428 644,426 642,426 642,422 643,418 644,418 644,417 644,416 643,415 644,413 644,412 644,410 644,409 644,407 645,405 645,404 647,401 649,399 649,397 650,396 650,394 650,393 651,392 652,391 652,389 653,388 654,386 654,384 655,384 654,383 654,382 655,382 656,380 658,377 659,374 658,373 658,372 658,371 658,370 658,369 659,369 659,368 660,367 661,366 662,365 662,364 662,363 663,363 664,362 666,361 666,360 666,359 665,358 666,358 667,358 667,357 668,357 668,356 668,355 669,354 669,353 669,354 669,355 670,356 670,357 670,358Z\" fill=\"#d4df9f\" stroke=\"#658e71\" stroke-width=\"1.4\"/><path data-town=\"Cuauhtémoc\" d=\"M892,36 891,37 892,37 892,38 892,39 891,40 891,41 891,42 890,42 890,43 891,43 891,44 890,44 890,45 890,46 890,47 889,47 889,48 890,48 890,49 891,49 891,50 891,51 892,51 892,52 893,52 894,52 895,52 895,53 895,54 895,55 896,55 896,56 897,56 898,56 899,56 899,57 900,57 900,58 901,58 901,59 902,60 902,61 902,62 903,63 903,64 904,64 903,65 904,65 904,64 904,65 905,65 905,66 905,65 906,66 907,67 907,68 908,68 908,69 909,69 909,70 909,71 910,71 910,72 911,72 911,73 912,74 913,74 913,75 913,76 913,77 913,78 914,79 915,79 915,80 916,81 917,81 918,81 919,81 919,82 919,83 920,83 920,84 919,84 920,85 920,86 920,87 920,88 920,89 920,90 919,90 920,90 920,91 920,92 921,92 921,93 921,94 922,95 922,96 921,96 921,97 921,98 921,99 922,99 923,99 923,100 923,101 923,102 923,103 924,103 924,104 925,104 926,105 926,106 926,105 927,106 927,107 928,107 929,107 930,107 931,107 931,106 931,105 932,105 932,106 933,106 934,106 934,105 935,105 936,105 936,106 937,106 938,106 938,107 938,108 939,108 939,109 939,110 939,111 940,111 941,111 941,112 941,113 942,113 943,113 943,114 944,114 945,114 945,115 946,115 946,116 947,117 948,117 948,118 949,118 949,119 949,120 949,121 950,121 951,121 951,122 952,122 953,122 953,123 953,124 953,125 954,125 954,126 954,127 954,128 954,129 955,129 956,129 956,130 955,130 956,130 957,129 957,130 957,131 958,131 958,132 959,132 959,133 960,133 960,134 961,135 961,136 962,136 962,137 962,138 963,138 963,139 964,139 964,140 964,141 965,142 965,143 965,144 965,145 964,145 965,145 965,146 965,147 965,148 966,148 966,149 967,149 968,149 968,150 968,151 969,150 970,150 969,150 969,151 969,152 970,152 971,152 971,153 971,154 972,154 973,154 974,154 975,154 975,155 975,154 975,155 976,155 977,155 977,156 978,156 979,156 979,157 980,157 981,158 981,159 982,159 982,160 983,160 984,161 985,161 985,160 986,159 986,158 987,158 988,158 988,159 989,159 990,159 991,159 991,160 990,160 990,161 991,161 992,162 992,163 993,163 993,164 994,164 995,165 995,166 995,167 995,168 995,169 994,170 994,171 994,172 995,172 995,173 995,174 995,175 994,175 994,176 993,177 992,177 992,178 992,179 991,179 990,179 989,180 988,181 988,182 988,183 989,183 989,184 990,184 991,185 992,186 992,187 992,188 992,189 992,190 992,191 991,191 991,192 990,192 989,191 989,190 988,190 987,191 986,191 985,191 985,192 984,192 984,193 984,194 984,195 984,196 983,197 983,198 983,199 982,199 982,200 981,199 980,199 980,200 979,201 979,202 978,202 977,202 977,203 976,203 977,203 977,204 977,205 978,205 978,206 979,206 979,207 979,208 978,208 978,209 978,210 978,211 979,212 978,212 978,213 978,214 978,215 978,216 978,217 978,218 978,219 978,220 977,220 978,221 978,222 978,223 978,224 977,224 977,225 977,226 977,227 977,228 978,228 978,227 978,228 979,228 978,229 978,230 978,231 978,232 978,233 978,234 978,235 978,236 979,237 979,238 980,238 980,239 980,240 979,241 979,242 978,242 978,243 977,243 977,244 978,245 978,246 977,246 977,247 976,247 976,248 976,249 976,250 976,251 977,251 977,252 978,252 978,253 979,253 979,254 979,255 978,255 978,256 978,257 978,258 978,259 978,260 979,260 979,261 979,262 978,262 978,263 977,263 976,264 975,264 975,265 975,266 975,267 974,267 974,268 973,268 973,269 972,269 972,270 972,271 970,271 969,271 968,272 967,272 965,272 964,272 962,272 961,272 959,272 957,271 952,271 951,271 950,272 949,272 945,271 944,271 942,271 940,271 938,271 934,271 933,271 933,272 931,271 930,271 929,270 929,269 929,268 928,266 927,263 927,261 926,262 923,260 922,261 921,262 920,262 920,263 919,263 918,263 917,263 916,264 915,264 914,264 913,264 913,265 912,265 911,265 907,267 906,267 905,268 905,267 904,267 903,267 903,268 902,269 902,268 901,268 901,269 900,269 901,270 901,271 900,271 899,271 899,272 899,273 898,273 897,272 897,273 896,273 896,274 896,275 895,275 894,276 893,276 893,275 892,275 892,276 893,277 892,277 891,277 891,276 890,277 889,277 888,278 889,278 889,279 888,279 888,278 887,278 886,278 886,279 885,279 885,278 885,279 884,279 883,279 883,280 882,280 882,281 882,282 881,282 881,281 880,281 879,282 879,283 878,283 878,284 877,284 877,285 877,284 876,284 876,285 876,286 875,286 874,286 873,286 873,287 873,288 872,288 872,289 872,290 871,290 870,290 870,291 869,291 868,291 867,291 867,292 868,292 868,293 867,293 867,294 867,295 866,295 866,296 866,295 865,295 865,294 864,294 863,294 863,293 864,293 863,292 863,293 862,293 862,294 861,292 861,291 861,290 861,291 864,287 865,286 867,283 870,280 869,280 868,279 863,277 859,275 857,274 857,273 858,273 859,273 859,272 858,272 858,271 859,271 859,270 860,270 860,271 860,270 861,270 861,269 860,269 860,268 860,267 860,266 861,265 862,265 862,264 862,263 861,263 861,262 860,262 860,261 860,260 860,259 861,259 860,258 860,257 858,257 858,258 856,258 855,258 852,259 849,260 850,259 848,259 848,258 846,258 844,257 843,257 842,256 841,256 840,256 841,255 841,254 841,253 841,251 840,251 840,250 841,250 843,248 847,244 850,241 853,239 854,237 851,237 851,236 851,235 852,234 853,233 853,232 852,232 852,231 852,230 851,226 850,225 849,225 847,225 846,226 845,227 845,226 842,225 841,226 839,227 837,228 835,230 834,230 833,229 831,228 830,226 831,225 831,224 832,224 833,223 833,222 834,222 835,221 836,221 836,220 837,217 838,216 839,215 840,215 840,214 841,213 841,212 841,211 842,211 842,210 842,209 843,207 844,206 844,205 844,203 843,203 843,202 844,202 843,201 844,200 845,198 845,197 846,196 846,195 847,195 847,194 848,194 848,193 849,192 849,191 850,191 850,190 849,190 849,189 848,189 849,189 849,188 850,188 851,188 852,188 852,187 852,186 852,184 852,183 851,181 850,181 849,181 846,180 845,179 843,179 841,178 839,178 838,177 837,177 838,175 839,173 840,172 840,171 841,171 841,170 841,169 841,168 841,167 841,166 842,166 839,166 838,165 838,166 838,167 837,168 834,168 833,168 831,168 830,167 828,166 828,164 829,162 830,160 830,158 831,158 832,159 833,160 836,161 838,162 838,161 838,160 839,159 839,158 840,158 840,157 840,156 840,155 841,155 841,154 842,153 842,152 843,151 843,150 844,150 843,149 842,148 841,147 841,146 842,146 842,145 843,143 842,140 841,140 840,139 839,137 841,135 837,134 837,133 837,132 837,131 837,130 838,130 838,129 839,129 839,128 840,128 840,127 840,126 841,125 841,124 842,124 842,123 842,122 842,121 842,120 843,120 843,119 844,119 844,118 845,118 845,116 847,119 848,120 850,120 852,118 852,119 853,119 854,119 854,120 855,120 855,121 855,122 856,123 856,124 857,124 857,123 857,122 857,121 858,121 858,120 858,119 859,119 859,118 860,118 860,117 860,116 860,115 859,114 858,113 858,112 858,110 859,110 860,109 862,108 863,106 862,105 864,105 863,104 863,103 862,101 862,100 861,101 861,100 861,99 861,97 861,96 861,95 861,94 861,93 862,93 862,92 862,90 862,89 863,89 863,88 861,88 859,88 856,87 851,87 848,87 847,86 845,86 843,86 842,85 843,83 843,80 843,78 843,76 841,75 841,74 841,73 844,73 844,72 845,69 846,66 845,64 846,59 847,58 852,57 852,55 853,55 857,55 858,55 863,52 864,51 867,51 864,47 870,43 871,44 872,47 871,50 871,51 872,54 873,53 873,52 873,51 876,48 877,48 879,40 880,40 881,38 892,36Z\" fill=\"#abd3b2\" stroke=\"#658e71\" stroke-width=\"1.4\"/><path data-town=\"Minatitlán\" d=\"M523,28 532,28 535,32 542,39 544,40 548,42 549,42 550,42 551,43 552,43 553,44 554,44 555,45 556,45 557,46 558,46 559,47 560,47 561,47 563,48 564,48 565,48 566,49 567,49 569,50 570,50 574,53 576,50 581,51 583,51 584,51 584,49 585,48 595,48 595,51 596,55 598,58 599,61 603,66 617,70 631,73 639,76 644,78 647,79 656,83 656,84 657,84 657,85 658,85 658,86 659,86 659,87 660,87 661,87 661,88 662,88 662,89 663,89 663,90 664,90 664,91 664,92 665,92 666,92 667,92 668,92 668,93 668,94 668,95 668,96 669,97 669,98 669,99 669,100 669,102 667,107 667,108 670,117 671,118 670,124 670,125 669,133 669,134 668,140 671,149 667,152 657,162 656,163 655,163 654,163 653,163 652,163 651,163 651,164 651,165 650,164 649,164 649,163 648,163 643,148 647,144 646,143 644,145 626,157 627,159 626,159 624,158 624,157 621,155 615,153 614,153 612,152 610,152 607,147 606,145 605,145 602,146 600,145 599,145 599,144 596,143 595,143 594,143 594,144 593,144 593,145 592,144 590,144 589,144 590,145 588,146 587,157 582,156 578,155 575,154 575,156 575,158 575,159 576,161 576,164 575,166 572,167 571,167 570,169 570,170 569,171 568,174 567,175 565,175 564,176 562,177 559,182 556,183 555,183 555,184 555,185 554,185 553,185 553,186 553,187 553,188 554,189 555,190 555,191 556,191 556,192 557,192 556,193 556,194 556,195 555,195 555,196 554,197 554,200 553,201 553,202 553,203 552,203 550,206 550,205 549,205 548,205 547,205 546,206 545,206 545,205 544,205 544,204 543,205 542,205 541,205 541,203 540,203 539,203 539,202 540,201 540,200 539,200 539,199 539,198 538,198 537,198 536,198 536,197 534,197 532,193 531,194 530,194 530,195 529,195 528,195 528,194 527,194 527,195 526,195 526,196 525,196 525,197 523,197 522,197 522,198 523,199 523,200 523,201 523,202 524,203 525,203 525,204 526,204 526,205 526,206 527,206 526,206 526,207 525,207 523,207 520,209 520,210 517,211 518,211 520,215 520,216 521,216 522,216 523,215 524,215 528,212 528,214 529,216 530,219 531,219 531,221 533,221 538,221 540,222 545,220 548,219 548,225 547,226 546,228 544,231 542,232 541,233 541,234 541,235 540,235 538,239 538,241 537,242 534,243 531,241 530,242 527,243 518,246 517,245 515,245 515,244 514,244 512,242 512,241 498,243 493,241 487,240 482,238 481,238 479,238 477,237 474,235 475,232 475,231 477,228 473,227 472,227 468,227 465,226 463,226 462,226 459,227 457,226 455,226 453,225 449,224 448,223 446,223 446,222 444,222 441,221 438,221 438,220 433,219 432,219 434,215 434,214 432,213 429,211 428,211 427,211 421,209 419,209 418,208 415,207 413,207 412,206 410,206 410,205 408,207 405,206 401,204 398,203 394,202 389,200 389,201 388,201 388,199 390,198 391,198 391,197 391,198 392,198 393,198 393,197 393,198 394,198 394,199 394,200 395,200 396,200 396,199 397,199 397,198 398,198 398,197 399,197 400,197 401,197 401,198 402,198 403,198 403,199 404,199 405,199 405,198 405,197 406,196 407,196 407,197 408,197 408,198 409,199 410,200 411,200 412,200 412,201 413,201 413,202 414,202 415,203 416,203 416,204 416,205 416,206 417,206 418,206 418,205 419,204 419,203 419,202 419,201 419,200 419,199 418,198 418,197 419,197 420,196 421,196 422,196 423,196 423,195 422,195 422,194 422,193 423,193 424,193 425,193 425,192 426,192 426,191 427,191 426,190 425,190 425,189 426,189 426,188 427,188 428,188 429,188 430,187 431,187 432,187 433,187 433,188 434,187 434,188 435,188 435,189 436,189 436,190 436,191 436,192 435,192 436,192 437,192 438,192 439,192 440,192 440,193 440,194 440,195 440,196 441,196 441,197 442,196 443,195 443,194 443,193 444,192 444,191 444,190 445,190 445,189 446,189 447,189 448,189 448,188 448,187 448,186 449,186 449,187 450,187 451,187 452,187 453,188 454,188 454,189 455,189 456,189 456,188 456,187 457,187 457,186 458,186 458,185 459,185 460,186 460,187 461,187 461,188 462,188 463,188 463,187 463,186 462,185 463,185 463,184 463,183 464,183 464,182 465,182 465,181 466,181 467,181 467,182 467,183 468,184 468,183 469,183 470,182 471,182 471,181 472,182 473,182 474,182 473,181 473,180 472,180 472,179 471,178 471,177 472,176 473,176 473,175 474,175 474,176 474,175 473,175 473,174 472,174 469,166 465,154 465,152 469,150 475,147 477,137 479,134 483,129 484,129 489,126 493,123 499,119 500,118 503,108 504,106 505,105 505,99 507,97 516,82 510,84 508,85 509,84 508,83 508,82 508,81 507,80 506,80 506,79 505,78 505,77 504,77 503,76 504,73 511,43 512,42 512,41 513,41 514,41 515,41 515,40 516,40 517,40 518,38 519,38 519,37 519,36 520,35 520,34 521,33 521,32 522,31 522,30 523,28Z\" fill=\"#bfd99b\" stroke=\"#658e71\" stroke-width=\"1.4\"/><path data-town=\"Colima\" d=\"M837,177 838,177 839,178 841,178 843,179 845,179 846,180 849,181 850,181 851,181 852,183 852,184 852,186 852,187 852,188 851,188 850,188 849,188 849,189 848,189 849,189 849,190 850,190 850,191 849,191 849,192 848,193 848,194 847,194 847,195 846,195 846,196 845,197 845,198 844,200 843,201 844,202 843,202 843,203 844,203 844,205 844,206 843,207 842,209 842,210 842,211 841,211 841,212 841,213 840,214 840,215 839,215 838,216 837,217 836,220 836,221 835,221 834,222 833,222 833,223 832,224 831,224 831,225 830,226 831,228 833,229 834,230 835,230 837,228 839,227 841,226 842,225 845,226 845,227 846,226 847,225 849,225 850,225 851,226 852,230 852,231 852,232 853,232 853,233 852,234 851,235 851,236 851,237 854,237 853,239 850,241 847,244 843,248 841,250 840,250 840,251 841,251 841,253 841,254 841,255 840,256 841,256 842,256 843,257 844,257 846,258 848,258 848,259 850,259 849,260 852,259 855,258 856,258 858,258 858,257 860,257 860,258 861,259 860,259 860,260 860,261 860,262 861,262 861,263 862,263 862,264 862,265 861,265 860,266 860,267 860,268 860,269 861,269 861,270 860,270 860,271 860,270 859,270 859,271 858,271 858,272 859,272 859,273 858,273 857,273 857,274 859,275 863,277 868,279 869,280 870,280 867,283 865,286 864,287 861,291 861,290 861,291 861,292 862,294 862,293 863,293 863,292 864,293 863,293 863,294 864,294 865,294 865,295 866,295 866,296 866,295 867,295 867,294 867,293 868,293 868,292 867,292 867,291 868,291 869,291 870,291 870,290 871,290 872,290 872,289 872,288 873,288 873,287 873,286 874,286 875,286 876,286 876,285 876,284 877,284 877,285 877,284 878,284 878,283 879,283 879,282 880,281 881,281 881,282 882,282 882,281 882,280 883,280 883,279 884,279 885,279 885,278 885,279 886,279 886,278 887,278 888,278 888,279 889,279 889,278 888,278 889,277 890,277 891,276 891,277 892,277 893,277 892,276 892,275 893,275 893,276 894,276 895,275 896,275 896,274 896,273 897,273 897,272 898,273 899,273 899,272 899,271 900,271 901,271 901,270 900,269 901,269 901,268 902,268 902,269 903,268 903,267 904,267 905,267 905,268 906,267 907,267 911,265 912,265 913,265 913,264 914,264 915,264 916,264 917,263 918,263 919,263 920,263 920,262 921,262 922,261 923,260 926,262 927,261 927,263 928,266 929,268 929,269 929,270 930,271 931,271 933,272 933,271 934,271 938,271 940,271 942,271 944,271 945,271 949,272 950,272 951,271 952,271 957,271 959,272 961,272 962,272 964,272 965,272 967,272 968,272 969,271 970,271 972,271 973,271 974,271 975,271 976,272 976,273 976,274 975,274 975,275 974,275 973,275 972,275 972,276 973,276 973,277 974,278 974,279 975,279 975,280 975,281 975,282 975,283 975,284 975,285 975,286 976,286 977,286 978,287 979,287 979,288 980,289 981,290 982,291 982,292 982,293 983,294 984,295 985,296 985,297 985,298 985,299 985,300 985,301 985,302 985,303 985,304 986,304 986,305 986,306 986,307 986,308 985,308 985,309 985,310 984,310 983,310 982,310 982,311 981,311 982,311 982,312 982,313 982,314 982,315 982,316 982,317 982,318 981,318 981,319 981,320 980,320 979,321 978,322 977,323 976,324 976,326 976,330 976,331 975,331 974,332 974,333 974,334 974,335 973,336 973,337 973,338 973,339 973,340 973,341 974,342 975,343 975,344 974,344 974,345 973,345 972,346 972,347 971,347 971,348 970,348 970,349 969,349 969,350 968,350 968,351 968,352 967,352 967,353 966,354 966,355 966,356 966,357 965,357 965,358 965,359 965,360 966,360 966,361 967,361 967,362 967,363 967,364 967,365 966,368 966,369 966,370 967,370 967,371 968,371 968,372 969,372 970,373 970,374 969,374 969,375 968,375 968,376 967,376 967,377 966,378 965,379 965,380 965,381 965,382 965,383 964,384 964,385 964,386 964,387 963,387 963,388 963,389 963,390 962,390 963,391 964,391 964,392 965,392 966,392 966,393 966,394 966,395 966,396 965,396 965,397 965,398 965,399 965,400 965,401 966,401 966,402 967,402 968,403 969,403 969,404 970,405 970,406 971,406 972,406 973,406 973,407 974,407 975,408 976,408 976,409 977,409 977,410 977,411 977,412 978,412 978,413 978,414 978,415 979,416 980,416 981,416 982,416 983,416 983,417 983,418 984,418 985,419 985,420 986,420 986,421 986,422 987,422 987,423 987,424 987,425 987,426 987,427 987,428 988,428 988,429 989,429 990,430 991,430 992,431 991,431 991,432 991,433 992,433 993,434 993,435 993,436 992,437 991,437 990,438 989,439 989,440 989,441 989,444 989,446 988,446 987,446 986,447 985,448 985,449 986,448 987,449 987,450 988,450 988,451 989,452 990,454 990,456 990,458 990,459 991,461 992,462 992,464 991,465 991,468 990,470 991,471 991,472 991,473 991,474 992,474 992,475 992,476 991,476 991,477 991,478 990,479 989,480 988,481 988,482 988,483 988,484 989,484 989,485 990,485 991,485 992,485 993,486 993,487 993,488 993,489 993,490 993,491 993,492 992,493 992,494 991,494 991,495 990,495 989,495 988,494 987,494 987,493 986,493 986,492 985,492 984,492 983,492 983,491 982,491 981,491 980,491 979,490 978,490 977,490 977,491 977,492 978,493 979,494 980,494 981,494 981,495 982,495 982,496 981,496 981,497 980,498 980,499 980,500 980,501 980,502 979,502 979,503 978,504 977,504 977,505 976,505 975,505 975,504 974,504 974,503 974,502 973,502 972,502 971,502 970,502 969,501 969,502 968,502 967,502 966,502 966,503 966,504 966,505 967,506 967,507 968,508 969,509 969,508 969,509 970,509 971,510 972,511 972,512 973,513 973,514 972,515 972,516 971,516 970,516 969,516 968,516 968,517 967,518 967,519 966,519 966,520 966,521 965,521 964,522 964,521 963,521 962,521 961,521 960,521 959,521 958,521 957,521 956,522 956,523 956,524 956,525 956,526 956,527 957,528 958,530 959,531 959,532 960,533 961,533 961,534 960,535 960,536 959,536 959,537 959,538 959,539 958,540 957,540 956,540 955,539 954,539 954,538 953,538 952,537 951,537 950,537 949,537 948,537 947,537 946,538 945,538 943,538 942,539 941,540 940,540 939,540 939,539 938,539 937,539 936,539 936,540 936,541 936,542 936,543 936,544 936,545 935,547 935,548 934,549 933,550 932,550 931,550 930,550 929,550 929,551 928,551 928,552 928,553 928,554 927,555 927,556 928,558 927,559 927,560 926,561 925,562 925,563 925,565 925,567 925,569 924,570 923,570 923,569 922,569 921,568 921,567 920,567 920,566 919,566 918,566 917,566 919,565 920,563 920,562 918,559 918,557 917,556 917,555 916,554 914,552 913,552 912,547 911,544 910,544 910,542 905,541 911,539 911,537 912,536 913,534 913,531 914,530 918,530 917,527 918,521 919,520 914,520 912,522 911,515 912,510 912,507 910,504 912,502 911,500 912,493 912,491 913,489 913,488 913,487 913,486 913,484 914,478 909,475 908,475 910,474 911,471 911,470 911,469 911,468 910,463 909,463 909,461 908,458 907,457 908,455 906,453 904,452 899,450 898,447 897,445 895,442 895,439 892,434 889,432 885,434 884,434 880,433 879,433 878,433 876,433 875,433 875,434 874,434 872,434 864,440 864,441 863,443 863,444 862,444 862,443 862,442 861,442 861,441 861,440 861,439 862,439 862,438 862,437 862,436 862,435 862,434 862,432 862,431 862,430 863,430 862,429 863,429 863,428 863,427 863,426 864,425 864,423 865,422 865,421 865,420 866,417 866,416 866,415 867,414 866,414 865,413 865,410 864,410 863,409 855,408 854,408 854,407 854,404 853,404 852,404 845,401 842,399 841,399 839,398 838,398 837,397 835,396 834,396 834,395 834,394 805,382 804,382 804,383 804,384 804,385 804,386 803,386 803,387 803,388 804,388 804,389 803,389 802,390 801,391 802,391 802,392 801,392 801,393 800,394 800,395 799,395 798,395 798,396 797,397 798,398 798,399 798,400 799,403 798,402 797,402 796,401 795,401 794,401 793,400 791,400 790,400 790,399 788,398 787,398 786,399 786,400 785,402 779,403 779,404 779,405 778,405 778,406 778,405 777,405 776,405 776,404 777,404 777,403 777,402 777,401 777,400 777,399 777,398 777,397 777,396 765,397 765,398 765,399 764,400 763,399 759,397 758,396 758,395 759,395 759,394 759,393 760,393 760,392 760,391 760,390 751,391 751,388 752,384 752,382 749,378 745,373 740,367 729,357 724,353 717,341 718,340 731,332 732,332 733,331 734,330 738,327 739,329 740,329 740,330 741,330 743,325 743,324 744,324 744,323 746,319 747,316 749,317 750,318 754,320 754,317 754,315 754,312 752,306 752,300 753,294 754,290 755,283 754,282 755,282 755,281 755,280 754,280 753,280 752,280 752,279 752,278 752,277 753,277 754,276 754,275 754,274 754,273 755,273 756,273 757,273 757,272 758,272 758,271 759,271 759,270 759,269 759,268 759,267 758,267 758,263 758,261 759,261 759,260 757,260 757,259 756,259 755,259 755,258 754,258 753,257 752,257 752,256 751,256 753,256 754,255 755,255 757,254 758,254 759,254 759,253 760,253 761,253 762,253 762,252 763,252 764,252 765,252 766,251 767,251 769,250 770,250 770,249 771,249 772,249 773,249 774,249 775,249 776,249 777,249 778,248 779,248 780,247 781,247 782,247 783,247 785,247 785,246 785,245 786,245 786,244 787,244 787,243 787,242 788,242 788,241 788,240 788,239 789,239 789,238 789,237 790,237 791,237 792,238 793,238 793,237 794,237 794,236 795,236 795,235 795,233 796,233 797,233 797,234 798,234 799,234 800,235 801,235 801,234 801,233 802,232 802,231 802,230 803,229 802,228 803,227 803,226 803,225 804,225 804,224 804,223 805,223 805,222 806,222 806,221 807,221 807,222 807,221 807,220 806,219 805,219 804,218 805,217 805,216 806,216 807,217 808,217 808,216 808,215 809,215 811,211 810,211 810,210 811,209 811,208 812,206 813,204 816,202 819,199 820,197 821,196 821,195 822,194 825,191 829,187 831,187 831,186 833,184 833,180 834,180 835,179 836,179 836,178 837,177Z\" fill=\"#adcda0\" stroke=\"#658e71\" stroke-width=\"1.4\"/><path data-town=\"Villa de Álvarez\" d=\"M828,85 829,85 830,85 830,86 831,86 833,85 833,84 834,84 837,85 838,86 842,85 843,86 845,86 847,86 848,87 851,87 856,87 859,88 861,88 863,88 863,89 862,89 862,90 862,92 862,93 861,93 861,94 861,95 861,96 861,97 861,99 861,100 861,101 862,100 862,101 863,103 863,104 864,105 862,105 863,106 862,108 860,109 859,110 858,110 858,112 858,113 859,114 860,115 860,116 860,117 860,118 859,118 859,119 858,119 858,120 858,121 857,121 857,122 857,123 857,124 856,124 856,123 855,122 855,121 855,120 854,120 854,119 853,119 852,119 852,118 850,120 848,120 847,119 845,116 845,118 844,118 844,119 843,119 843,120 842,120 842,121 842,122 842,123 842,124 841,124 841,125 840,126 840,127 840,128 839,128 839,129 838,129 838,130 837,130 837,131 837,132 837,133 837,134 841,135 839,137 840,139 841,140 842,140 843,143 842,145 842,146 841,146 841,147 842,148 843,149 844,150 843,150 843,151 842,152 842,153 841,154 841,155 840,155 840,156 840,157 840,158 839,158 839,159 838,160 838,161 838,162 836,161 833,160 832,159 831,158 830,158 830,160 829,162 828,164 828,166 830,167 831,168 833,168 834,168 837,168 838,167 838,166 838,165 839,166 842,166 841,166 841,167 841,168 841,169 841,170 841,171 840,171 840,172 839,173 838,175 837,177 836,178 836,179 835,179 834,180 833,180 833,184 831,186 831,187 829,187 825,191 822,194 821,195 821,196 820,197 819,199 816,202 813,204 812,206 811,208 811,209 810,210 810,211 811,211 809,215 808,215 808,216 808,217 807,217 806,216 805,216 805,217 804,218 805,219 806,219 807,220 807,221 807,222 807,221 806,221 806,222 805,222 805,223 804,223 804,224 804,225 803,225 803,226 803,227 802,228 803,229 802,230 802,231 802,232 801,233 801,234 801,235 800,235 799,234 798,234 797,234 797,233 796,233 795,233 795,235 795,236 794,236 794,237 793,237 793,238 792,238 791,237 790,237 789,237 789,238 789,239 788,239 788,240 788,241 788,242 787,242 787,243 787,244 786,244 786,245 785,245 785,246 785,247 783,247 782,247 781,247 780,247 779,248 778,248 777,249 776,249 775,249 774,249 773,249 772,249 771,249 770,249 770,250 769,250 767,251 766,251 765,252 764,252 763,252 762,252 762,253 761,253 761,252 760,252 759,252 759,251 758,250 758,249 758,248 757,248 757,247 757,246 756,246 755,245 755,246 755,247 755,248 754,248 754,249 753,249 753,250 753,249 750,248 745,245 746,244 749,243 750,243 751,243 752,242 753,242 753,240 752,240 748,240 748,241 747,241 747,240 746,240 746,239 745,239 745,238 744,238 743,238 743,237 743,236 743,235 739,232 737,230 736,230 735,231 734,232 733,232 733,233 732,233 731,234 731,235 730,235 731,236 730,237 729,238 729,239 728,240 728,239 727,239 724,239 721,238 720,238 719,238 718,239 718,238 717,238 716,238 715,238 714,237 713,237 713,236 712,236 711,236 710,236 710,234 709,234 709,235 708,237 708,238 708,239 708,240 706,242 706,243 705,244 705,246 705,247 704,250 702,251 703,253 704,254 704,255 704,256 704,257 703,260 704,261 704,262 704,263 705,263 706,264 707,264 707,265 708,266 708,268 705,267 705,265 704,265 704,262 703,262 703,260 703,256 701,254 700,253 701,250 701,249 703,245 704,244 704,242 704,241 704,242 703,242 701,241 697,241 696,241 688,240 686,240 680,240 675,240 674,239 674,238 673,238 672,238 671,238 670,238 670,239 669,239 668,239 667,239 666,238 665,238 664,238 662,238 659,238 652,234 651,234 645,231 645,229 645,227 641,226 634,228 631,229 630,228 628,227 630,222 628,219 627,219 625,218 624,217 622,216 620,214 618,213 616,212 613,210 610,208 609,207 604,209 600,210 588,214 585,214 584,214 582,210 572,208 570,207 566,208 565,209 556,210 553,207 550,206 552,203 553,203 553,202 553,201 554,200 554,197 555,196 555,195 556,195 556,194 556,193 557,192 556,192 556,191 555,191 555,190 554,189 553,188 553,187 553,186 553,185 554,185 555,185 555,184 555,183 556,183 559,182 562,177 564,176 565,175 567,175 568,174 569,171 570,170 570,169 571,167 572,167 575,166 576,164 576,161 575,159 575,158 575,156 575,154 578,155 582,156 587,157 588,146 590,145 589,144 590,144 592,144 593,145 593,144 594,144 594,143 595,143 596,143 599,144 599,145 600,145 602,146 605,145 606,145 607,147 610,152 612,152 614,153 615,153 621,155 624,157 624,158 626,159 627,159 626,157 644,145 646,143 647,144 643,148 648,163 649,163 649,164 650,164 651,165 651,164 651,163 652,163 653,163 654,163 655,163 656,163 657,162 658,161 659,161 660,162 661,162 661,161 662,161 662,160 662,159 663,159 664,159 665,159 670,156 672,158 673,161 674,164 674,165 675,165 688,158 689,158 691,156 693,155 694,155 711,165 711,170 709,171 705,172 709,185 712,192 712,190 713,191 713,190 714,188 714,187 715,186 712,179 711,178 715,179 719,182 721,183 722,183 722,182 722,181 723,181 723,180 724,179 724,178 725,177 725,176 726,176 727,175 727,174 728,174 729,174 730,174 730,175 730,176 730,177 730,178 729,178 728,178 727,177 726,178 725,180 725,181 724,182 724,183 723,188 722,189 721,189 720,190 721,191 721,193 722,193 726,194 728,195 727,197 733,201 740,206 741,206 742,205 742,204 743,204 743,203 743,202 744,202 744,201 744,200 745,199 745,198 746,198 746,197 747,197 749,198 751,200 751,201 750,201 751,202 753,204 755,205 759,208 757,212 756,214 755,215 759,218 759,217 759,216 760,216 760,215 761,214 761,213 762,213 763,212 764,212 764,211 765,210 766,210 766,209 766,208 767,208 767,207 767,208 768,208 769,208 770,208 773,208 775,208 776,208 777,208 778,208 779,208 779,207 780,207 781,207 779,205 779,203 778,200 777,198 776,198 776,196 777,196 777,197 781,197 781,196 782,193 783,190 781,189 782,187 782,186 782,185 783,182 784,182 785,181 787,181 787,182 788,182 787,181 788,180 788,181 788,180 789,180 790,179 790,178 790,177 789,175 790,175 790,174 790,175 791,174 792,174 793,173 794,173 795,173 796,172 797,171 801,168 802,168 803,167 805,166 807,165 809,167 810,168 810,169 811,169 812,168 813,167 814,165 815,164 816,163 816,162 817,162 818,160 817,160 817,159 816,158 817,157 817,156 818,155 817,155 817,154 818,154 818,153 819,153 819,152 820,151 820,150 820,148 821,147 821,145 821,144 822,143 823,142 823,141 823,140 824,139 824,138 825,138 825,137 826,136 826,135 827,135 827,134 828,133 828,132 829,132 829,131 830,130 830,129 831,129 832,129 832,128 832,127 832,126 833,126 833,125 833,124 834,124 834,123 834,122 834,121 833,121 831,120 831,119 832,118 832,117 832,116 833,115 830,116 829,116 829,115 828,115 827,115 826,115 825,115 825,114 824,114 823,115 822,114 822,115 822,114 821,114 821,113 822,112 823,111 824,111 825,110 826,110 826,109 826,108 827,108 827,107 828,106 829,104 831,104 832,104 833,103 834,103 835,103 835,102 835,103 836,103 837,102 838,101 838,100 839,97 838,97 836,96 835,95 834,95 834,94 833,94 833,93 832,92 831,92 830,90 829,90 828,89 827,88 825,87 825,86 827,84 828,85Z\" fill=\"#c8ddab\" stroke=\"#658e71\" stroke-width=\"1.4\"/><path data-town=\"Armería\" d=\"M533,325 534,325 534,326 533,326 534,327 536,327 537,328 537,327 537,326 538,326 539,327 540,328 541,328 542,328 543,328 544,327 545,329 546,329 547,331 551,334 553,334 554,335 554,336 555,336 558,336 559,336 560,338 563,339 563,340 565,340 566,340 567,340 569,340 570,340 569,342 569,343 570,343 571,343 572,343 572,344 573,344 573,345 574,344 575,344 576,344 577,344 578,344 580,345 581,345 582,344 583,344 583,343 585,343 586,344 588,343 589,345 590,345 591,346 595,349 597,349 597,350 598,350 598,351 599,352 600,352 601,353 602,353 603,353 604,353 605,353 605,354 605,355 606,356 606,357 607,357 608,357 609,357 610,357 611,358 612,358 613,358 613,357 614,357 615,356 616,356 617,356 618,356 620,356 622,356 623,356 624,356 625,356 626,356 627,357 628,358 629,358 630,358 631,358 635,359 636,360 637,361 637,362 638,362 639,362 639,363 640,364 640,363 643,365 646,368 647,368 651,371 657,374 659,374 658,377 656,380 655,382 654,382 654,383 655,384 654,384 654,386 653,388 652,389 652,391 651,392 650,393 650,394 650,396 649,397 649,399 647,401 645,404 645,405 644,407 644,409 644,410 644,412 644,413 643,415 644,416 644,417 644,418 643,418 642,422 642,426 644,426 647,428 646,428 645,427 645,429 645,430 646,432 645,433 645,434 644,436 643,439 643,440 642,440 642,441 642,442 641,443 641,444 642,444 642,446 643,446 643,447 643,448 643,449 642,450 643,450 644,450 644,452 644,453 644,454 644,455 644,456 644,459 644,461 644,462 644,463 643,464 642,468 641,468 640,471 640,472 640,473 639,474 639,475 639,476 639,477 639,478 638,478 638,479 638,480 638,481 639,483 638,484 638,485 637,485 638,488 637,488 637,489 637,490 635,491 634,492 633,492 633,493 632,493 632,494 631,494 630,494 629,494 628,494 626,494 626,495 625,495 624,495 623,494 622,494 621,495 620,495 619,495 618,496 618,497 619,498 619,499 620,500 621,502 621,503 621,504 621,505 620,506 619,507 618,508 619,508 619,509 619,510 619,511 619,512 619,513 619,515 620,516 620,517 620,518 620,519 620,522 620,524 620,525 619,525 620,525 620,526 619,527 619,528 619,529 618,529 617,530 616,530 616,531 616,532 616,533 615,534 615,536 614,536 613,538 613,540 613,542 614,545 614,547 614,548 614,550 614,551 614,552 614,553 613,554 613,556 613,557 613,558 613,559 613,560 613,561 612,561 611,561 609,563 609,564 608,566 606,567 605,568 601,567 598,570 597,572 599,573 598,575 598,576 597,576 596,575 595,575 595,574 594,574 593,574 593,573 592,573 592,572 591,571 589,570 588,569 587,569 587,568 586,568 584,568 583,568 582,567 581,567 580,566 578,564 576,563 575,562 574,561 574,562 572,561 569,559 564,557 556,554 549,550 542,546 539,544 537,544 537,543 536,543 535,543 535,542 534,542 533,541 532,541 532,540 531,540 530,540 530,539 529,539 528,538 527,537 526,537 525,537 525,536 524,536 523,535 522,535 522,534 521,534 520,533 518,532 515,530 514,530 514,529 513,529 511,527 508,525 505,524 500,521 496,518 493,516 490,515 488,513 485,512 482,510 479,509 478,508 476,507 476,506 477,506 477,507 478,507 479,505 478,504 477,504 477,503 477,502 477,501 478,501 478,500 478,499 479,497 484,486 489,475 489,474 490,473 490,472 491,472 492,471 492,470 493,470 494,470 495,470 496,470 497,470 498,469 498,467 499,467 500,468 501,468 510,469 511,468 512,465 512,464 513,464 514,461 514,460 515,459 516,457 517,456 517,455 518,454 518,453 519,451 523,447 524,447 526,448 527,447 528,447 530,449 530,450 531,450 532,451 533,451 539,448 540,448 544,449 549,448 544,440 545,439 548,437 546,437 546,436 546,434 547,431 548,431 549,430 550,430 551,429 552,429 553,428 554,426 555,425 555,424 553,422 551,419 552,418 552,414 552,413 550,409 552,407 549,405 549,403 549,402 550,400 548,398 546,396 541,392 541,391 540,390 540,388 539,388 539,387 538,387 536,386 532,382 527,378 522,371 518,370 522,357 523,356 517,347 517,346 517,344 518,342 520,335 521,333 524,332 525,329 524,327 529,327 530,326 531,327 532,327 531,326 532,326 532,325 533,325Z\" fill=\"#d4df9f\" stroke=\"#658e71\" stroke-width=\"1.4\"/><path data-town=\"Comala\" d=\"M897,25 897,26 896,27 895,28 894,28 893,30 890,30 890,31 890,32 891,33 891,34 891,35 892,35 892,36 881,38 880,40 879,40 877,48 876,48 873,51 873,52 873,53 872,54 871,51 871,50 872,47 871,44 870,43 864,47 867,51 864,51 863,52 858,55 857,55 853,55 852,55 852,57 847,58 846,59 845,64 846,66 845,69 844,72 844,73 841,73 841,74 841,75 843,76 843,78 843,80 843,83 842,85 838,86 837,85 834,84 833,84 833,85 831,86 830,86 830,85 829,85 828,85 827,84 825,86 825,87 827,88 828,89 829,90 830,90 831,92 832,92 833,93 833,94 834,94 834,95 835,95 836,96 838,97 839,97 838,100 838,101 837,102 836,103 835,103 835,102 835,103 834,103 833,103 832,104 831,104 829,104 828,106 827,107 827,108 826,108 826,109 826,110 825,110 824,111 823,111 822,112 821,113 821,114 822,114 822,115 822,114 823,115 824,114 825,114 825,115 826,115 827,115 828,115 829,115 829,116 830,116 833,115 832,116 832,117 832,118 831,119 831,120 833,121 834,121 834,122 834,123 834,124 833,124 833,125 833,126 832,126 832,127 832,128 832,129 831,129 830,129 830,130 829,131 829,132 828,132 828,133 827,134 827,135 826,135 826,136 825,137 825,138 824,138 824,139 823,140 823,141 823,142 822,143 821,144 821,145 821,147 820,148 820,150 820,151 819,152 819,153 818,153 818,154 817,154 817,155 818,155 817,156 817,157 816,158 817,159 817,160 818,160 817,162 816,162 816,163 815,164 814,165 813,167 812,168 811,169 810,169 810,168 809,167 807,165 805,166 803,167 802,168 801,168 797,171 796,172 795,173 794,173 793,173 792,174 791,174 790,175 790,174 790,175 789,175 790,177 790,178 790,179 789,180 788,180 788,181 788,180 787,181 788,182 787,182 787,181 785,181 784,182 783,182 782,185 782,186 782,187 781,189 783,190 782,193 781,196 781,197 777,197 777,196 776,196 776,198 777,198 778,200 779,203 779,205 781,207 780,207 779,207 779,208 778,208 777,208 776,208 775,208 773,208 770,208 769,208 768,208 767,208 767,207 767,208 766,208 766,209 766,210 765,210 764,211 764,212 763,212 762,213 761,213 761,214 760,215 760,216 759,216 759,217 759,218 755,215 756,214 757,212 759,208 755,205 753,204 751,202 750,201 751,201 751,200 749,198 747,197 746,197 746,198 745,198 745,199 744,200 744,201 744,202 743,202 743,203 743,204 742,204 742,205 741,206 740,206 733,201 727,197 728,195 726,194 722,193 721,193 721,191 720,190 721,189 722,189 723,188 724,183 724,182 725,181 725,180 726,178 727,177 728,178 729,178 730,178 730,177 730,176 730,175 730,174 729,174 728,174 727,174 727,175 726,176 725,176 725,177 724,178 724,179 723,180 723,181 722,181 722,182 722,183 721,183 719,182 715,179 711,178 712,179 715,186 714,187 714,188 713,190 713,191 712,190 712,192 709,185 705,172 709,171 711,170 711,165 694,155 693,155 691,156 689,158 688,158 675,165 674,165 674,164 673,161 672,158 670,156 665,159 664,159 663,159 662,159 662,160 662,161 661,161 661,162 660,162 659,161 658,161 657,162 667,152 671,149 668,140 669,134 669,133 670,125 670,124 671,118 670,117 667,108 667,107 669,102 669,100 669,99 669,98 669,97 668,96 668,95 668,94 668,93 668,92 667,92 666,92 665,92 664,92 664,91 664,90 663,90 663,89 662,89 662,88 661,88 661,87 660,87 659,87 659,86 658,86 658,85 657,85 657,84 656,84 656,83 657,82 658,82 658,81 658,80 658,79 649,67 649,66 651,64 652,63 656,61 657,61 657,60 658,60 658,59 659,59 660,59 661,59 661,58 662,58 663,58 663,57 664,57 665,57 665,58 667,59 668,62 670,64 671,66 671,67 672,69 673,74 676,75 677,75 677,74 678,74 678,73 679,73 680,73 680,74 681,74 681,73 682,73 683,73 684,72 685,72 686,72 686,71 687,75 690,80 689,82 689,84 690,85 692,85 693,86 695,85 696,85 696,84 697,84 698,84 699,83 700,83 700,82 701,82 702,82 702,81 703,81 703,80 704,80 704,79 705,79 706,79 707,79 708,79 708,78 709,78 710,78 711,78 712,78 713,78 713,79 714,79 715,79 716,79 717,79 718,79 718,80 718,81 718,82 717,82 716,83 715,83 715,84 715,85 716,85 716,86 717,86 717,87 718,87 718,88 718,89 719,89 719,90 719,91 719,92 720,93 720,94 719,94 719,95 719,96 719,97 719,98 719,99 720,99 720,100 721,101 721,102 721,103 721,104 722,105 723,105 723,104 723,103 723,102 724,102 725,102 725,101 725,100 726,100 727,100 728,100 729,100 730,99 731,99 731,98 732,98 733,97 734,97 734,96 735,96 735,95 735,94 736,94 737,94 737,93 737,94 738,94 739,94 740,94 740,93 740,92 741,92 741,91 742,91 742,90 743,90 743,89 744,89 745,88 746,88 747,88 748,87 749,87 750,87 751,87 752,87 753,86 754,86 755,86 756,86 757,86 758,86 759,86 760,85 760,84 761,84 761,83 762,83 763,83 764,83 764,82 765,82 765,81 766,81 767,80 768,80 769,79 770,79 770,78 771,78 772,77 773,77 773,76 774,76 774,75 775,75 776,74 777,74 777,73 778,73 779,73 780,73 781,73 782,73 783,73 784,73 784,74 785,74 786,74 787,75 788,75 789,75 790,75 791,75 792,75 792,74 792,73 793,73 794,73 794,72 795,72 796,72 797,71 797,70 798,69 799,69 799,68 800,68 801,67 802,67 803,67 804,67 804,66 805,66 806,66 806,65 807,64 807,63 807,62 806,61 806,60 807,60 807,59 807,58 807,57 807,56 807,55 807,54 808,54 809,54 810,54 811,54 811,53 812,53 813,52 814,51 814,50 814,49 815,49 815,48 816,48 816,47 816,46 817,46 817,45 818,44 818,43 819,43 820,43 820,42 821,42 821,41 821,40 821,39 822,38 823,38 824,38 825,38 826,37 826,36 827,35 827,34 828,33 828,32 829,32 830,32 830,31 831,31 832,31 833,31 834,32 835,32 835,31 835,30 836,30 836,29 837,29 838,29 839,29 840,29 840,28 841,28 842,28 842,27 843,27 843,26 844,26 844,25 845,25 846,25 847,25 848,24 849,24 850,24 850,23 851,23 851,24 852,24 853,24 854,24 855,24 856,24 857,24 857,25 858,25 859,25 860,25 862,24 887,15 897,25Z\" fill=\"#abd3b2\" stroke=\"#658e71\" stroke-width=\"1.4\"/><path data-town=\"Ixtlahuacán\" d=\"M804,382 805,382 834,394 834,395 834,396 835,396 837,397 838,398 839,398 841,399 842,399 845,401 852,404 853,404 854,404 854,407 854,408 855,408 863,409 864,410 865,410 865,413 866,414 867,414 866,415 866,416 866,417 865,420 865,421 865,422 864,423 864,425 863,426 863,427 863,428 863,429 862,429 863,430 862,430 862,431 862,432 862,434 862,435 862,436 862,437 862,438 862,439 861,439 861,440 861,441 861,442 862,442 862,443 862,444 863,444 863,443 864,441 864,440 872,434 874,434 875,434 875,433 876,433 878,433 879,433 880,433 884,434 885,434 889,432 892,434 895,439 895,442 897,445 898,447 899,450 904,452 906,453 908,455 907,457 908,458 909,461 909,463 910,463 911,468 911,469 911,470 911,471 910,474 908,475 909,475 914,478 913,484 913,486 913,487 913,488 913,489 912,491 912,493 911,500 912,502 910,504 912,507 912,510 911,515 912,522 914,520 919,520 918,521 917,527 918,530 914,530 913,531 913,534 912,536 911,537 911,539 905,541 910,542 910,544 911,544 912,547 913,552 914,552 916,554 917,555 917,556 918,557 918,559 920,562 920,563 919,565 917,566 916,566 916,567 915,568 916,569 916,570 915,571 915,573 915,574 914,575 913,575 912,574 911,573 911,572 910,571 910,570 911,569 911,568 912,566 911,565 910,564 909,564 909,563 908,563 908,562 907,562 907,561 906,560 906,559 905,559 904,558 904,559 903,560 902,560 901,561 900,561 899,560 898,560 897,560 897,559 897,558 896,557 896,556 895,555 894,554 893,554 892,553 891,552 890,552 889,552 889,551 888,551 887,551 886,551 885,551 884,552 884,554 883,554 882,554 882,555 881,555 880,555 879,556 877,558 876,559 876,560 876,562 876,563 875,563 875,564 874,565 873,566 872,567 872,568 871,569 870,570 869,571 869,572 869,573 869,574 870,575 871,576 872,577 872,578 873,579 873,580 874,580 875,581 876,581 877,582 878,583 879,584 881,585 882,586 883,587 883,588 884,588 884,589 885,589 885,590 886,591 886,592 887,592 887,593 888,594 888,595 888,596 888,597 887,597 887,598 886,598 886,599 885,599 885,600 884,601 883,602 882,603 881,604 881,605 881,606 881,607 881,608 882,609 881,608 866,599 861,596 860,593 858,592 859,589 854,586 846,581 844,584 843,584 840,582 838,581 831,579 825,575 827,570 829,565 830,564 830,562 831,561 830,560 829,560 827,559 827,560 825,559 825,560 824,560 822,559 823,558 821,557 816,554 818,552 816,552 815,551 813,551 811,550 811,544 810,544 809,544 808,544 807,544 807,543 806,543 805,543 804,543 803,544 801,540 796,534 795,534 795,535 795,536 796,537 796,538 797,539 797,540 797,541 797,542 796,539 795,538 794,538 792,540 791,543 789,542 788,543 787,544 786,544 786,543 789,541 788,540 788,538 787,536 787,533 787,531 787,530 786,530 785,530 783,530 782,531 781,536 781,537 765,536 763,535 764,533 764,532 765,531 768,527 765,525 764,527 763,528 763,529 762,529 761,529 761,531 760,532 758,531 758,530 761,526 762,524 766,520 767,520 768,519 770,515 776,509 778,506 769,503 767,510 757,508 758,508 758,507 759,506 760,506 761,505 763,503 759,501 758,501 751,496 756,480 756,478 756,477 756,472 754,460 754,459 763,458 763,457 762,444 762,443 762,442 762,440 761,440 764,435 763,433 763,431 762,429 761,428 761,427 761,426 761,424 762,422 762,421 762,420 762,419 762,417 761,417 761,416 761,415 761,414 760,413 760,412 760,411 760,410 760,409 759,408 759,407 761,403 761,402 762,402 764,400 765,399 765,398 765,397 777,396 777,397 777,398 777,399 777,400 777,401 777,402 777,403 777,404 776,404 776,405 777,405 778,405 778,406 778,405 779,405 779,404 779,403 785,402 786,400 786,399 787,398 788,398 790,399 790,400 791,400 793,400 794,401 795,401 796,401 797,402 798,402 799,403 798,400 798,399 798,398 797,397 798,396 798,395 799,395 800,395 800,394 801,393 801,392 802,392 802,391 801,391 802,390 803,389 804,389 804,388 803,388 803,387 803,386 804,386 804,385 804,384 804,383 804,382Z\" fill=\"#bfd99b\" stroke=\"#658e71\" stroke-width=\"1.4\"/><text x=\"279\" y=\"320\">Manzanillo</text><text x=\"623\" y=\"277\">Coquimatlán</text><text x=\"672\" y=\"554\">Tecomán</text><text x=\"927\" y=\"164\">Cuauhtémoc</text><text x=\"525\" y=\"138\">Minatitlán</text><text x=\"882\" y=\"337\">Colima</text><text x=\"713\" y=\"208\">Villa de Álvarez</text><text x=\"566\" y=\"467\">Armería</text><text x=\"771\" y=\"112\">Comala</text><text x=\"828\" y=\"476\">Ixtlahuacán</text><text x=\"270\" y=\"565\" style=\"font:italic 24px Georgia;fill:#3b7084\">Océano Pacífico</text>"
const pagesById={}
const publicCss=`
*{box-sizing:border-box}body{margin:0;color:#173d35;font:17px/1.55 system-ui;background:#fffcf4}header,article,section,footer{padding:24px 7%}header{background:var(--main);color:var(--ink);display:flex;gap:15px;align-items:center;font-weight:bold}header img{width:76px;height:76px;object-fit:contain;background:white;border-radius:18px}article{background:var(--paper);color:var(--text);padding-block:46px}h1,h2{font-family:Georgia;margin:0 0 12px;line-height:1.1}h1{font-size:clamp(32px,6vw,65px)}h2{font-size:30px}p{white-space:pre-line;margin:8px 0 16px}section{border-bottom:1px dashed #91a198}main{max-width:1120px;margin:auto}main,header,article{overflow-wrap:anywhere}a{background:var(--main);color:var(--ink);padding:10px 18px;display:inline-block;border-radius:40px}figure{margin:0}figure img{width:100%;height:230px;object-fit:cover;border-radius:18px}.photos{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(230px,100%),1fr));gap:18px}svg{width:100%;max-height:420px;background:#bfe5e7;border-radius:18px}svg text{text-anchor:middle;font:600 16px system-ui}footer{font-size:14px}time{font-weight:bold}`
function ink(hex){const [a,b,c]=hex.slice(1).match(/../g).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return .2126*a+.7152*b+.0722*c>.179?'#000000':'#ffffff'}
function projectHTML(d){
 const esc=v=>String(v||'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 const link=(url,t)=>/^https:\/\/[^\s]+$/i.test(url)?'<a rel="noopener noreferrer" target="_blank" href="'+esc(url)+'">'+t+'</a>':''
 const block=(title,body)=>'<section><h2>'+title+'</h2>'+body+'</section>'
 const content={
 'Calendario':()=>block('Próximas actividades',d.agenda.length?d.agenda.slice().sort((a,b)=>a.fecha.localeCompare(b.fecha)).map(a=>'<p><time>'+nice(a.fecha)+'</time> · '+esc(a.nombre)+'<br>'+esc(a.lugar)+'</p>'+link(a.url,'Registrarme ↗')).join(''):'Fechas por confirmar.'),
 'Fotografías':()=>block('Galería','<div class="photos">'+d.photos.map(x=>'<figure><img alt="'+esc(x.alt)+'" src="'+x.src+'"><figcaption>'+esc(x.alt)+'</figcaption></figure>').join('')+'</div>'),
 'Mapa':()=>block('Territorio','<svg viewBox="-20 -25 1070 800" role="img" aria-label="Colima. Municipio destacado: '+esc(d.town)+'">'+publicShapes.replace('data-town="'+d.town+'"','style="fill:'+d.main+'" data-town="'+d.town+'"')+'</svg><p>'+esc(d.town)+' · Colima</p><small>Municipios · INEGI / Phantom Insights 2023</small>'),
 'Boletín':()=>block(esc(d.subject)||'Boletín','<p>'+esc(d.news)+'</p>'+link(d.subscribe,'Leer o suscribirme ↗')),
 'Foro':()=>block('Foro de la comunidad','<p>'+esc(d.rules)+'</p>'+link(d.forum,'Ir al foro moderado ↗'))
 }
 return '<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(d.title)+'</title><style>'+publicCss+'</style><body style="--main:'+d.main+';--paper:'+d.paper+';--text:'+ink(d.paper)+';--ink:'+ink(d.main)+'"><header>'+(d.logo?'<img alt="Logo del proyecto" src="'+d.logo+'">':'')+'Volcán Vivo · Colima</header><article><h1>'+esc(d.title)+'</h1><p>'+esc(d.summary)+'</p></article><main>'+d.modules.filter(m=>m.on).map(m=>content[m.name]()).join('')+resourceBlock(resources.filter(x=>x.project===d.id&&x.approved))+'</main><footer>Volcán Vivo · '+esc(d.title)+'</footer></body></html>'
}
async function photoData(file,logo){
 if(!file||file.size>8000000||!['image/png','image/webp','image/jpeg'].includes(file.type))throw Error()
 const raw=await createImageBitmap(file),cv=document.createElement('canvas'),scale=Math.min(1,(logo?500:1400)/Math.max(raw.width,raw.height))
 cv.width=Math.max(1,Math.round(raw.width*scale));cv.height=Math.max(1,Math.round(raw.height*scale));cv.getContext('2d').drawImage(raw,0,0,cv.width,cv.height);raw.close();return cv.toDataURL(logo?'image/png':'image/jpeg',.85)
}
function pageEditor(p){
 if(!coord(p.id)&&!roles.some(r=>r.usuario===user&&r.proyecto===p.id&&r.rol==='edita'))return
 const d=pagesById[p.id]??={id:p.id,title:p.nombre,summary:p.objetivo,main:'#23594d',paper:'#d7e9ae',logo:'',town:'Colima',agenda:[],photos:[],rules:'Participa con respeto. Evita compartir datos personales.',modules:['Calendario','Fotografías','Mapa','Boletín','Foro'].map(name=>({name,on:false}))}
 add(root,'p','Borrador de esta sesión. Agrega únicamente información pública y fotografías con autorización. La descarga incluye solo las secciones activadas.')
 const tools=add(root,'div','','choices');button(tools,'Solicitar página especial',()=>requestPage(p));button(tools,'Gestionar materiales',()=>{panel='Materiales';render()},'soft');const layout=add(root,'div','','studio'),editor=add(layout,'div'),preview=add(layout,'div','','previewPane')
 const frame=add(preview,'iframe');frame.title='Vista previa de la página';frame.setAttribute('sandbox','')
 function paint(){frame.srcdoc=projectHTML(d)}
 function field(parent,obj,key,label,type='text'){
 const f=input(parent,label,obj[key]||'',type);f.required=false;f.oninput=()=>{obj[key]=f.value;paint()};return f
 }
 function refresh(){pageReset()}
 function pageReset(){render()}
 field(editor,d,'title','Nombre de la página');field(editor,d,'summary','Presentación pública','textarea')
 const palette=add(editor,'div','','coords');field(palette,d,'main','Color principal','color');field(palette,d,'paper','Fondo de portada','color')
 function upload(parent,label,logo){
 const f=input(parent,label,'','file');f.accept='image/png,image/jpeg,image/webp';f.required=false
 f.onchange=async()=>{try{const src=await photoData(f.files[0],logo);if(logo)d.logo=src;else d.photos.push({src,alt:''});refresh()}catch{alert('Selecciona una imagen JPG, PNG o WebP de hasta 8 MB.')}}
 }
 upload(editor,'Logo del proyecto',true);if(d.logo)button(editor,'Quitar logo',()=>{d.logo='';refresh()},'soft')
 const preset=choose(editor,'Plantilla',[['','Personalizada'],['Fotos','Solo fotografías'],['Eventos','Eventos y mapa'],['Comunidad','Comunidad y boletín'],['Territorio','Territorio y fotos']])
 preset.onchange=()=>{if(!preset.value)return;const on={Fotos:['Fotografías'],Eventos:['Calendario','Mapa'],Comunidad:['Foro','Boletín'],Territorio:['Mapa','Fotografías']}[preset.value];d.modules.forEach(m=>m.on=on.includes(m.name));refresh()}
 add(editor,'h3','Secciones y orden')
 d.modules.forEach((m,i)=>{
 const panel=add(editor,'div','','module'),row=add(panel,'div','','line'),toggle=check(row,m.name,m.on)
 toggle.onchange=()=>{m.on=toggle.checked;refresh()}
 if(i)button(row,'↑ Subir',()=>{d.modules.splice(i,1);d.modules.splice(i-1,0,m);refresh()},'soft')
 if(!m.on)return
 if(m.name==='Mapa'){const t=choose(panel,'Municipio destacado',opts(towns));t.value=d.town;t.onchange=()=>{d.town=t.value;paint()}}
 if(m.name==='Foro'){field(panel,d,'rules','Reglas de participación','textarea');field(panel,d,'forum','Enlace HTTPS al foro moderado','url')}
 if(m.name==='Boletín'){field(panel,d,'subject','Título');field(panel,d,'news','Contenido','textarea');field(panel,d,'subscribe','Enlace HTTPS de suscripción (opcional)','url')}
 if(m.name==='Fotografías'){
 upload(panel,'Agregar foto',false)
 d.photos.forEach((x,j)=>{const img=add(panel,'img');img.src=x.src;img.width=90;img.alt='Foto '+(j+1);field(panel,x,'alt','Descripción accesible');button(panel,'Quitar foto',()=>{d.photos.splice(j,1);refresh()},'soft')})
 }
 if(m.name==='Calendario'){
 d.agenda.forEach((a,j)=>{field(panel,a,'nombre','Evento');field(panel,a,'fecha','Fecha','date');field(panel,a,'lugar','Lugar público');field(panel,a,'url','Registro HTTPS (opcional)','url');button(panel,'Quitar evento',()=>{d.agenda.splice(j,1);refresh()},'soft')})
 button(panel,'＋ Evento público',()=>{d.agenda.push({nombre:'Nuevo evento',fecha:stamp(1)});refresh()})
 }
 })
 button(preview,'Descargar página HTML',()=>{
 for(const m of d.modules.filter(x=>x.on)){
 if(m.name==='Calendario'&&d.agenda.some(a=>!a.nombre.trim()||!a.fecha||(a.url&&!/^https:\/\/\S+$/.test(a.url))))return alert('Revisa el nombre, fecha y enlace de registro.')
 if(m.name==='Fotografías'&&(!d.photos.length||d.photos.some(x=>!x.alt.trim())))return alert('Añade fotos y sus descripciones.')
 if(m.name==='Foro'&&!/^https:\/\/\S+$/.test(d.forum||''))return alert('Falta un enlace HTTPS al foro.')
 }
 if(!d.title.trim())return alert('Agrega el nombre de la página.')
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([projectHTML(d)],{type:'text/html'}));a.download='Proyecto-'+p.id+'.html';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
 })
 paint()
}


async function publishLibrary(){
 const datos=await vvDatosSitio()
 const base=JSON.parse(JSON.stringify(datos?.catalogo||{"council":[{"kind":"Sesión","name":"Primera sesión ordinaria","date":"2026-12-11","hour":"10:30","end":"12:00","status":"Realizada","place":"La Campana · Villa de Álvarez","note":"Se presentaron las leyes estatales de cambio climático y transición energética justa. Se habló del impuesto al carbono, del destino de los recursos y del ordenamiento de la laguna de Cuyutlán.","next":"Buscar la convocatoria del ordenamiento y confirmar el cierre antes de difundir una fecha.","agenda":"Instalación y quórum · Presentación de las dos leyes · Instrumentos económicos y sello estatal · Asuntos generales","decision":"IMADES y POLEA firmaron un memorando para trabajar en el reglamento de transición energética. Queda por documentar el destino de los recursos del impuesto al carbono.","id":"c0"},{"kind":"Sesión","name":"Sesión extraordinaria","date":"2026-12-11","hour":"12:00","end":"16:00","status":"Realizada","place":"La Campana · Villa de Álvarez","note":"Se presentó la estrategia Colima Azul y se aprobó crear una mesa técnica permanente de energía. Hubo un taller para el reglamento de transición energética justa.","next":"Confirmar cómo participará la sociedad civil en la mesa técnica y dónde se publicarán la estrategia y el borrador del reglamento.","agenda":"Estrategia Colima Azul · Mesa técnica de energía · Taller sobre el reglamento","decision":"Se aprobó por unanimidad crear la mesa técnica permanente de energía. El taller reunió aportaciones en cinco temas. Falta conocer el texto final del reglamento.","id":"c1"},{"kind":"Pregunta","name":"Laguna de Cuyutlán","note":"¿Dónde están la convocatoria, los mapas y la fecha exacta para opinar sobre el ordenamiento de la laguna?","next":"Se mencionó enero de 2027 como posible cierre. Falta el aviso oficial. No confundir con los foros sobre el área natural protegida.","status":"Para proponer","date":"","hour":"","end":"","place":"","id":"c2"},{"kind":"Pregunta","name":"Mesa técnica de energía","note":"¿La sociedad civil puede integrarse a la mesa técnica o asistir como invitada?","next":"Confirmar cupos, procedimiento y plazos aplicables antes de convocar a una selección.","status":"Para proponer","date":"","hour":"","end":"","place":"","id":"c3"},{"kind":"Pregunta","name":"Colima Azul","note":"¿Cuándo se publicará la estrategia completa y cómo podrán participar las comunidades de los humedales?","next":"Localizar el documento público y las vías para integrarse al grupo de trabajo.","status":"Para proponer","date":"","hour":"","end":"","place":"","id":"c4"},{"kind":"Pregunta","name":"Impuesto al carbono","note":"¿Qué proyectos recibieron recursos y cómo se comprobarán los beneficios ambientales?","next":"Pedir una relación de proyectos, montos ejercidos y resultados públicos.","status":"Para proponer","date":"","hour":"","end":"","place":"","id":"c5"}],"projects":[{"id":"p0","nombre":"Parques Vivos","objetivo":"Conocer y cuidar los parques de Colima."},{"id":"p1","nombre":"Residuos","objetivo":"Reducir residuos y aprovechar recursos."},{"id":"p2","nombre":"ecoUrbanidad","objetivo":"Explorar la ciudad desde la comunidad."},{"id":"p3","nombre":"Agua","objetivo":"Cuidar el agua y sus recorridos."},{"id":"p4","nombre":"Transición energética justa","objetivo":"Explorar alternativas energéticas justas."},{"id":"p5","nombre":"Volcanikas","objetivo":"Ecofeminismo, cuidados y cambio climático."}],"resources":[{"title":"El mapa de los sonidos","project":"p2","lesson":0,"kind":"Actividad educativa","description":"Dibuja lo que escuchas en tu entorno.","audience":"En familia o en grupo","credit":"Dillo"},{"title":"El viaje de la lluvia","project":"p3","lesson":1,"kind":"Actividad educativa","description":"Compara lo que pasa con el agua en dos superficies.","audience":"En familia o en grupo","credit":"Ola"},{"title":"Un árbol, muchas vidas","project":"p0","lesson":2,"kind":"Actividad educativa","description":"Descubre quién visita un árbol.","audience":"En familia o en grupo","credit":"Manchas"},{"title":"Una pausa a la sombra","project":"p5","lesson":3,"kind":"Actividad educativa","description":"Piensa cómo cuidar a tu grupo en días de calor.","audience":"En familia o en grupo","credit":"Lila"},{"title":"Una idea para el barrio","project":"general","lesson":4,"kind":"Actividad educativa","description":"Decidan qué mejorar en su comunidad.","audience":"En familia o en grupo","credit":"Chispa"}]}))
 const items=resources.filter(x=>x.approved).map(({title,description,credit,audience,kind,href,data,ext,project})=>({title,description,credit,audience,kind,href,data,ext,project}))
 base.council=civicRows.filter(x=>x.approved).map(({approved,...item})=>item);base.resources.push(...items)
 const tpl=datos?new TextDecoder().decode(Uint8Array.from(atob(datos.plantilla),x=>x.charCodeAt(0))):new TextDecoder().decode(Uint8Array.from(atob(''),x=>x.charCodeAt(0)))
 const html=tpl.replace('PUBLIC_DATA',()=>JSON.stringify(base).replaceAll('<','\\u003c'))
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}));a.download='Volcan-Vivo-Plataforma.html';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),15000)
}

const resources=[]
const canPublish=p=>(p.id==='general'&&isGeneral())||coord(p.id)||roles.some(r=>r.usuario===user&&r.proyecto===p.id&&r.rol==='edita')
const kinds=['Libro para colorear','Guía','Herramienta','Infografía','Juego','Video','Publicación','Otro']
const escapeText=v=>String(v||'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
function resourceBlock(items){
 if(!items.length)return ''
 return '<section><h2>Herramientas y materiales</h2>'+items.map(x=>'<div style="padding:20px 0;border-top:1px dashed"><small>'+escapeText(x.kind)+' · '+escapeText(x.audience)+'</small><h3>'+escapeText(x.title)+'</h3><p>'+escapeText(x.description)+'</p><p>'+escapeText(x.credit)+'</p><a target="_blank" rel="noopener noreferrer" '+(x.data?'download="material.'+x.ext+'" ':'')+'href="'+escapeText(x.data||x.href)+'">'+(x.data?'Descargar archivo':'Abrir recurso ↗')+'</a></div>').join('')+'</section>'
}
function library(p){
 const edit=p&&canPublish(p),general={id:'general',nombre:'Volcán Vivo · general'};const scopes=[...fixture.projects,general].filter(canPublish)
 add(root,'h2',p?'Materiales · '+p.nombre:'Saberes compartidos')
 if(!p&&scopes.length){
 const tools=section('Agregar a la biblioteca pública')
 const dest=choose(tools,'Asociar a',scopes.map(x=>[x.id,x.nombre]))
 button(tools,'＋ Subir archivo o herramienta',()=>materialForm(scopes.find(x=>x.id===dest.value)))
 add(tools,'p','Solo se exportan materiales aprobados. La web descargada es independiente de los borradores y del directorio. Cambios locales hasta recargar.')
 if(isGeneral())button(tools,'Descargar web pública actualizada',publishLibrary)
 }
 if(edit){
 add(root,'p','Cada material aprobado aparece aquí, en la página del proyecto y en Saberes compartidos. Las copias HTML anteriores no se actualizan solas.')
 button(root,'＋ Subir herramienta o material',()=>materialForm(p))
 }
 const filters=add(root,'div','','filters')
 const proj=p?null:choose(filters,'Proyecto',[['','Todos'],...fixture.projects.map(x=>[x.id,x.nombre]),['general','Volcán Vivo · general']])
 const type=choose(filters,'Tipo de material',[['','Todos'],...opts(kinds)])
 const query=input(filters,'Buscar por tema o título');query.required=false
 const list=add(root,'div')
 function paint(){
 list.replaceChildren()
 const items=resources.filter(x=>(!p||x.project===p.id)&&(!proj?.value||x.project===proj.value)&&(edit||x.approved||scopes.some(q=>q.id===x.project))&&(!type.value||x.kind===type.value)&&[x.title,x.description,x.audience,x.credit].join(' ').toLowerCase().includes(query.value.toLowerCase().trim()))
 if(!items.length)add(list,'p','No hay materiales para esta selección.')
 for(const item of items){
 const s=add(list,'section');add(s,'small',(fixture.projects.find(q=>q.id===item.project)||general).nombre+' · '+item.kind+' · '+item.audience)
 add(s,'h3',item.title);add(s,'p',item.description);add(s,'small',item.credit)
 const row=add(s,'div','','choices'),a=add(row,'a',item.data?'Descargar archivo':'Abrir recurso ↗')
 a.href=item.data||item.href;a.target='_blank';a.rel='noopener noreferrer';if(item.data)a.download='material.'+item.ext
 const owner=scopes.find(q=>q.id===item.project);if(owner){
 add(s,'strong',item.approved?'Visible en ambos espacios':'Borrador interno')
 button(row,'Editar',()=>materialForm(owner,item),'soft')
 if(owner.id==='general'?isGeneral():coord(owner.id)){
 button(row,item.approved?'Retirar de ambos espacios':'Aprobar para ambos espacios',async()=>{
 if(!item.approved&&!await vvPreguntarEnPagina('¿Confirmas que el contenido es público, cuentas con permiso para compartirlo y no contiene datos privados?','Sí, aprobar','Aprobar contenido'))return
 item.approved=!item.approved;paint()
 })
 }
 }
 }
 if(!p&&items.some(x=>x.approved))button(list,'Descargar catálogo de esta selección',()=>{
 const html='<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Saberes compartidos</title><style>'+publicCss+'</style><body style="--main:#173d35;--ink:white;--paper:#dfeec5;--text:#173d35"><article><h1>Saberes compartidos</h1></article><main>'+[...fixture.projects,general].map(pr=>{const set=items.filter(x=>x.approved&&x.project===pr.id);return set.length?'<header>'+escapeText(pr.nombre)+'</header>'+resourceBlock(set):''}).join('')+'</main></body></html>'
 download('Saberes-compartidos.html',html)
 })
 }
 if(proj)proj.onchange=paint;type.onchange=paint;query.oninput=paint;paint()
}
function materialForm(p,old){
 if(!canPublish(p))return
 const d=add(document.body,'dialog');d.onclose=()=>d.remove()
 const f=add(d,'form');add(f,'h2',old?'Editar material':'Nuevo material');add(f,'p',p.nombre)
 const title=input(f,'Título',old?.title),kind=choose(f,'Tipo',opts(kinds)),description=input(f,'Descripción',old?.description,'textarea'),audience=input(f,'Público',old?.audience||'Toda la comunidad'),credit=input(f,'Autoría y permiso de uso',old?.credit)
 kind.value=old?.kind||kinds[0]
 const mode=choose(f,'Origen',opts(['Archivo','Enlace HTTPS'])),file=input(f,'PDF, JPG, PNG o WebP · hasta 5 MB','','file'),url=input(f,'Enlace',old?.href,'url')
 file.accept='.pdf,.jpeg,.jpg,.png,.webp';mode.value=old?.href?'Enlace HTTPS':'Archivo'
 if(old?.data)add(f,'small','Si no eliges otro archivo, se conservará el anterior.')
 function sync(){file.disabled=file.parentNode.hidden=mode.value!=='Archivo';url.disabled=url.parentNode.hidden=!file.disabled;file.required=!old?.data}
 mode.onchange=sync;sync()
 add(f,'p','Guardar deja el material como borrador hasta que coordinación lo apruebe.')
 const save=add(f,'button','Guardar borrador');button(f,'Cancelar',()=>d.close(),'soft')
 f.onsubmit=async e=>{
 e.preventDefault();save.disabled=true
 try{
 const item={project:p.id,title:title.value.trim(),kind:kind.value,description:description.value.trim(),audience:audience.value.trim(),credit:credit.value.trim(),approved:false}
 if(!item.title||!item.credit||!item.description)throw Error()
 if(file.disabled){const link=new URL(url.value);if(link.protocol!=='https:'||link.username||link.password)throw Error();item.href=link.href}
 else if(file.files.length){
 const v=file.files[0];item.ext={'image/png':'png','image/webp':'webp','image/jpeg':'jpg','application/pdf':'pdf'}[v.type]
 if(!item.ext||!v.size||v.size>5242880)throw Error()
 item.data=await new Promise((ok,fail)=>{const reader=new FileReader();reader.onload=()=>ok(reader.result);reader.onerror=fail;reader.readAsDataURL(v)})
 }else{item.data=old.data;item.ext=old.ext}
 if(old)resources.splice(resources.indexOf(old),1,item);else resources.push(item)
 d.close();render()
 }catch{alert('Revisa el contenido, el formato del archivo o el enlace seguro.')}finally{save.disabled=false}
 }
 d.showModal()
}
function requestPage(p){
 const d=add(document.body,'dialog');d.onclose=()=>d.remove()
 const f=add(d,'form');add(f,'h2','Solicitar una página especial');add(f,'p',p.nombre)
 const title=input(f,'¿Qué página necesitan?'),goal=input(f,'Objetivo y público','', 'textarea'),features=input(f,'Funciones, secciones y requisitos de accesibilidad','','textarea'),reference=input(f,'Referencia pública (opcional)','','url'),date=input(f,'Fecha deseada (opcional)','','date')
 date.required=reference.required=false
 add(f,'p','Destino · volcanvivocolima@gmail.com. Revisa el correo y pulsa Enviar en tu aplicación. No adjuntes datos privados.')
 const row=add(f,'div','','choices')
 function message(){return [p.nombre,'Página solicitada: '+title.value,'Objetivo y público: '+goal.value,'Características: '+features.value,'Referencia: '+reference.value,'Fecha deseada: '+date.value].join('\n\n')}
 add(row,'button','Abrir correo para enviar')
 button(row,'Descargar solicitud',()=>{if(f.reportValidity())download('Solicitud.txt',message())},'soft')
 button(row,'Cerrar',()=>d.close(),'soft')
 f.onsubmit=e=>{e.preventDefault();location.href='mailto:volcanvivocolima@gmail.com?subject='+encodeURIComponent('Página especial · '+p.nombre)+'&body='+encodeURIComponent(message())}
 d.showModal()
}

// El panel abre primero la página de inicio de sesión (al final de acceso.js); la cartografía sigue igual.
if(demo&&mapOnly){user='ciudad';view='Cartografía';perform(load)}
// Con el acceso nuevo (acceso.js) este formulario anterior no se usa: su recarga a los 10 minutos sacaba a quien editaba.
else if(!demo){
 el('mode').textContent='CUENTA PRIVADA';if(mapOnly)el('heading').textContent='Cartografía viva'
 const form=add(root,'form');add(form,'h2',mapOnly?'Entrar para aportar datos':'Entrar al equipo')
 const email=input(form,'Correo','','email'),password=input(form,'Contraseña','','password')
 password.autocomplete='current-password';add(form,'button','Entrar')
 form.onsubmit=e=>{e.preventDefault();perform(async()=>{
 const auth=await result(client.auth.signInWithPassword({email:email.value.trim(),password:password.value}))
 password.value='';user=auth.user.id;view='Mis proyectos';await load()
 })}
 const reset=()=>{clearTimeout(timer);timer=setTimeout(()=>location.reload(),600000)}
 for(const e of ['keydown','pointerdown','wheel'])document.addEventListener(e,reset)
 reset()
}
async function vvEquipoAdmin(){
 const root=document.getElementById('screen'),client=window.__vvEditorClient,auth=window.__vvEditorAuthorized;
 if(!root||!client||auth?.rol!=='admin'){if(root){root.replaceChildren();const p=document.createElement('p');p.textContent='Esta sección requiere acceso de administración.';root.append(p)}return}
 root.replaceChildren();
 const style=document.createElement('style');
 style.textContent='.vv-org{max-width:1180px;margin:0 auto;padding:24px;color:#20352d}.vv-org-head,.vv-org-tabs,.vv-org-row,.vv-org-actions{display:flex;gap:12px;align-items:center;flex-wrap:wrap}.vv-org-head{justify-content:space-between}.vv-org-tabs{margin:18px 0;border-bottom:1px solid #d7e2da;padding-bottom:12px}.vv-org button{border:1px solid #b7c8bd;border-radius:9px;padding:9px 13px;background:#fff;color:#214a3b;cursor:pointer}.vv-org button.primary{background:#1d6048;color:#fff;border-color:#1d6048}.vv-org button.danger{color:#a33333}.vv-org button.active{background:#dcebe2}.vv-org-card{background:#fff;border:1px solid #dbe5de;border-radius:14px;padding:16px;margin:12px 0}.vv-org-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px}.vv-org label{display:grid;gap:5px;font-size:14px}.vv-org input,.vv-org select,.vv-org textarea{box-sizing:border-box;width:100%;padding:10px;border:1px solid #bdcbc2;border-radius:8px;background:#fff;color:#20352d}.vv-org textarea{min-height:64px}.vv-org small,.vv-org .muted{color:#5e7166}.vv-org .pill{display:inline-block;background:#edf4ef;border-radius:99px;padding:4px 9px;font-size:12px}.vv-org .check{display:flex;align-items:center;gap:8px}.vv-org .check input{width:auto}.vv-org h2{margin:6px 0}.vv-org h3{margin:0 0 10px}.vv-org .empty{padding:18px;border:1px dashed #b7c8bd;border-radius:12px;color:#5e7166}.vv-temp-dialog{width:min(680px,calc(100vw - 32px));border:1px solid #b7c8bd;border-radius:16px;padding:24px;color:#20352d}.vv-temp-dialog::backdrop{background:rgba(20,45,35,.55)}.vv-temp-dialog label{display:grid;gap:6px;margin:14px 0;font-size:14px}.vv-temp-dialog input,.vv-temp-dialog textarea{box-sizing:border-box;width:100%;padding:11px;border:1px solid #bdcbc2;border-radius:8px;background:#fff;color:#20352d}.vv-temp-dialog textarea{min-height:300px;line-height:1.45}.vv-temp-dialog button{border:1px solid #b7c8bd;border-radius:9px;padding:9px 13px;background:#fff;color:#214a3b;cursor:pointer}.vv-temp-dialog button.primary{background:#1d6048;color:#fff;border-color:#1d6048}.vv-temp-dialog button:disabled{opacity:.45;cursor:not-allowed}.vv-temp-actions{display:flex;gap:12px;align-items:center;flex-wrap:wrap}.vv-temp-check{display:flex!important;grid-template-columns:auto 1fr;align-items:center}.vv-temp-check input{width:auto}.vv-temp-warning{background:#fff4d6;border:1px solid #e4c46a;border-radius:10px;padding:12px}';
 root.append(style);
 const app=document.createElement('div');app.className='vv-org';root.append(app);
 const el=(tag,txt='',cls='')=>{const n=document.createElement(tag);if(txt!==null)n.textContent=txt;if(cls)n.className=cls;return n};
 const btn=(parent,label,fn,cls='')=>{const b=el('button',label,cls);b.type='button';b.addEventListener('click',fn);parent.append(b);return b};
 const field=(parent,label,type='text',value='')=>{const l=el('label',label),i=el(type==='textarea'?'textarea':'input');if(type!=='textarea')i.type=type;i.value=value??'';l.append(i);parent.append(l);return i};
 const select=(parent,label,options,value)=>{const l=el('label',label),s=el('select');for(const [v,t] of options){const o=el('option',t);o.value=v;s.append(o)}if(value!==undefined)s.value=value;l.append(s);parent.append(l);return s};
 const check=(parent,label,checked)=>{const l=el('label',label,'check'),i=el('input');i.type='checkbox';i.checked=!!checked;l.prepend(i);parent.append(l);return i};
 const header=el('div',null,'vv-org-head'),title=el('div');title.append(el('h2','Equipo y permisos'),el('p','Administra la estructura del colectivo y los roles de cada proyecto. Los accesos técnicos se mantienen separados.','muted'));header.append(title);btn(header,'Volver al editor',()=>{destroyVisualEditor();editorVisual()},'');btn(header,'Actualizar',()=>load());app.append(header);
 const tabs=el('div',null,'vv-org-tabs'),body=el('div');app.append(tabs,body);
 let people=[],projects=[],assignments=[],catalog=[],special=[],platforms=[],platformAccess=[],accountPrep=[];
 let active='equipo';
 async function load(){
  try{
   const [a,b,c,d,e,f,g,h,accesos]=await Promise.all([
    client.from('vv_equipo').select('id,nombre,nombre_completo,area,estado,auth_user_id,es_coordinacion_general,es_cofundador').order('nombre'),
    client.from('vv_proyectos_equipo').select('*').order('nombre'),
    client.from('vv_asignaciones_proyecto').select('*,persona:vv_equipo(id,nombre),proyecto:vv_proyectos_equipo(id,nombre,slug)').order('creado'),
    client.from('vv_permisos_catalogo').select('*').order('nombre'),
    client.from('vv_permisos_asignados').select('*,persona:vv_equipo(id,nombre),permiso:vv_permisos_catalogo(codigo,nombre)'),
    client.from('vv_plataformas_catalogo').select('*').order('nombre'),
    client.from('vv_accesos_plataforma').select('*,persona:vv_equipo(id,nombre),plataforma:vv_plataformas_catalogo(codigo,nombre)'),
    client.from('vv_cuentas_preparacion').select('*'),client.rpc('vv_estado_cuentas_equipo',{p_proyecto:null})
   ]);
   for(const r of [a,b,c,d,e,f,g,h])if(r.error)throw r.error;
   [people,projects,assignments,catalog,special,platforms,platformAccess,accountPrep]=[a.data,b.data,c.data.map(vvAsignacionEquipo),d.data,e.data,f.data,g.data,h.data];
   const ultimos=new Map((accesos.data||[]).map(x=>[x.persona_id,x.ultimo_acceso_en]))
   for(const p of people)p.ultimo_acceso_en=ultimos.get(p.id)
   if(accesos.error)await vvAvisarEnPagina('Últimos accesos no disponibles. '+accesos.error.message)
   render();
  }catch(err){body.replaceChildren(el('p','No se pudo cargar la información. Comprueba la sesión y los permisos.','empty'));console.error('vvEquipoAdmin',err)}
 }
 function tab(name,label){btn(tabs,label,()=>{active=name;render()},active===name?'active':'')}
 function render(){
  tabs.replaceChildren();body.replaceChildren();
  tab('equipo','Equipo');tab('proyectos','Roles por proyecto');tab('especiales','Permisos especiales');tab('plataformas','Accesos técnicos');tab('cuentas','Preparar cuentas');
  if(active==='equipo')renderPeople();
  if(active==='proyectos')renderAssignments();
  if(active==='especiales')renderSpecial();
  if(active==='plataformas')renderPlatforms();
  if(active==='cuentas')renderAccounts();
 }
 function renderPeople(){
  body.append(el('h3','Integrantes'),el('p','Los datos del equipo se guardan en la base privada del panel. No se publican en el sitio.','muted'));
  const form=el('form',null,'vv-org-card'),grid=el('div',null,'vv-org-grid');
  const name=field(grid,'Nombre para mostrar'),full=field(grid,'Nombre completo (opcional)'),area=field(grid,'Área o responsabilidad');
  const general=check(grid,'Forma parte de la Co-coordinación',false),founder=check(grid,'Cofundadora o cofundador',false);
  form.append(el('h3','Agregar integrante'),grid);btn(form,'Agregar integrante',async()=>{if(!name.value.trim()){name.focus();return}try{const {error}=await client.from('vv_equipo').insert({nombre:name.value.trim(),nombre_completo:full.value.trim()||null,area:area.value.trim()||null,es_coordinacion_general:general.checked,es_cofundador:founder.checked});if(error)throw error;await load()}catch(e){await vvAvisarEnPagina('No se pudo guardar el integrante. Revisa los datos.'+vvErrorReal(e),'No se guardó');console.error(e)}},'primary');body.append(form);
  if(!people.length){body.append(el('p','Todavía no hay integrantes registrados.','empty'));return}
  for(const p of people){
   const card=el('section',null,'vv-org-card'),grid=el('div',null,'vv-org-grid');
   const n=field(grid,'Nombre', 'text',p.nombre),f=field(grid,'Nombre completo','text',p.nombre_completo||''),a=field(grid,'Área','text',p.area||'');
   const g=check(grid,'Co-coordinación',p.es_coordinacion_general),co=check(grid,'Cofundadora o cofundador',p.es_cofundador);
   const status=select(grid,'Estado',[['activo','Activo'],['inactivo','Inactivo']],p.estado);
   const prep=accountPrep.find(x=>x.persona_id===p.id);
   const account=el('p',p.auth_user_id?'Cuenta vinculada':prep?.estado==='lista_para_invitar'?'Cuenta preparada · acceso aún no creado':prep?'Correo por confirmar':'Sin vinculación confirmada','muted');
   card.append(el('h3',p.nombre),grid,account);
   const actions=el('div',null,'vv-org-actions');
   btn(actions,'Guardar cambios',async()=>{if(!n.value.trim())return;try{const {error}=await client.from('vv_equipo').update({nombre:n.value.trim(),nombre_completo:f.value.trim()||null,area:a.value.trim()||null,es_coordinacion_general:g.checked,es_cofundador:co.checked,estado:status.value}).eq('id',p.id);if(error)throw error;await load()}catch(e){await vvAvisarEnPagina('No se pudieron guardar los cambios.'+vvErrorReal(e),'No se guardó');console.error(e)}},'primary');
   card.append(actions);body.append(card);
  }
 }

 async function vvErrorFuncion(error,data){
  if(data?.error)return data.error;
  try{const body=await error?.context?.clone?.().json();if(body?.error)return body.error}catch{}
  return 'No se pudo crear el acceso. Revisa la conexión y vuelve a intentarlo.';
 }
 function vvMensajeAcceso(person,email,password){
  return 'Hola '+person.nombre+'\n\n'+
  'He estado trabajando en una página y un panel para Volcán Vivo. La idea es que en el panel podamos organizarnos con los proyectos, las tareas, los documentos y el equipo, y que cada proyecto tenga su propia página web que pueda modificar.\n\n'+
  'Ya te creé tu acceso para que lo pruebes y me digas cómo te sientes usándolo, qué te funciona y qué no. Yo voy anotando los ajustes.\n\n'+
  'Entra a https://volcanvivo.codeberg.page/equipo/\n'+
  'Tu correo de acceso es '+email+'\n'+
  'Tu contraseña temporal es '+password+'\n\n'+
  'Al entrar te va a pedir crear tu propia contraseña. Hazlo luego luego y no compartas la temporal. Por lo pronto revisa si ves tus proyectos y si puedes crear o editar la página web de tu proyecto en borrador, sin publicar todavía.\n\n'+
  'Si algo se atora, me mandas captura porfa. Gracias.';
 }
 function vvMostrarAccesoTemporal(person,email,password){
  let message=vvMensajeAcceso(person,email,password);
  const dialog=el('dialog',null,'vv-temp-dialog');
  dialog.setAttribute('aria-labelledby','vv-temp-title');
  const title=el('h3','Acceso creado para '+person.nombre);title.id='vv-temp-title';
  dialog.append(title,el('p','Esta contraseña temporal se muestra una sola vez. Copia el mensaje completo y envíalo por mensaje directo. El correo de respaldo debe ir sin la contraseña.','vv-temp-warning'));
  const passwordLabel=el('label','Contraseña temporal'),passwordField=el('input');
  passwordField.value=password;passwordField.readOnly=true;passwordField.autocomplete='off';passwordField.setAttribute('aria-label','Contraseña temporal');
  passwordLabel.append(passwordField);dialog.append(passwordLabel);
  const messageLabel=el('label','Mensaje listo para enviar'),messageField=el('textarea');
  messageField.value=message;messageField.readOnly=true;messageField.setAttribute('aria-label','Mensaje listo para enviar');
  messageLabel.append(messageField);dialog.append(messageLabel);
  const copiedLabel=el('label','Ya copié el mensaje completo','vv-temp-check'),copied=el('input');
  copied.type='checkbox';copiedLabel.prepend(copied);dialog.append(copiedLabel);
  const status=el('p','','muted');status.setAttribute('role','status');dialog.append(status);
  const actions=el('div',null,'vv-temp-actions');
  const copyButton=btn(actions,'Copiar mensaje completo',async()=>{
   try{
    if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(message);
    else{messageField.focus();messageField.select();if(!document.execCommand('copy'))throw new Error('copy')}
    copied.checked=true;closeButton.disabled=false;status.textContent='Mensaje copiado. Ya puedes enviarlo por mensaje directo.';
   }catch{messageField.focus();messageField.select();status.textContent='No se pudo copiar automáticamente. El mensaje quedó seleccionado para copiarlo manualmente.'}
  },'primary');
  const closeButton=btn(actions,'Cerrar y borrar de esta ventana',()=>dialog.close(),'');
  closeButton.disabled=true;
  copied.addEventListener('change',()=>{closeButton.disabled=!copied.checked});
  dialog.append(actions,el('p','No guardes esta contraseña en una hoja ni en notas. Al cerrar, esta ventana la borra de la pantalla y el panel no podrá mostrarla otra vez.','muted'));
  dialog.addEventListener('cancel',event=>{if(!copied.checked)event.preventDefault()});
  dialog.addEventListener('close',()=>{
   passwordField.value='';messageField.value='';message='';password='';dialog.remove();load();
  },{once:true});
  document.body.append(dialog);dialog.showModal();copyButton.focus();
 }
 async function vvCrearAccesoTemporal(person,prep,button){
  const email=String(prep.correo||'').trim().toLowerCase();
  if(!email){await vvAvisarEnPagina('Primero guarda el correo confirmado.');return}
  const accepted=await vvPreguntarEnPagina('Crear el acceso de '+person.nombre+' con el correo '+email+'.\n\nEl panel generará una contraseña temporal y la mostrará una sola vez. No se enviará por correo automáticamente y no debe anotarse en una hoja. Al entrar, la persona tendrá que crear su propia contraseña.\n\n¿Crear el acceso ahora?','Sí, crear acceso','Crear acceso del equipo');
  if(!accepted)return;
  button.disabled=true;const original=button.textContent;button.textContent='Creando acceso…';
  try{
   const {data,error}=await client.functions.invoke('vv-invitar-integrante',{body:{person_id:person.id,email,mode:'temporary_password'}});
   if(error||!data?.ok)throw new Error(await vvErrorFuncion(error,data));
   if(data.created&&data.temporary_password){vvMostrarAccesoTemporal(person,data.email||email,data.temporary_password);return}
   await vvAvisarEnPagina(data.message||'La cuenta ya estaba vinculada. No se creó otra contraseña.');await load();
  }catch(error){await vvAvisarEnPagina('No se pudo crear el acceso.'+vvErrorReal(error),'No se guardó');console.error('vvCrearAccesoTemporal',error)}
  finally{button.disabled=false;button.textContent=original}
 }
 function renderAccounts(){
  body.append(el('h3','Preparación de cuentas'),el('p','Aquí confirmamos los correos y administración puede crear cada acceso con una contraseña temporal. La contraseña se muestra una sola vez y no se guarda en el panel ni en hojas. El correo de respaldo se envía aparte y sin la contraseña.','muted'));
  const summary=el('section',null,'vv-org-card');
  const linked=people.filter(p=>p.auth_user_id).length,ready=accountPrep.filter(x=>x.estado==='lista_para_invitar'&&!people.find(p=>p.id===x.persona_id)?.auth_user_id).length,pending=accountPrep.filter(x=>x.estado==='pendiente_confirmacion').length;
  const entraron=people.filter(p=>p.ultimo_acceso_en).length;
  summary.append(el('h3','Estado general'),el('p',people.length+' integrantes · '+linked+' cuentas vinculadas · '+entraron+' ya entraron · '+ready+' listas para crear acceso · '+pending+' por confirmar correo'),el('p','La cuenta general de Volcán Vivo es solo de administración. Cada coordinación y cada integrante entra con su cuenta personal, para cuidar la privacidad, su avance propio y los permisos por proyecto. No compartas la contraseña de la cuenta general.','muted'));
  body.append(summary);
  for(const p of people){
   const prep=accountPrep.find(x=>x.persona_id===p.id),card=el('section',null,'vv-org-card'),grid=el('div',null,'vv-org-grid');
   card.append(el('h3',p.nombre));
   if(p.auth_user_id){card.append(el('p',p.ultimo_acceso_en?'Cuenta vinculada · Último acceso, '+new Date(p.ultimo_acceso_en).toLocaleString('es-MX',{day:'2-digit',month:'2-digit',year:'numeric',hour:'numeric',minute:'2-digit'}):'Cuenta vinculada · Todavía no consta su primer acceso en el panel','muted'));body.append(card);continue}
   if(p.estado!=='activo'){card.append(el('p','El integrante está inactivo. Actívalo en la pestaña Equipo antes de preparar su cuenta.','muted'));body.append(card);continue}
   if(!prep){
    card.append(el('p','Sin registro de preparación. Esto no confirma si ya existe una cuenta de acceso. Habrá que verificarlo antes de crear el acceso.','muted'));
    btn(card,'Iniciar preparación',async()=>{const {error}=await client.from('vv_cuentas_preparacion').insert({persona_id:p.id,estado:'pendiente_confirmacion'});if(error){await vvAvisarEnPagina('No se pudo iniciar la preparación.'+vvErrorReal(error),'No se guardó');console.error(error);return}await load()},'primary');
   }else{
    card.append(el('p',prep.estado==='lista_para_invitar'?'Lista para crear acceso. El correo está confirmado y todavía no se crea la cuenta.':'Correo pendiente de confirmación.','muted'));
    const email=field(grid,'Correo electrónico confirmado', 'email',prep.correo||'');email.autocomplete='email';email.placeholder='persona@ejemplo.com';
    const confirmed=check(grid,'Confirmo que la persona me indicó directamente que este correo es suyo.',prep.estado==='lista_para_invitar');
    card.append(grid);
    btn(card,prep.estado==='lista_para_invitar'?'Actualizar correo confirmado':'Guardar correo confirmado',async()=>{
     const value=email.value.trim().toLowerCase();
     const at=value.indexOf('@'),dot=value.lastIndexOf('.');if(at<1||dot<at+2||dot===value.length-1){email.focus();await vvAvisarEnPagina('Escribe un correo válido.');return}
     if(!confirmed.checked){await vvAvisarEnPagina('Antes de guardar, confirma que la persona te indicó directamente que este correo le pertenece.');return}
     const payload={estado:'lista_para_invitar',correo:value,correo_confirmado_en:new Date().toISOString(),correo_confirmado_por:auth.user.id};
     const {error}=await client.from('vv_cuentas_preparacion').update(payload).eq('persona_id',p.id);
     if(error){await vvAvisarEnPagina('No se pudo guardar el correo confirmado.'+vvErrorReal(error),'No se guardó');console.error(error);return}
     await load();
    },'primary');
    if(prep.estado==='lista_para_invitar'){
     const actions=el('div',null,'vv-org-actions');
     const createButton=btn(actions,'Crear acceso con contraseña temporal',()=>vvCrearAccesoTemporal(p,prep,createButton),'primary');
     card.append(actions);
    }
    if(prep.estado==='lista_para_invitar')btn(card,'Volver a pendiente de confirmación',async()=>{
     if(!await vvPreguntarEnPagina('Se borrará el correo guardado y la cuenta volverá a quedar pendiente. No se enviará ningún correo.','Sí, volver a pendiente','Confirmar cambio'))return;
     const {error}=await client.from('vv_cuentas_preparacion').update({estado:'pendiente_confirmacion',correo:null,correo_confirmado_en:null,correo_confirmado_por:null}).eq('persona_id',p.id);
     if(error){await vvAvisarEnPagina('No se pudo actualizar el estado.'+vvErrorReal(error),'No se guardó');return}await load();
    },'');
   }
   body.append(card);
  }
  body.append(el('p','Crea un acceso a la vez y copia el mensaje antes de cerrar la ventana. No anotes la contraseña temporal en una hoja. Si se pierde antes del primer ingreso, administración tendrá que generar un restablecimiento seguro.','muted'));
 }
 function renderAssignments(){
  body.append(el('h3','Asignaciones por proyecto'),el('p','Una persona puede tener roles diferentes en proyectos distintos. El rol no se hereda de un proyecto a otro.','muted'));

  for(const p of projects){const rows=assignments.filter(x=>x.proyecto_id===p.id),card=el('section',null,'vv-org-card');card.append(el('h3',p.nombre));btn(card,'Agregar integrante',()=>vvEditarRol(p,null,load),'primary');if(!rows.length)card.append(el('p','Sin asignaciones registradas.','muted'));for(const original of rows){const r=vvAsignacionEquipo(original);const line=el('div',null,'vv-org-row');line.append(el('span',(r.persona?.nombre||'Integrante')+' · '+({coordinacion:'Coordinación',edicion:'Edición',colaboracion:'Colaboración',voluntariado:'Voluntariado'}[r.rol]||r.rol)+(vvDetalleRol(r.detalle)?' · '+vvDetalleRol(r.detalle):'')));if(vvPuedeEditarRol(p.id,r))btn(line,'Editar rol',()=>vvEditarRol(p,r,load),'primary');btn(line,'Retirar',async()=>{if(!await vvPreguntarEnPagina('¿Retirar '+r.rol+' de '+(r.persona?.nombre||'integrante')+' en '+p.nombre+'?','Sí, retirar','Retirar rol'))return;const {error}=await client.from('vv_asignaciones_proyecto').delete().eq('id',r.id);if(error){await vvAvisarEnPagina('No se pudo retirar el rol.'+vvErrorReal(error),'No se guardó');return}assignments=assignments.filter(x=>x.id!==r.id);render()},'danger');card.append(line)}body.append(card)}
 }
 function renderSpecial(){
  body.append(el('h3','Permisos especiales'),el('p','Estos permisos son independientes de la coordinación general y de los roles por proyecto.','muted'));
  const form=el('section',null,'vv-org-card'),grid=el('div',null,'vv-org-grid');
  const perm=select(grid,'Permiso',catalog.map(p=>[p.codigo,p.nombre]));
  const person=select(grid,'Asignar a',people.filter(p=>p.estado==='activo').map(p=>[p.id,p.nombre]));
  const detail=field(grid,'Alcance o nota (opcional)','textarea');
  form.append(el('h3','Asignar permiso'),grid);
  btn(form,'Guardar permiso',async()=>{if(!perm.value||!person.value)return;try{const {error}=await client.from('vv_permisos_asignados').upsert({permiso_codigo:perm.value,persona_id:person.value,detalle:detail.value.trim()||null},{onConflict:'permiso_codigo,persona_id'});if(error)throw error;await load()}catch(e){await vvAvisarEnPagina('No se pudo guardar el permiso.'+vvErrorReal(e),'No se guardó');console.error(e)}},'primary');body.append(form);
  for(const p of catalog){const rows=special.filter(x=>x.permiso_codigo===p.codigo),card=el('section',null,'vv-org-card');card.append(el('h3',p.nombre),el('p',p.descripcion,'muted'));card.append(el('span',p.estado==='por_definir'?'Responsable por definir':'Permiso activo','pill'));if(rows.length){for(const r of rows){const line=el('div',null,'vv-org-row');line.append(el('span',(r.persona?.nombre||'Integrante')+(r.detalle?' · '+r.detalle:'')));btn(line,'Retirar',async()=>{if(!await vvPreguntarEnPagina('¿Retirar este permiso de '+(r.persona?.nombre||'integrante')+'?','Sí, retirar','Retirar permiso'))return;const {error}=await client.from('vv_permisos_asignados').delete().eq('id',r.id);if(error){await vvAvisarEnPagina('No se pudo retirar el permiso.'+vvErrorReal(error),'No se guardó');return}await load()},'danger');card.append(line)}}else card.append(el('p','Sin responsables asignados.','muted'));body.append(card)}
 }

 function renderPlatforms(){
  body.append(el('h3','Accesos técnicos por plataforma'),el('p','Estos accesos se administran por separado de la coordinación general y de los roles de los proyectos. No se asignan automáticamente por ser coordinador.','muted'));
  const form=el('section',null,'vv-org-card'),grid=el('div',null,'vv-org-grid');
  const platform=select(grid,'Plataforma',platforms.map(p=>[p.codigo,p.nombre]));
  const person=select(grid,'Persona autorizada',people.filter(p=>p.estado==='activo').map(p=>[p.id,p.nombre]));
  const level=select(grid,'Nivel de acceso',[['administracion','Administración'],['desarrollo','Desarrollo'],['edicion','Edición'],['consulta','Consulta'],['despliegue','Despliegue'],['colaboracion','Colaboración']]);
  const scope=field(grid,'Alcance o restricciones','textarea');
  form.append(el('h3','Registrar acceso técnico'),grid);
  btn(form,'Guardar acceso',async()=>{if(!platform.value||!person.value)return;try{const {error}=await client.from('vv_accesos_plataforma').upsert({plataforma_codigo:platform.value,persona_id:person.value,nivel:level.value,alcance:scope.value.trim()||null},{onConflict:'plataforma_codigo,persona_id'});if(error)throw error;await load()}catch(e){await vvAvisarEnPagina('No se pudo guardar el acceso técnico.'+vvErrorReal(e),'No se guardó');console.error(e)}},'primary');body.append(form);
  for(const p of platforms){const rows=platformAccess.filter(x=>x.plataforma_codigo===p.codigo),card=el('section',null,'vv-org-card');card.append(el('h3',p.nombre),el('p',p.descripcion,'muted'));if(!rows.length)card.append(el('p','Sin personas autorizadas registradas.','muted'));for(const r of rows){const line=el('div',null,'vv-org-row');line.append(el('span',(r.persona?.nombre||'Integrante')+' · '+({administracion:'Administración',desarrollo:'Desarrollo',edicion:'Edición',consulta:'Consulta',despliegue:'Despliegue',colaboracion:'Colaboración'}[r.nivel]||r.nivel)+(r.alcance?' · '+r.alcance:'')));btn(line,'Retirar',async()=>{if(!await vvPreguntarEnPagina('¿Retirar este acceso a la plataforma?','Sí, retirar','Retirar acceso'))return;const {error}=await client.from('vv_accesos_plataforma').delete().eq('id',r.id);if(error){await vvAvisarEnPagina('No se pudo retirar el acceso.'+vvErrorReal(error),'No se guardó');return}await load()},'danger');card.append(line)}body.append(card)}
 }

 load();
}

async function vvEquipoAmbito(){
 const root=document.getElementById('screen'),client=window.__vvEditorClient,auth=window.__vvEditorAuthorized;
 if(!root||!client||!auth||!['general','proyecto'].includes(auth.rol)){if(root){root.replaceChildren();const p=document.createElement('p');p.textContent='Esta sección requiere permisos de coordinación.';root.append(p)}return}
 root.replaceChildren();
 const style=document.createElement('style');
 style.textContent='.vv-team{max-width:1100px;margin:0 auto;padding:24px;color:#20352d}.vv-team-head,.vv-team-row,.vv-team-form{display:flex;gap:12px;align-items:center;flex-wrap:wrap}.vv-team-head{justify-content:space-between}.vv-team-card{background:#fff;border:1px solid #dbe5de;border-radius:14px;padding:16px;margin:14px 0}.vv-team-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px}.vv-team label{display:grid;gap:5px;font-size:14px}.vv-team input,.vv-team select,.vv-team textarea{box-sizing:border-box;width:100%;padding:10px;border:1px solid #bdcbc2;border-radius:8px;background:#fff;color:#20352d}.vv-team button{border:1px solid #b7c8bd;border-radius:9px;padding:9px 13px;background:#fff;color:#214a3b;cursor:pointer}.vv-team button.primary{background:#1d6048;color:white;border-color:#1d6048}.vv-team button.danger{color:#a33333}.vv-team .muted{color:#5e7166}.vv-team .line{padding:10px 0;border-top:1px solid #edf1ed;justify-content:space-between}';
 root.append(style);
 const app=document.createElement('div');app.className='vv-team';root.append(app);
 const el=(tag,txt='',cls='')=>{const n=document.createElement(tag);if(txt!==null)n.textContent=txt;if(cls)n.className=cls;return n};
 const btn=(parent,label,fn,cls='')=>{const b=el('button',label,cls);b.type='button';b.addEventListener('click',fn);parent.append(b);return b};
 const field=(parent,label,value='')=>{const l=el('label',label),i=el('textarea');i.value=value||'';l.append(i);parent.append(l);return i};
 const select=(parent,label,options)=>{const l=el('label',label),s=el('select');for(const [v,t] of options){const o=el('option',t);o.value=v;s.append(o)}l.append(s);parent.append(l);return s};
 const header=el('div',null,'vv-team-head');header.append(el('h2','Mi equipo de proyecto'),el('p','Agrega integrantes o cambia su rol en cada proyecto que coordinas.'));btn(header,'Volver al panel',()=>window.__vvAccesoReal?vvNav30.casa():editorVisual());app.append(header)
 const content=el('div');app.append(content);
 async function load(){
  content.replaceChildren();
  try{
   const ids=vvProyectosCoordinados(),general=!!vvAccesoPersona?.es_coordinacion_general
   if(!general&&!ids.length){content.append(el('p','No tienes proyectos para administrar.','muted'));return}
   let consulta=client.from('vv_proyectos_equipo').select('id,nombre,slug')
   if(!general)consulta=consulta.in('id',ids)
   const r=await consulta.order('nombre');if(r.error)throw r.error
   const projects=r.data||[]
   if(!projects.length){content.append(el('p','No hay proyectos disponibles para administrar.','muted'));return}
   for(const project of projects){
    const local=ids.includes(project.id)
    let miembros=client.from('vv_asignaciones_proyecto').select('id,proyecto_id,persona_id,rol,detalle,vence,persona:vv_equipo(id,nombre)').eq('proyecto_id',project.id)
    if(!local)miembros=miembros.in('rol',['coordina','coordinacion'])
    const team=await miembros.order('rol')
    if(team.error)throw team.error

    const card=el('section',null,'vv-team-card');card.append(el('h3',project.nombre));
    if(local)btn(card,'Agregar integrante',()=>vvEditarRol(project,null,load),'primary')

    if(local){
    const cuentas=el('div');card.append(el('h4','Acceso de su equipo'),cuentas);
    client.rpc('vv_estado_cuentas_equipo',{p_proyecto:project.id}).then(({data,error})=>{
     if(!cuentas.isConnected)return;
     if(error){cuentas.append(el('p','Falta aplicar la migración de cuentas para ver quién ya entró.','muted'));return}
     const vistos=new Map();for(const x of data||[])if(!vistos.has(x.persona_id))vistos.set(x.persona_id,x);
     if(!vistos.size){cuentas.append(el('p','Todavía no hay equipo asignado.','muted'));return}
     for(const x of vistos.values()){
      const linea=el('div',null,'vv-team-row line');
      linea.append(el('span',x.nombre),el('span',x.ultimo_acceso_en?'Último acceso, '+new Date(x.ultimo_acceso_en).toLocaleString('es-MX',{day:'2-digit',month:'2-digit',year:'numeric',hour:'numeric',minute:'2-digit'}):x.cuenta_vinculada?'Cuenta creada, todavía no entra':x.estado_preparacion==='lista_para_invitar'?'Correo confirmado, acceso por crear':'Sin cuenta todavía','muted'));
      cuentas.append(linea);
     }
    },()=>{});
    }else card.append(el('p','Solo puedes cambiar o retirar a otras coordinaciones.','muted'))
    const visible=(team.data||[]).map(vvAsignacionEquipo)
    if(!visible.length)card.append(el('p','Todavía no hay personas asignadas.','muted'));
    for(const row of visible){
     const line=el('div',null,'vv-team-row line'),label=el('span',(row.persona?.nombre||'Integrante')+' · '+({coordinacion:'Coordinación',edicion:'Edición',colaboracion:'Colaboración',voluntariado:'Voluntariado'}[row.rol]||row.rol)+(vvDetalleRol(row.detalle)?' · '+vvDetalleRol(row.detalle):''));line.append(label);
     if(vvPuedeEditarRol(project.id,row))btn(line,'Editar rol',()=>vvEditarRol(project,row,load),'primary')
     const canRemove=row.persona_id!==vvAccesoPersona?.id&&(row.rol==='coordinacion'?general:local);
     if(canRemove)btn(line,'Retirar',async()=>{
      if(!await vvPreguntarEnPagina('¿Retirar ' +row.rol+ ' de '+(row.persona?.nombre||'la persona')+' en '+project.nombre+'?','Sí, retirar','Retirar rol'))return;
      try{const {error}=await client.from('vv_asignaciones_proyecto').delete().eq('id',row.id).eq('proyecto_id',project.id).eq('rol',row.rolOriginal||row.rol).select('id').single();if(error)throw error;await load()}catch(error){await vvAvisarEnPagina('No se pudo retirar el rol.'+vvErrorReal(error),'No se guardó');console.error(error)}
     },'danger');
     card.append(line);
    }
    content.append(card);
   }
   content.append(el('p','El directorio reúne a integrantes que ya tienen un perfil en el colectivo.','muted'))
  }catch(error){content.replaceChildren(el('p','No se pudo cargar el equipo de tus proyectos. Comprueba tu sesión y los permisos.','muted'));console.error('vvEquipoAmbito',error)}
 }
 await load();
}


async function vvEquipoEspeciales(){
 const root=document.getElementById('screen'),client=window.__vvEditorClient,auth=window.__vvEditorAuthorized;
 if(!root||!client||auth?.rol!=='general'){if(root){root.replaceChildren();const p=document.createElement('p');p.textContent='Esta sección requiere Co-coordinación.';root.append(p)}return}
 root.replaceChildren();
 const style=document.createElement('style');
 style.textContent='.vv-special{max-width:1100px;margin:0 auto;padding:24px;color:#20352d}.vv-special-head,.vv-special-row,.vv-special-actions{display:flex;gap:12px;align-items:center;flex-wrap:wrap}.vv-special-head{justify-content:space-between}.vv-special-card{background:#fff;border:1px solid #dbe5de;border-radius:14px;padding:16px;margin:14px 0}.vv-special-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px}.vv-special label{display:grid;gap:5px;font-size:14px}.vv-special input,.vv-special select,.vv-special textarea{box-sizing:border-box;width:100%;padding:10px;border:1px solid #bdcbc2;border-radius:8px;background:#fff;color:#20352d}.vv-special button{border:1px solid #b7c8bd;border-radius:9px;padding:9px 13px;background:#fff;color:#214a3b;cursor:pointer}.vv-special button.primary{background:#1d6048;color:#fff;border-color:#1d6048}.vv-special button.danger{color:#a33333}.vv-special .muted{color:#5e7166}.vv-special .line{padding:10px 0;border-top:1px solid #edf1ed;justify-content:space-between}';
 root.append(style);
 const app=document.createElement('div');app.className='vv-special';root.append(app);
 const el=(tag,txt='',cls='')=>{const n=document.createElement(tag);if(txt!==null)n.textContent=txt;if(cls)n.className=cls;return n};
 const btn=(parent,label,fn,cls='')=>{const b=el('button',label,cls);b.type='button';b.addEventListener('click',fn);parent.append(b);return b};
 const header=el('div',null,'vv-special-head'),h=el('div');h.append(el('h2','Responsabilidades especiales'),el('p','Estas responsabilidades son independientes de los roles por proyecto y de los accesos técnicos.','muted'));header.append(h);btn(header,'Volver al panel',()=>window.__vvAccesoReal?vvNav30.casa():editorVisual());app.append(header);
 const content=el('div');app.append(content);
 try{
  const [catalogResult,peopleResult,assignedResult]=await Promise.all([
   client.from('vv_permisos_catalogo').select('*').order('nombre'),
   client.from('vv_equipo').select('id,nombre').eq('estado','activo').order('nombre'),
   client.from('vv_permisos_asignados').select('*,persona:vv_equipo(id,nombre),permiso:vv_permisos_catalogo(codigo,nombre)').order('creado')
  ]);
  for(const r of [catalogResult,peopleResult,assignedResult])if(r.error)throw r.error;
  const catalog=catalogResult.data||[],people=peopleResult.data||[],assigned=assignedResult.data||[];
  const form=el('section',null,'vv-special-card'),grid=el('div',null,'vv-special-grid');
  const permLabel=el('label','Responsabilidad'),perm=el('select');for(const p of catalog.filter(p=>p.estado==='activo')){const o=el('option',p.nombre);o.value=p.codigo;perm.append(o)}permLabel.append(perm);grid.append(permLabel);
  const personLabel=el('label','Asignar a'),person=el('select');for(const p of people){const o=el('option',p.nombre);o.value=p.id;person.append(o)}personLabel.append(person);grid.append(personLabel);
  const noteLabel=el('label','Alcance o nota (opcional)'),note=el('textarea');noteLabel.append(note);grid.append(noteLabel);
  form.append(el('h3','Asignar responsabilidad'),grid);
  const guardar28=btn(form,'Guardar asignación',async()=>{
   if(!await vvConfirmar28(person,perm,note,'Volcán Vivo'))return
   try{const {error}=await client.from('vv_permisos_asignados').upsert({permiso_codigo:perm.value,persona_id:person.value,detalle:vvDetalleRol(note.value)||null},{onConflict:'permiso_codigo,persona_id'});if(error)throw error;await vvEquipoEspeciales();await vvAvisarEnPagina('Asignación guardada para '+vvSel28(person)+'.','Listo')}
   catch(error){await vvAvisarEnPagina('No se pudo guardar la responsabilidad.'+vvErrorReal(error),'No se guardó');console.error(error)}
  },'primary');
  vvAsignar28(person,perm,note,guardar28)
  content.append(form);
  for(const item of catalog){
   const rows=assigned.filter(r=>r.permiso_codigo===item.codigo),card=el('section',null,'vv-special-card');
   card.append(el('h3',item.nombre),el('p',item.descripcion,'muted'));
   card.append(el('span',item.estado==='por_definir'?'Responsable por definir':'Responsabilidad activa','muted'));
   if(item.estado==='por_definir'){
    const alcance=el('textarea');alcance.maxLength=600;alcance.minLength=4;alcance.required=true
    const l=el('label','Alcance que acuerda Coordinación General');l.append(alcance);card.append(l)
    btn(card,'Definir y activar',async()=>{if(!alcance.reportValidity()||!await vvPreguntarEnPagina('¿Activar '+item.nombre+' con este alcance? '+alcance.value,'Sí, activar','Activar responsabilidad'))return
    const r=await client.rpc('vv_recursos28',{op:'alcance',d:{codigo:item.codigo,nombre:alcance.value}});if(r.error)return vvAvisarEnPagina('No se pudo activar.'+vvErrorReal(r.error),'No se guardó');await vvEquipoEspeciales()},'primary')
   }
   if(!rows.length)card.append(el('p','Sin personas asignadas.','muted'));
   for(const row of rows){
    const line=el('div',null,'vv-special-row line');line.append(el('span',(row.persona?.nombre||'Integrante')+(row.detalle?' · '+row.detalle:'')));
    btn(line,'Retirar',async()=>{if(!await vvPreguntarEnPagina('¿Retirar '+item.nombre+' de '+(row.persona?.nombre||'integrante')+'?','Sí, retirar','Retirar responsabilidad'))return;const {error}=await client.from('vv_permisos_asignados').delete().eq('id',row.id);if(error){await vvAvisarEnPagina('No se pudo retirar.'+vvErrorReal(error),'No se guardó');return}await vvEquipoEspeciales()},'danger');
    card.append(line);
   }
   content.append(card);
  }
 }catch(error){content.replaceChildren(el('p','No se pudieron cargar las responsabilidades. Comprueba tu sesión y los permisos.','muted'));console.error('vvEquipoEspeciales',error)}
}
async function vvMiEspacio(){
 const root=document.getElementById('screen');
 if(!root)return;
 root.replaceChildren();
 const client=window.__vvEditorClient||(window.__vvEditorClient=window.supabase?.createClient('https://ivbaydrnnjqrsljzjhkd.supabase.co','sb_publishable_EKXVsBZuxJd3Y0pdiwnYbA_xjWe6DAb',{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}}));
 const style=document.createElement('style');
 style.textContent='.vv-me{max-width:900px;margin:24px auto;padding:20px;color:#20352d}.vv-me-card{background:#fff;border:1px solid #dbe5de;border-radius:14px;padding:18px;margin:14px 0}.vv-me-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}.vv-me label{display:grid;gap:5px;font-size:14px}.vv-me input,.vv-me select,.vv-me textarea{box-sizing:border-box;width:100%;padding:10px;border:1px solid #bdcbc2;border-radius:8px;background:#fff;color:#20352d}.vv-me textarea{min-height:76px}.vv-me button{border:1px solid #b7c8bd;border-radius:9px;padding:10px 14px;background:#fff;color:#214a3b;cursor:pointer}.vv-me button.primary{background:#1d6048;color:#fff;border-color:#1d6048}.vv-me button:disabled{opacity:.55}.vv-me .muted{color:#5e7166}.vv-me .pill{display:inline-block;background:#edf4ef;border-radius:99px;padding:4px 9px;font-size:12px}.vv-me .empty{padding:18px;border:1px dashed #b7c8bd;border-radius:12px;color:#5e7166}';
 root.append(style);
 const app=document.createElement('div');app.className='vv-me';root.append(app);
 const el=(tag,text='',cls='')=>{const n=document.createElement(tag);if(text!==null)n.textContent=text;if(cls)n.className=cls;return n};
 const btn=(parent,label,fn,cls='')=>{const b=el('button',label,cls);b.type='button';b.addEventListener('click',async()=>{b.disabled=true;try{await fn()}catch(e){alert(e.message||'No se pudo completar la operación.');console.error(e)}finally{b.disabled=false}});parent.append(b);return b};
 const field=(parent,label,type='text',value='')=>{const l=el('label',label),i=el(type==='textarea'?'textarea':'input');if(type!=='textarea')i.type=type;i.value=value??'';l.append(i);parent.append(l);return i};
 const status=el('p','Conectando con tu espacio…','muted');app.append(status);
 if(!client){status.textContent='No se pudo conectar con el sistema. Inténtalo más tarde.';return}
 let user=null,person=null,tasks=[],reports=[];
 function login(){
  app.replaceChildren(el('h2','Mi espacio · Volcán Vivo'),el('p','Entra con el correo y la contraseña que configuraste al recibir tu invitación. Este acceso no permite administrar el sitio ni los permisos del colectivo.','muted'));
  const card=el('section',null,'vv-me-card'),form=el('form'),grid=el('div',null,'vv-me-grid');
  const email=field(grid,'Correo electrónico','email'),password=field(grid,'Contraseña','password');
  email.required=password.required=true;email.autocomplete='username';password.autocomplete='current-password';
  form.append(grid);const feedback=el('p','','muted');form.append(feedback);
  const submit=el('button','Entrar','primary');submit.type='submit';form.append(submit);
  form.addEventListener('submit',async event=>{
   event.preventDefault();submit.disabled=true;feedback.textContent='Verificando acceso…';
   try{const {data,error}=await client.auth.signInWithPassword({email:email.value.trim(),password:password.value});if(error)throw error;user=data.user;await loadMember()}
   catch(e){feedback.textContent=e.message||'No se pudo iniciar sesión.'}
   finally{submit.disabled=false}
  });
  card.append(form);app.append(card);
 }
 async function logout(){
  if(window.__vvAccesoReal)return vvAccesoSalir();
  await client.auth.signOut();user=null;person=null;login();
 }
 async function loadMember(){
  app.replaceChildren(el('h2','Mi espacio · Volcán Vivo'),el('p','Comprobando que tu cuenta esté vinculada al directorio del colectivo…','muted'));
  const {data,error}=await client.from('vv_equipo').select('id,nombre,nombre_completo,area').eq('auth_user_id',user.id).eq('estado','activo').maybeSingle();
  if(error)throw error;
  if(!data){
   app.replaceChildren(el('h2','Cuenta pendiente de vinculación'),el('p','Tu cuenta inició sesión, pero todavía no está vinculada a un perfil activo del equipo. No crees otra cuenta. Contacta a coordinación para revisar tu vinculación.','muted'));
   btn(app,'Cerrar sesión',logout);return;
  }
  person=data;await loadTasks();
 }
 async function loadTasks(){
  const [a,b]=await Promise.all([
   client.from('vv_tareas_proyecto').select('id,proyecto_id,actividad_id,titulo,descripcion,estado,prioridad,fecha_limite,proyecto:vv_proyectos_equipo(nombre),actividad:vv_actividades_proyecto(titulo)').eq('asignado_a',person.id).order('fecha_limite',{ascending:true}),
   client.from('vv_avances_tarea').select('id,tarea_id,estado_reportado,comentario,horas,creado').eq('persona_id',person.id).order('creado',{ascending:false}).limit(150)
  ]);
  for(const r of [a,b])if(r.error)throw r.error;
  tasks=a.data||[];reports=b.data||[];render();
 }
 function render(){
  app.replaceChildren();
  const head=el('div',null,'vv-me-grid'),identity=el('div');
  // Con la entrada general, el saludo y Cerrar sesión ya están arriba; aquí solo queda Actualizar.
  if(!window.__vvAccesoReal)identity.append(el('h2','Hola, '+(person.nombre_completo||person.nombre)),el('p',person.area||'Integrante de Volcán Vivo','muted'));
  head.append(identity);btn(head,'Actualizar',()=>loadTasks());if(!window.__vvAccesoReal)btn(head,'Cerrar sesión',logout);app.append(head);
  const active=tasks.filter(t=>!['completada','cancelada'].includes(t.estado)),closed=tasks.filter(t=>['completada','cancelada'].includes(t.estado));
  app.append(el('p',active.length+' tareas pendientes o en seguimiento · '+closed.length+' en historial','muted'));
  if(!tasks.length){app.append(el('p','Todavía no tienes tareas asignadas. Cuando coordinación te asigne una, aparecerá aquí.','empty'));return}
  if(active.length)app.append(el('h3','Mis tareas'));
  for(const task of active)renderTask(task);
  if(closed.length){
   const history=el('details'),summary=el('summary','Ver tareas completadas o canceladas ('+closed.length+')');history.append(summary);
   for(const task of closed){const p=el('p',task.titulo+' · '+task.estado.replaceAll('_',' ')+' · '+(task.proyecto?.nombre||'Proyecto'),'muted');history.append(p)}
   app.append(history);
  }
 }
 function renderTask(task){
  const card=el('section',null,'vv-me-card'),line=el('div',null,'vv-me-grid');
  line.append(el('h3',task.titulo),el('span',task.prioridad,'pill'));card.append(line);
  card.append(el('p',(task.proyecto?.nombre||'Proyecto')+(task.actividad?.titulo?' · '+task.actividad.titulo:''),'muted'));
  if(task.fecha_limite)card.append(el('p','Fecha límite: '+task.fecha_limite,'muted'));
  if(task.descripcion)card.append(el('p',task.descripcion));
  const history=reports.filter(r=>r.tarea_id===task.id);
  if(history.length){
   const details=el('details'),summary=el('summary','Mis reportes ('+history.length+')');details.append(summary);
   for(const report of history){
    const when=report.creado?new Date(report.creado).toLocaleString('es-MX'):'Fecha no disponible';
    details.append(el('p',when+' · '+report.estado_reportado.replaceAll('_',' ')+' · '+Number(report.horas||0)+' h'+(report.comentario?' · '+report.comentario:''),'muted'));
   }
   card.append(details);
  }
  const form=el('section',null,'vv-me-card'),grid=el('div',null,'vv-me-grid');
  const state=el('label','¿Cómo va esta tarea?'),choice=document.createElement('select');
  for(const [v,label] of [['aceptada','Acepto la tarea'],['en_curso','Estoy trabajando en ella'],['bloqueada','Necesito apoyo o está bloqueada'],['completada','La terminé'],['rechazada','No puedo realizarla']]){const o=el('option',label);o.value=v;choice.append(o)}
  state.append(choice);grid.append(state);
  const hours=field(grid,'Horas dedicadas en este reporte','number','0');hours.min='0';hours.max='24';hours.step='0.25';
  const comment=field(grid,'Comentario o explicación','textarea');
  form.append(el('h4','Reportar avance'),grid);
  btn(form,'Enviar reporte',async()=>{
   const n=Number(hours.value);if(!Number.isFinite(n)||n<0||n>24)throw Error('Las horas deben estar entre 0 y 24.');
   if(choice.value==='rechazada'&&!comment.value.trim())throw Error('Explica brevemente por qué no puedes realizar esta tarea.');
   const {error}=await client.from('vv_avances_tarea').insert({tarea_id:task.id,persona_id:person.id,estado_reportado:choice.value,comentario:comment.value.trim(),horas:n,reportado_por:user.id});
   if(error)throw error;await loadTasks();
  },'primary');
  card.append(form);app.append(card);
 }
 try{
  const {data:{session},error}=await client.auth.getSession();if(error)throw error;
  if(session){user=session.user;await loadMember()}else login();
 }catch(e){app.replaceChildren(el('h2','No se pudo abrir Mi espacio'),el('p',e.message||'Revisa tu conexión e inténtalo de nuevo.','muted'));btn(app,'Volver a intentar',()=>vvMiEspacio())}
}async function vvOperacionesProyectos(){
 const root=document.getElementById('screen'),client=window.__vvEditorClient,auth=window.__vvEditorAuthorized;
 if(!root||!client||!auth||!['admin','general','proyecto'].includes(auth.rol)){if(root){root.replaceChildren();const p=document.createElement('p');p.textContent='Esta sección requiere una cuenta autorizada.';root.append(p)}return}
 root.replaceChildren();
 const style=document.createElement('style');
 style.textContent='.vv-ops{max-width:1180px;margin:0 auto;padding:24px;color:#20352d}.vv-ops-head,.vv-ops-line,.vv-ops-actions,.vv-ops-tabs{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.vv-ops-head{justify-content:space-between}.vv-ops-card{background:#fff;border:1px solid #dbe5de;border-radius:14px;padding:16px;margin:12px 0}.vv-ops-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}.vv-ops label{display:grid;gap:5px;font-size:14px}.vv-ops input,.vv-ops select,.vv-ops textarea{box-sizing:border-box;width:100%;padding:10px;border:1px solid #bdcbc2;border-radius:8px;background:#fff;color:#20352d}.vv-ops textarea{min-height:76px}.vv-ops button{border:1px solid #b7c8bd;border-radius:9px;padding:9px 13px;background:#fff;color:#214a3b;cursor:pointer}.vv-ops button.primary{background:#1d6048;color:#fff;border-color:#1d6048}.vv-ops button.danger{color:#a33333}.vv-ops button:disabled{opacity:.55;cursor:not-allowed}.vv-ops .muted{color:#5e7166}.vv-ops .pill{display:inline-block;background:#edf4ef;border-radius:99px;padding:4px 9px;font-size:12px}.vv-ops .empty{padding:18px;border:1px dashed #b7c8bd;border-radius:12px;color:#5e7166}.vv-ops h2{margin:6px 0}.vv-ops h3{margin:0 0 10px}.vv-ops-tabs{margin:16px 0;border-bottom:1px solid #d7e2da;padding-bottom:10px}';
 root.append(style);
 const app=document.createElement('div');app.className='vv-ops';root.append(app);
 const el=(tag,text='',cls='')=>{const n=document.createElement(tag);if(text!==null)n.textContent=text;if(cls)n.className=cls;return n};
 const btn=(parent,label,fn,cls='')=>{const b=el('button',label,cls);b.type='button';b.addEventListener('click',async()=>{b.disabled=true;try{await fn()}catch(e){await vvAvisarEnPagina('No se pudo completar la operación.'+vvErrorReal(e),'No se guardó');console.error(e)}finally{b.disabled=false}});parent.append(b);return b};
 const field=(parent,label,type='text',value='')=>{const l=el('label',label),i=el(type==='textarea'?'textarea':'input');if(type!=='textarea')i.type=type;i.value=value??'';l.append(i);parent.append(l);return i};
 const select=(parent,label,options,value)=>{const l=el('label',label),s=el('select');for(const [v,t] of options){const o=el('option',t);o.value=v;s.append(o)}if(value!==undefined)s.value=value;l.append(s);parent.append(l);return s};
 const projectIds=auth.rol==='admin'?null:(auth.proyectoIds||[]);
 let projects=auth.proyectos||[];
 if(auth.rol!=='admin')projects=projects.filter(p=>projectIds.includes(p.id));
 let current=projects[0]?.id||'',tab='actividades',activities=[],tasks=[],members=[],progress=[],me=null;
 const coordIds=vvProyectosCoordinados();
 const canManage=id=>auth.rol==='admin'||coordIds.includes(id)||vvAccesoProyectos.some(a=>a.proyecto_id===id&&vvRolEquipo(a.rol)==='edicion');
 const canDelete=id=>auth.rol==='admin'||coordIds.includes(id);
 const head=el('div',null,'vv-ops-head'),heading=el('div');
 heading.append(el('h2','Tablero de actividades y tareas del equipo'),el('p','Seguimiento operativo de cada proyecto. Los cambios se guardan en la base de datos y respetan los permisos del proyecto.','muted'));
 head.append(heading);if(!window.__vvAccesoReal)btn(head,'Volver al editor',()=>editorVisual());btn(head,'Actualizar',()=>load());app.append(head);
 const scope=el('div',null,'vv-ops-grid');
 const projectSelect=select(scope,'Proyecto',projects.map(p=>[p.id,p.nombre]),current);
 if(!projects.length){app.append(el('p','Tu cuenta todavía no tiene proyectos con permisos de coordinación o edición.','empty'));return}
 app.append(scope);
 const tabs=el('div',null,'vv-ops-tabs'),body=el('div');app.append(tabs,body);
 function render(){
  tabs.replaceChildren();body.replaceChildren();
  for(const [id,label] of [['actividades','Actividades'],['tareas','Tareas']]){
   const b=btn(tabs,label,()=>{tab=id;render()},tab===id?'primary':'');b.setAttribute('aria-pressed',String(tab===id));
  }
  if(tab==='actividades')renderActivities();else renderTasks();
 }
 async function load(){
  if(!current){body.replaceChildren(el('p','Selecciona un proyecto.','empty'));return}
  body.replaceChildren(el('p','Cargando información…','muted'));
  const [a,t,m,p,self]=await Promise.all([
   client.from('vv_actividades_proyecto').select('*').eq('proyecto_id',current).order('fecha_inicio',{ascending:true}),
   client.from('vv_tareas_proyecto').select('*').eq('proyecto_id',current).order('creado',{ascending:false}),
   client.from('vv_asignaciones_proyecto').select('persona_id,rol,persona:vv_equipo(id,nombre,nombre_completo,estado)').eq('proyecto_id',current),
   client.from('vv_avances_tarea').select('*').order('creado',{ascending:false}).limit(300),
   client.from('vv_equipo').select('id,nombre,nombre_completo').eq('auth_user_id',auth.user.id).maybeSingle()
  ]);
  for(const r of [a,t,m,p,self])if(r.error)throw r.error;
  activities=a.data||[];tasks=t.data||[];members=(m.data||[]).map(x=>x.persona).filter(x=>x&&x.estado==='activo');progress=p.data||[];me=self.data||null;
  render();
 }
 function renderActivities(){
  body.append(el('h3','Actividades del proyecto'));
  if(canManage(current)){
   const card=el('section',null,'vv-ops-card'),grid=el('div',null,'vv-ops-grid');
   const title=field(grid,'Nombre de la actividad'),state=select(grid,'Estado',[['borrador','Borrador'],['planeada','Planeada'],['en_curso','En curso'],['pausada','Pausada'],['completada','Completada'],['cancelada','Cancelada']]);
   const start=field(grid,'Fecha de inicio','date'),end=field(grid,'Fecha de término','date'),place=field(grid,'Ubicación');
   const desc=field(grid,'Descripción','textarea');
   card.append(el('h3','Crear actividad'),grid);
   btn(card,'Guardar actividad',async()=>{
    if(title.value.trim().length<3)throw Error('Escribe un nombre de al menos 3 caracteres.');
    if(start.value&&end.value&&end.value<start.value)throw Error('La fecha de término no puede ser anterior al inicio.');
    const {error}=await client.from('vv_actividades_proyecto').insert({proyecto_id:current,titulo:title.value.trim(),descripcion:desc.value.trim(),estado:state.value,fecha_inicio:start.value||null,fecha_fin:end.value||null,ubicacion:place.value.trim()});
    if(error)throw error;await load();
   },'primary');body.append(card);
  }
  if(!activities.length){body.append(el('p','Todavía no hay actividades registradas para este proyecto.','empty'));return}
  for(const a of activities){
   const card=el('section',null,'vv-ops-card'),line=el('div',null,'vv-ops-line');
   line.append(el('h3',a.titulo),el('span',a.estado.replaceAll('_',' '),'pill'));card.append(line);
   if(a.descripcion)card.append(el('p',a.descripcion));
   const dates=[a.fecha_inicio,a.fecha_fin].filter(Boolean).join(' – ');
   card.append(el('p',[dates,a.ubicacion].filter(Boolean).join(' · ')||'Sin fechas ni ubicación','muted'));
   if(canManage(current)){
    const grid=el('div',null,'vv-ops-grid');
    const title=field(grid,'Nombre de la actividad','text',a.titulo),description=field(grid,'Descripción','textarea',a.descripcion);
    const state=select(grid,'Estado',[['borrador','Borrador'],['planeada','Planeada'],['en_curso','En curso'],['pausada','Pausada'],['completada','Completada'],['cancelada','Cancelada']],a.estado);
    const start=field(grid,'Fecha de inicio','date',a.fecha_inicio||''),end=field(grid,'Fecha de término','date',a.fecha_fin||''),place=field(grid,'Ubicación','text',a.ubicacion||'');
    card.append(grid);btn(card,'Guardar cambios',async()=>{
     if(title.value.trim().length<3)throw Error('El nombre debe tener al menos 3 caracteres.');
     if(start.value&&end.value&&end.value<start.value)throw Error('La fecha de término no puede ser anterior al inicio.');
     const {error}=await client.from('vv_actividades_proyecto').update({titulo:title.value.trim(),descripcion:description.value.trim(),estado:state.value,fecha_inicio:start.value||null,fecha_fin:end.value||null,ubicacion:place.value.trim(),actualizado_por:auth.user.id}).eq('id',a.id);
     if(error)throw error;await load();
    },'primary');
    if(canDelete(current))btn(card,'Eliminar actividad',async()=>{if(!await vvPreguntarEnPagina('¿Eliminar esta actividad? Las tareas vinculadas quedarán sin actividad asociada.','Sí, eliminar actividad','Eliminar actividad'));const {error}=await client.from('vv_actividades_proyecto').delete().eq('id',a.id).eq('proyecto_id',current).select('id').single();if(error)throw error;await load()},'danger');
   }
   body.append(card);
  }
 }
 function renderTasks(){
  body.append(el('h3','Tareas del proyecto'));
  if(canManage(current)){
   const card=el('section',null,'vv-ops-card'),grid=el('div',null,'vv-ops-grid');
   const title=field(grid,'Nombre de la tarea'),activity=select(grid,'Actividad relacionada',[['','Sin actividad'],...activities.map(a=>[a.id,a.titulo])]);
   const assignee=select(grid,'Asignar a',[['','Sin asignar'],...members.map(p=>[p.id,p.nombre_completo||p.nombre])]);
   const priority=select(grid,'Prioridad',[['baja','Baja'],['media','Media'],['alta','Alta'],['urgente','Urgente']],'media');
   const due=field(grid,'Fecha límite','date'),desc=field(grid,'Descripción','textarea');
   card.append(el('h3','Crear tarea'),grid);
   btn(card,'Guardar tarea',async()=>{
    if(title.value.trim().length<3)throw Error('Escribe un nombre de al menos 3 caracteres.');
    const {error}=await client.from('vv_tareas_proyecto').insert({proyecto_id:current,actividad_id:activity.value||null,titulo:title.value.trim(),descripcion:desc.value.trim(),prioridad:priority.value,asignado_a:assignee.value||null,fecha_limite:due.value||null});
    if(error)throw error;await load();
   },'primary');body.append(card);
  }
  if(!tasks.length){body.append(el('p','Todavía no hay tareas registradas para este proyecto.','empty'));return}
  const names=new Map(members.map(p=>[p.id,p.nombre_completo||p.nombre]));
  for(const t of tasks){
   const card=el('section',null,'vv-ops-card'),line=el('div',null,'vv-ops-line');
   line.append(el('h3',t.titulo),el('span',t.prioridad,'pill'));card.append(line);
   const activity=activities.find(a=>a.id===t.actividad_id);
   card.append(el('p',(activity?.titulo||'Sin actividad')+' · '+(names.get(t.asignado_a)||'Sin asignar')+' · '+(t.fecha_limite||'Sin fecha límite'),'muted'));
   if(t.descripcion)card.append(el('p',t.descripcion));
   const history=progress.filter(x=>x.tarea_id===t.id);
   const latest=history[0];
   if(latest)card.append(el('p','Último reporte: '+latest.estado_reportado.replaceAll('_',' ')+' · '+(latest.horas||0)+' h'+(latest.comentario?' · '+latest.comentario:''),'muted'));
   if(history.length){
    const details=el('details'),summary=el('summary','Historial de avances ('+history.length+')');details.append(summary);
    for(const report of history){
     const when=report.creado?new Date(report.creado).toLocaleString('es-MX'):'Fecha no disponible';
     details.append(el('p',when+' · '+report.estado_reportado.replaceAll('_',' ')+' · '+Number(report.horas||0)+' h'+(report.comentario?' · '+report.comentario:''),'muted'));
    }
    card.append(details);
   }
   if(canManage(current)){
    const grid=el('div',null,'vv-ops-grid');
    const title=field(grid,'Nombre de la tarea','text',t.titulo),description=field(grid,'Descripción','textarea',t.descripcion);
    const activityChoice=select(grid,'Actividad relacionada',[['','Sin actividad'],...activities.map(a=>[a.id,a.titulo])],t.actividad_id||'');
    const assignee=select(grid,'Asignada a',[['','Sin asignar'],...members.map(p=>[p.id,p.nombre_completo||p.nombre])],t.asignado_a||'');
    if(t.responsables?.length>1){assignee.disabled=true;assignee.parentNode.append(' · Compartida. Para modificar las asignaciones abre el tablero.')}
    const state=select(grid,'Estado',[['pendiente','Pendiente'],['aceptada','Aceptada'],['en_curso','En curso'],['bloqueada','Bloqueada'],['completada','Completada'],['cancelada','Cancelada']],t.estado);
    const pr=select(grid,'Prioridad',[['baja','Baja'],['media','Media'],['alta','Alta'],['urgente','Urgente']],t.prioridad);
    const due=field(grid,'Fecha límite','date',t.fecha_limite||'');
    card.append(grid);btn(card,'Guardar cambios',async()=>{
     if(title.value.trim().length<3)throw Error('El nombre debe tener al menos 3 caracteres.');
     const {error}=await client.from('vv_tareas_proyecto').update({titulo:title.value.trim(),descripcion:description.value.trim(),actividad_id:activityChoice.value||null,...(t.responsables?.length>1?{}:{responsables:assignee.value?[assignee.value]:[]}),estado:state.value,prioridad:pr.value,fecha_limite:due.value||null,actualizado_por:auth.user.id}).eq('id',t.id).eq('proyecto_id',current).eq('actualizado',t.actualizado).select('id').single();
     if(error)throw error;await load();
    },'primary');
    if(canDelete(current))btn(card,'Eliminar tarea',async()=>{if(!await vvPreguntarEnPagina('¿Eliminar esta tarea? Si tiene avances registrados se conservará.','Sí, eliminar tarea','Eliminar tarea'));const {error}=await client.from('vv_tareas_proyecto').delete().eq('id',t.id).eq('proyecto_id',current).select('id').single();if(error)throw error;await load()},'danger');
   }
   if(me&&t.asignado_a===me.id&&t.estado!=='cancelada'&&t.estado!=='completada'){
    const report=el('section',null,'vv-ops-card'),grid=el('div',null,'vv-ops-grid');
    const state=select(grid,'Reportar estado',[['aceptada','Aceptada'],['en_curso','En curso'],['bloqueada','Bloqueada'],['completada','Completada']],t.estado==='pendiente'?'aceptada':t.estado);
    const hours=field(grid,'Horas dedicadas en este reporte','number','0');hours.min='0';hours.max='24';hours.step='0.25';
    const comment=field(grid,'Comentario o avance','textarea');
    report.append(el('h3','Registrar mi avance'),grid);
    btn(report,'Enviar reporte',async()=>{
     const n=Number(hours.value);if(!Number.isFinite(n)||n<0||n>24)throw Error('Las horas deben estar entre 0 y 24.');
     const {error}=await client.from('vv_avances_tarea').insert({tarea_id:t.id,persona_id:me.id,estado_reportado:state.value,comentario:comment.value.trim(),horas:n,reportado_por:auth.user.id});
     if(error)throw error;await load();
    },'primary');card.append(report);
   }
   body.append(card);
  }
  body.append(el('p','Los reportes de avance se conservan como historial. Las horas son declaradas por cada persona y requieren revisión antes de usarse en constancias.','muted'));
 }
 projectSelect.addEventListener('change',async()=>{current=projectSelect.value;await load()});
 try{await load()}catch(e){body.replaceChildren(el('p','No se pudo cargar la información. Revisa que la cuenta tenga acceso al proyecto y que las tablas estén disponibles.','empty'));console.error('vvOperacionesProyectos',e)}
}// Cargador ligero del editor visual.
//
// En la versión publicada en archivos, el editor y la plantilla de la web
// pública no viajan en la primera carga del panel. Se descargan solo cuando
// alguien abre el editor o descarga la web desde Saberes compartidos.
// En la versión de un solo archivo las direcciones quedan vacías y el editor
// ya viene incluido más adelante en el mismo script.
const vvNetworkHint=error=>/failed to fetch|networkerror|load failed/i.test(String(error?.message||''))?'No se pudo conectar con el servidor de acceso. Abre el archivo descargado directamente en Chrome, Edge o Firefox (no en una vista previa) y revisa tu conexión a internet.':(error?.message||'');
const vvEditorArchivos={js:'editor-2a65a883e7db.js',css:'editor-c9919393d23d.css',datos:'editor-datos-048223624125.json'};
let vvEditorCargado=false;
let vvEditorPromesa=null;
let vvDatosSitioPromesa=null;
function destroyVisualEditor(){}
async function vvDatosSitio(){
 if(!vvEditorArchivos.datos)return null;
 if(window.__vvDatosSitio)return window.__vvDatosSitio;
 if(!vvDatosSitioPromesa){
  vvDatosSitioPromesa=fetch(vvEditorArchivos.datos).then(async r=>{
   if(!r.ok)throw Error('No se pudo descargar la plantilla de la web ('+r.status+'). Revisa tu conexión e inténtalo de nuevo.');
   window.__vvDatosSitio=await r.json();
   return window.__vvDatosSitio;
  }).catch(error=>{vvDatosSitioPromesa=null;throw error});
 }
 return vvDatosSitioPromesa;
}
function vvCargarEditor(){
 if(vvEditorCargado||!vvEditorArchivos.js)return Promise.resolve();
 if(vvEditorPromesa)return vvEditorPromesa;
 vvEditorPromesa=(async()=>{
  await vvDatosSitio();
  if(vvEditorArchivos.css&&!document.querySelector('link[data-vv-editor-css]')){
   const link=document.createElement('link');
   link.rel='stylesheet';link.href=vvEditorArchivos.css;link.dataset.vvEditorCss='1';
   document.head.append(link);
  }
  await new Promise((resolve,reject)=>{
   const script=document.createElement('script');
   script.src=vvEditorArchivos.js;script.async=true;
   script.onload=()=>resolve();
   script.onerror=()=>{script.remove();reject(Error('No se pudo descargar el editor visual. Revisa tu conexión e inténtalo de nuevo.'))};
   document.head.append(script);
  });
  vvEditorCargado=true;
 })().catch(error=>{vvEditorPromesa=null;throw error});
 return vvEditorPromesa;
}
async function editorVisual(contextoWeb=null){
 const abrir=window.__vvEditorVisualReal;
 if(abrir)return abrir(contextoWeb);
 const pantalla=document.getElementById('screen');
 const aviso=document.createElement('p');
 aviso.setAttribute('role','status');
 aviso.textContent='Cargando el editor visual…';
 pantalla?.replaceChildren(aviso);
 try{
  await vvCargarEditor();
  if(!window.__vvEditorVisualReal)throw Error('El editor visual no terminó de cargar. Recarga el panel e inténtalo de nuevo.');
  return window.__vvEditorVisualReal(contextoWeb);
 }catch(error){
  aviso.textContent=error?.message||'No se pudo cargar el editor visual.';
  const boton=document.createElement('button');
  boton.type='button';boton.textContent='Intentar de nuevo';
  boton.onclick=()=>editorVisual(contextoWeb);
  pantalla?.append(boton);
 }
}
// Cartografía en el panel: captura de aportes de talleres y capas propias del colectivo.
// Lo que se captura queda como borrador. Quien edita la cartografía (administración, coordinación general
// o quien aprueba proyectos) lo revisa y lo publica; entonces aparece en la página /cartografia/.
// Los dibujos (vvMapaSimbolos) deben coincidir con SIMBOLOS de frontend/cartografia/carto.js.
const vvMapaSimbolos={
 mina:['Mina o concesión minera','infra','M5 21V9l7-6 7 6v12M5 13h14M9 21v-4h6v4M12 3v4'],
 fabrica:['Fábrica o industria','infra','M3 21V11l5 3v-3l5 3V5h4v16H3zM15 5V2M7 18h2M11 18h2'],
 termoelectrica:['Termoeléctrica','infra','M6 21c1.5-5 1.5-11 0-17h12c-1.5 6-1.5 12 0 17zM13 8l-3 5h4l-3 5'],
 gas:['Gas: planta o terminal','infra','M5 10a7 4 0 0 1 14 0v7a7 4 0 0 1-14 0zM5 10a7 4 0 0 0 14 0M12 3v3'],
 ducto:['Ducto o gasoducto','infra','M2 9h20M2 15h20M6 9v6M18 9v6M12 9v6'],
 puerto:['Puerto','infra','M3 16l2 5h14l2-5zM6 16V9h12v7M12 9V3M9 6h6'],
 tiradero:['Tiradero o relleno','infra','M4 7h16M10 7V4h4v3M6 7l1 14h10l1-14M10 11v6M14 11v6'],
 ganaderia:['Ganadería','infra','M3 21V10l9-6 9 6v11zM9 21v-6h6v6M3 10h18'],
 monocultivo:['Monocultivo o agroquímicos','infra','M4 20h16M7 20v-6M12 20v-6M17 20v-6M7 14c-2-1-2-3 0-4 2 1 2 3 0 4zM12 14c-2-1-2-3 0-4 2 1 2 3 0 4zM17 14c-2-1-2-3 0-4 2 1 2 3 0 4z'],
 desmonte:['Desmonte o tala','dano','M12 3l5 7h-3l4 6H6l4-6H7zM12 16v5M3 3l18 18'],
 megaproyecto:['Megaproyecto u obra','dano','M6 21V4h2v17M8 5h13M18 5v5M3 21h8M16 10h4v3h-4z'],
 agua:['Agua contaminada o despojada','dano','M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11zM9.5 12.5l5 5M14.5 12.5l-5 5'],
 derrame:['Derrame','dano','M12 3s4 5 4 8a4 4 0 0 1-8 0c0-3 4-8 4-8zM3 20c3-2 6 2 9 0s6 2 9 0'],
 incendio:['Incendio provocado','dano','M12 3c3 4 5 6 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3 0-6 1-9zM4 21h16'],
 cuidado:['Iniciativa de cuidado','cuidado','M5 19c9 0 14-6 14-14-8 0-14 5-14 14zm0 0 7-7'],
 otro:['Otro','otro','M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8v5M12 16v1']
};
// Forma y color por grupo: cuadro oscuro = infraestructura extractiva y fósil; círculo coral = daño; círculo verde = cuidado.
const vvMapaGrupos={infra:{forma:'cuadro',fondo:'#2c2c2c',borde:'#fac775',trazo:'#fac775'},dano:{forma:'circulo',fondo:'#faece7',borde:'#993c1d',trazo:'#712b13'},cuidado:{forma:'circulo',fondo:'#eaf3de',borde:'#3b6d11',trazo:'#27500a'},otro:{forma:'circulo',fondo:'#ffffff',borde:'#5e5e5e',trazo:'#444444'}};
const vvMapaMunicipios=['Armería','Colima','Comala','Coquimatlán','Cuauhtémoc','Ixtlahuacán','Manzanillo','Minatitlán','Tecomán','Villa de Álvarez'];
const vvMapaTemas={agua:'Agua',naturaleza:'Naturaleza',costa:'Costa y mar',ciudad:'Ciudad y parques',residuos:'Residuos',energia:'Energía',alimentos:'Alimentos y campo',clima:'Clima y riesgos'};
const vvMapaCapasAporte={lugar:['Lugar que cuidamos','L','#4f7a4a'],problematica:['Problemática','P','#d0603f'],accion:['Acción o propuesta','A','#7a68c4']};
const vvMapaUbicacion={revisada:'Revisada con quien la aportó',aproximada:'Aproximada',general:'Todo Colima',sin:'Sin ubicación'};
const vvMapaOrigen={taller:'Taller',lona:'Lona en actividad',virtual:'Mapeo virtual'};
const vvMapaEstado={ocurre:'Ya ocurre',curso:'En curso',propuesta:'Propuesta'};

// Dibujo del símbolo como SVG (para el panel). Los datos son constantes de este archivo, no texto de personas.
function vvMapaIcono(id,tam=28,activo=false){
 const s=vvMapaSimbolos[id]||vvMapaSimbolos.otro,g=vvMapaGrupos[s[1]];
 const forma=g.forma==='cuadro'?'<rect x="2" y="2" width="28" height="28" rx="6" fill="'+g.fondo+'" stroke="'+g.borde+'" stroke-width="2.5"/>':'<circle cx="16" cy="16" r="14" fill="'+g.fondo+'" stroke="'+g.borde+'" stroke-width="2.5"/>';
 const marca=activo?'<rect x="23" y="-1" width="10" height="10" transform="rotate(45 28 4)" fill="#e24b4a" stroke="#fff" stroke-width="1.5"/>':'';
 const span=document.createElement('span');span.className='vv-mapa-icono';span.setAttribute('aria-hidden','true');
 span.innerHTML='<svg width="'+tam+'" height="'+tam+'" viewBox="-1 -3 36 36">'+forma+'<g transform="translate(6 6) scale(.8333)"><path d="'+s[2]+'" fill="none" stroke="'+g.trazo+'" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></g>'+marca+'</svg>';
 return span;
}
// Coordenadas pegadas de Google Maps («19.2433, -103.725» o un enlace con @19.24,-103.72).
function vvMapaCoordenadas(texto){
 const t=String(texto||'').trim();if(!t)return null;
 const m=t.match(/@(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?)/)||t.match(/(-?\d{1,2}(?:\.\d+)?)\s*[,;\s]\s*(-?\d{2,3}(?:\.\d+)?)/);
 if(!m)return null;let lat=Number(m[1]),lon=Number(m[2]);
 if(lat<0&&lon>0)[lat,lon]=[lon,lat];
 if(!(lat>=18.3&&lat<=19.6&&lon>=-105&&lon<=-103.3))return {fuera:true};
 return {lat,lon};
}
const vvMapaSinAcentos=t=>String(t||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().trim();
function vvMapaSimboloDe(t,porDefecto){
 const k=vvMapaSinAcentos(t);if(!k)return porDefecto;if(vvMapaSimbolos[k])return k;
 for(const [id,[nombre]] of Object.entries(vvMapaSimbolos))if(vvMapaSinAcentos(nombre).includes(k)||k.includes(id))return id;
 return porDefecto;
}
function vvMapaMunicipio(t){const k=vvMapaSinAcentos(t);return vvMapaMunicipios.find(m=>vvMapaSinAcentos(m)===k)||null}
// CSV sencillo con comillas; separa por coma o punto y coma.
function vvMapaCsv(texto){
 const filas=[];let fila=[],celda='',comillas=false;const sep=(texto.split('\n')[0].match(/;/g)||[]).length>(texto.split('\n')[0].match(/,/g)||[]).length?';':',';
 for(let i=0;i<texto.length;i++){const c=texto[i];
  if(comillas){if(c==='"'&&texto[i+1]==='"'){celda+='"';i++}else if(c==='"')comillas=false;else celda+=c}
  else if(c==='"')comillas=true;else if(c===sep){fila.push(celda);celda=''}else if(c==='\n'||c==='\r'){if(c==='\r'&&texto[i+1]==='\n')i++;fila.push(celda);if(fila.some(x=>x.trim()))filas.push(fila);fila=[];celda=''}else celda+=c}
 fila.push(celda);if(fila.some(x=>x.trim()))filas.push(fila);
 if(!filas.length)return [];const cab=filas[0].map(vvMapaSinAcentos);
 return filas.slice(1).map(f=>Object.fromEntries(cab.map((k,i)=>[k,(f[i]||'').trim()])));
}
const vvMapaCampo=(o,...nombres)=>{for(const n of nombres)if(o[n]!=null&&String(o[n]).trim()!=='')return String(o[n]).trim();return ''};
// Elementos desde un archivo: CSV con latitud y longitud, GeoJSON con puntos o KML de Google My Maps.
function vvMapaLeerArchivo(nombre,texto,simboloCapa){
 const salida=[],problemas=[];
 const agregar=(o,lat,lon,fila)=>{
  const titulo=vvMapaCampo(o,'titulo','nombre','name','title').slice(0,120);
  if(titulo.length<2){problemas.push(fila+': falta el nombre');return}
  if(!(lat>=18.3&&lat<=19.6&&lon>=-105&&lon<=-103.3)){problemas.push(fila+' («'+titulo+'»): la ubicación no está en Colima');return}
  const activo=/^(si|sí|true|1|activo|x)$/i.test(vvMapaCampo(o,'activo','activa','active'));
  const fecha=vvMapaCampo(o,'fecha','date');
  salida.push({titulo,descripcion:vvMapaCampo(o,'descripcion','description','notas').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim().slice(0,1500)||null,simbolo:vvMapaSimboloDe(vvMapaCampo(o,'simbolo','tipo','categoria','type'),simboloCapa),activo,municipio:vvMapaMunicipio(vvMapaCampo(o,'municipio')),localidad:vvMapaCampo(o,'localidad').slice(0,120)||null,lat:+lat.toFixed(6),lon:+lon.toFixed(6),ubicacion:'aproximada',fecha:/^\d{4}-\d{2}-\d{2}$/.test(fecha)?fecha:null});
 };
 if(/\.kml$/i.test(nombre)||/<kml[\s>]/i.test(texto)){
  const doc=new DOMParser().parseFromString(texto,'application/xml');
  [...doc.getElementsByTagName('Placemark')].forEach((p,i)=>{
   const g=t=>p.getElementsByTagName(t)[0]?.textContent?.trim()||'';
   const datos={name:g('name'),description:g('description')};
   for(const d of p.getElementsByTagName('Data'))datos[vvMapaSinAcentos(d.getAttribute('name'))]=d.getElementsByTagName('value')[0]?.textContent||'';
   for(const d of p.getElementsByTagName('SimpleData'))datos[vvMapaSinAcentos(d.getAttribute('name'))]=d.textContent||'';
   const c=p.getElementsByTagName('Point')[0]?.getElementsByTagName('coordinates')[0]?.textContent?.trim().split(',');
   if(!c){problemas.push('Lugar '+(i+1)+' («'+(datos.name||'sin nombre')+'»): no es un punto (las líneas y áreas aún no se pueden subir)');return}
   agregar(datos,Number(c[1]),Number(c[0]),'Lugar '+(i+1));
  });
 }else if(/\.(geo)?json$/i.test(nombre)||/^\s*\{/.test(texto)){
  const gj=JSON.parse(texto);
  (gj.features||[]).forEach((f,i)=>{
   const p=Object.fromEntries(Object.entries(f.properties||{}).map(([k,v])=>[vvMapaSinAcentos(k),v]));
   if(f.geometry?.type!=='Point'){problemas.push('Elemento '+(i+1)+': no es un punto (las líneas y áreas aún no se pueden subir)');return}
   agregar(p,Number(f.geometry.coordinates[1]),Number(f.geometry.coordinates[0]),'Elemento '+(i+1));
  });
 }else{
  vvMapaCsv(texto).forEach((o,i)=>{
   const coord=vvMapaCampo(o,'coordenadas');let lat=Number(vvMapaCampo(o,'latitud','lat','y')),lon=Number(vvMapaCampo(o,'longitud','lon','lng','long','x'));
   if(coord){const c=vvMapaCoordenadas(coord);if(c&&!c.fuera){lat=c.lat;lon=c.lon}}
   agregar(o,lat,lon,'Fila '+(i+2));
  });
 }
 return {salida,problemas};
}
function vvMapaDescargar(nombre,texto){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['﻿'+texto],{type:'text/csv;charset=utf-8'}));a.download=nombre;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}

// h = herramientas del tablero: client, nodo, boton, ventana, campo, elegir, aviso, contenido, titulo, pintar, estado.
async function vvTabMapa(h){
 const {client,nodo,boton,ventana,campo,elegir,aviso,contenido,estado}=h;
 const pintar=()=>h.pintar();
 if(!estado.mapa){
  nodo('p','Cargando la cartografía…','vv-tab-vacio',contenido);
  const [a,c,e,ed]=await Promise.all([client.from('vv_mapa_aportes').select('*').order('creado',{ascending:false}),client.from('vv_mapa_capas').select('*').order('creado',{ascending:false}),client.from('vv_mapa_elementos').select('*').order('creado',{ascending:false}),client.rpc('vv_mapa_soy_editor')]);
  const falta=[a,c,e].find(r=>r.error);
  estado.mapa=falta?{falta:falta.error.message}:{aportes:a.data||[],capas:c.data||[],elementos:e.data||[],editor:ed.data===true};
  if(!estado.mapaPestana)estado.mapaPestana='aportes';
  return pintar();
 }
 const M=estado.mapa,recargar=()=>{estado.mapa=null;pintar()};
 if(M.falta){nodo('p','La cartografía todavía no está activada en Supabase. Hay que correr el Paso 18 (Cartografía) en el editor SQL.','vv-tab-vacio',contenido);return}
 const pest=nodo('div','','vv-tab-pestanas',contenido);pest.setAttribute('role','tablist');
 for(const [id,t] of [['aportes','Aportes de talleres'],['capas','Capas propias'],['ayuda','Cómo se usa']]){const b=boton(pest,t,()=>{estado.mapaPestana=id;estado.mapaCapa='';pintar()},'vv-tab-pestana');b.setAttribute('role','tab');b.setAttribute('aria-selected',String(estado.mapaPestana===id))}
 const caja=nodo('article','','vv-tab-caja vv-mapa',contenido);
 const insignia=(padre,publicado)=>nodo('span',publicado?'Publicado':'Borrador','vv-mapa-estado'+(publicado?' vv-mapa-publicado':''),padre);
 const enlaceMapa=nodo('a','Ver la página del mapa ↗','vv-mapa-ver');enlaceMapa.href=new URL('../cartografia/',location.href).href;enlaceMapa.target='_blank';enlaceMapa.rel='noopener noreferrer';

 // ── Ayuda ──
 if(estado.mapaPestana==='ayuda'){
  nodo('h2','Cómo subir datos al mapa',null,caja);
  for(const [t,p] of [
   ['Aportes de talleres','Cada post-it de la lona o cada aporte de un taller se captura en «Aportes de talleres», uno por uno o con la plantilla CSV. La clave del post-it (L-12, P-3, A-7) ayuda a no repetir.'],
   ['Capas propias','Para un tema que ustedes investigan (fábricas, minas, ecocidios, derrames, iniciativas de cuidado) creen una capa y agreguen sus lugares. Cada lugar lleva un dibujo según su tipo. Pueden subir un archivo hecho en una hoja de cálculo (CSV con latitud y longitud), en Google My Maps (KML) o en QGIS (GeoJSON).'],
   ['Activo ahora','Marquen «Activo» en un derrame o ecocidio que sigue pasando. En el mapa aparece con un rombo rojo. Cuando termine, desmárquenlo.'],
   ['Ubicación','Copien las coordenadas en Google Maps (clic derecho sobre el lugar) y péguenlas. En problemáticas y conflictos usen ubicación aproximada: la casilla redondea a cerca de 1 km.'],
   ['Revisión y publicación','Todo empieza como borrador. Quien edita la cartografía revisa que no haya nombres de personas, teléfonos, domicilios ni lugares que pongan en riesgo a alguien, y lo publica. Al publicar, aparece en el mapa para cualquier persona que lo abra o lo recargue.']])
  {const s=nodo('section','','vv-mapa-ayuda',caja);nodo('h3',t,null,s);nodo('p',p,'vv-tab-gris',s)}
  const leyenda=nodo('div','','vv-mapa-simbolos',caja);
  for(const [id,[nombre]] of Object.entries(vvMapaSimbolos)){const x=nodo('span','',null,leyenda);x.append(vvMapaIcono(id,26));nodo('span',nombre,null,x)}
  const x=nodo('span','',null,leyenda);x.append(vvMapaIcono('derrame',26,true));nodo('span','Activo ahora (rombo rojo)',null,x);
  caja.append(enlaceMapa);return;
 }

 // ── Aportes de talleres ──
 if(estado.mapaPestana==='aportes'){
  nodo('h2','Aportes de talleres, lona y mapeo virtual',null,caja);
  nodo('p',M.editor?'Puedes capturar, revisar y publicar. Lo publicado aparece en el mapa.':'Lo que captures queda como borrador hasta que quien edita la cartografía lo revise y lo publique.','vv-tab-gris',caja);
  const acc=nodo('div','','vv-tab-acciones',caja);
  boton(acc,'＋ Nuevo aporte',()=>formularioAporte(),'vv-tab-primario');
  boton(acc,'⤓ Plantilla para varios aportes',()=>vvMapaDescargar('Plantilla aportes cartografia.csv','clave,tipo,tema,titulo,relato,municipio,localidad,coordenadas,ubicacion,origen,fecha\r\nP-1,problematica,agua,Descarga al río,Se ve espuma y huele mal,Colima,Colima,"19.2433, -103.7250",aproximada,lona,2026-12-14\r\n'));
  const subir=nodo('label','⤒ Cargar plantilla llena','vv-mapa-subir',acc);const archivo=nodo('input','','',subir);archivo.type='file';archivo.accept='.csv,text/csv';
  archivo.onchange=async()=>{const f=archivo.files[0];archivo.value='';if(f)await cargarAportes(await f.text())};
  acc.append(enlaceMapa);
  const filtro=elegir(caja,'Mostrar',[['todos','Todos'],['borrador','Borradores'],['publicado','Publicados']],estado.mapaFiltro||'todos');filtro.onchange=()=>{estado.mapaFiltro=filtro.value;pintar()};
  const lista=M.aportes.filter(x=>!estado.mapaFiltro||estado.mapaFiltro==='todos'||(estado.mapaFiltro==='publicado')===x.publicado);
  if(!lista.length)nodo('p','Todavía no hay aportes aquí.','vv-tab-gris',caja);
  for(const x of lista){
   const r=nodo('div','','vv-tab-recurso vv-mapa-fila',caja);
   const p=nodo('span','','vv-mapa-punto',r);p.style.background=vvMapaCapasAporte[x.capa]?.[2]||'#999';
   const t=nodo('div','',null,r);t.style.flex='1';nodo('strong',(x.clave?x.clave+' · ':'')+x.titulo,null,t);
   nodo('small',[vvMapaCapasAporte[x.capa]?.[0],vvMapaTemas[x.tema],[x.localidad,x.municipio].filter(Boolean).join(', ')||vvMapaUbicacion[x.ubicacion],vvMapaOrigen[x.origen],x.fecha].filter(Boolean).join(' · '),'vv-tab-gris',t);
   insignia(r,x.publicado);
   const puede=M.editor||(!x.publicado&&x.creado_por===h.yo);
   if(puede)boton(r,'Editar',()=>formularioAporte(x),'vv-mapa-boton');
   if(M.editor)boton(r,x.publicado?'Retirar':'Publicar',async()=>{const q=await client.from('vv_mapa_aportes').update({publicado:!x.publicado}).eq('id',x.id);if(q.error)return aviso('No se pudo cambiar: '+q.error.message);aviso(x.publicado?'Aporte retirado del mapa.':'Aporte publicado en el mapa.');recargar()},x.publicado?'vv-mapa-boton':'vv-tab-primario');
  }
  return;
 }

 // ── Capas propias ──
 const capa=M.capas.find(c=>c.id===estado.mapaCapa);
 if(!capa){
  nodo('h2','Capas propias del colectivo',null,caja);
  nodo('p','Una capa reúne lugares de un mismo tema: fábricas, minas, ecocidios, derrames o iniciativas de cuidado. Cada lugar se ve en el mapa con su dibujo.','vv-tab-gris',caja);
  const acc=nodo('div','','vv-tab-acciones',caja);boton(acc,'＋ Nueva capa',()=>formularioCapa(),'vv-tab-primario');acc.append(enlaceMapa);
  if(!M.capas.length)nodo('p','Todavía no hay capas propias.','vv-tab-gris',caja);
  for(const c of M.capas){
   const r=nodo('div','','vv-tab-recurso vv-mapa-fila',caja);r.append(vvMapaIcono(c.simbolo,30));
   const t=nodo('div','',null,r);t.style.flex='1';nodo('strong',c.nombre,null,t);nodo('small',M.elementos.filter(e=>e.capa_id===c.id).length+' lugares'+(c.fuente?' · '+c.fuente:''),'vv-tab-gris',t);
   insignia(r,c.publicado);boton(r,'Abrir',()=>{estado.mapaCapa=c.id;pintar()},'vv-tab-primario');
  }
  return;
 }
 const propios=M.elementos.filter(e=>e.capa_id===capa.id);
 const puedeCapa=M.editor||(!capa.publicado&&capa.creado_por===h.yo),puedeElementos=M.editor||!capa.publicado;
 boton(caja,'← Todas las capas',()=>{estado.mapaCapa='';pintar()},'vv-mapa-boton');
 const cab=nodo('div','','vv-mapa-cabeza',caja);cab.append(vvMapaIcono(capa.simbolo,40));const ct=nodo('div','',null,cab);nodo('h2',capa.nombre,null,ct);insignia(ct,capa.publicado);
 if(capa.descripcion)nodo('p',capa.descripcion,null,caja);
 nodo('p',[capa.fuente&&'Fuente: '+capa.fuente,capa.fecha&&'Fecha: '+capa.fecha].filter(Boolean).join(' · ')||'Sin fuente registrada.','vv-tab-gris',caja);
 const acc=nodo('div','','vv-tab-acciones',caja);
 if(puedeElementos){
  boton(acc,'＋ Lugar',()=>formularioElemento({},capa),'vv-tab-primario');
  const subir=nodo('label','⤒ Subir archivo (CSV, KML o GeoJSON)','vv-mapa-subir',acc);const archivo=nodo('input','','',subir);archivo.type='file';archivo.accept='.csv,.kml,.geojson,.json';
  archivo.onchange=async()=>{const f=archivo.files[0];archivo.value='';if(f)await subirArchivo(f,capa)};
  boton(acc,'⤓ Plantilla',()=>vvMapaDescargar('Plantilla capa '+capa.nombre.replace(/[^\p{L}\p{N} ]/gu,'')+'.csv','titulo,descripcion,tipo,coordenadas,municipio,localidad,activo,fecha\r\nIngenio azucarero,Descarga de vinazas al río,fabrica,"19.1234, -103.9000",Tecomán,Tecomán,si,2026-12-01\r\n'));
 }
 if(puedeCapa)boton(acc,'Editar capa',()=>formularioCapa(capa),'vv-mapa-boton');
 if(M.editor)boton(acc,capa.publicado?'Retirar del mapa':'Publicar en el mapa',async()=>{const q=await client.from('vv_mapa_capas').update({publicado:!capa.publicado}).eq('id',capa.id);if(q.error)return aviso('No se pudo cambiar: '+q.error.message);aviso(capa.publicado?'Capa retirada del mapa.':'Capa publicada: ya aparece en el mapa.');recargar()},capa.publicado?'vv-mapa-boton':'vv-tab-primario');
 if(!puedeElementos)nodo('p','Esta capa ya está publicada. Para cambiarla, pide a quien edita la cartografía que la retire o que haga el cambio.','vv-tab-gris',caja);
 if(!propios.length)nodo('p','Esta capa todavía no tiene lugares.','vv-tab-gris',caja);
 for(const e of propios){
  const r=nodo('div','','vv-tab-recurso vv-mapa-fila',caja);r.append(vvMapaIcono(e.simbolo,30,e.activo));
  const t=nodo('div','',null,r);t.style.flex='1';nodo('strong',e.titulo,null,t);nodo('small',[vvMapaSimbolos[e.simbolo]?.[0],[e.localidad,e.municipio].filter(Boolean).join(', '),e.activo?'Activo ahora':'',e.fecha].filter(Boolean).join(' · '),'vv-tab-gris',t);
  if(puedeElementos){
   boton(r,e.activo?'Ya no está activo':'Marcar activo',async()=>{const q=await client.from('vv_mapa_elementos').update({activo:!e.activo}).eq('id',e.id);if(q.error)return aviso('No se pudo cambiar: '+q.error.message);recargar()},'vv-mapa-boton');
   boton(r,'Editar',()=>formularioElemento(e,capa),'vv-mapa-boton');
  }
 }

 // ── Formularios ──
 function ubicacionCampos(f,x,redondearPorDefecto){
  const dos=nodo('div','','vv-tab-dos',f);
  const mu=elegir(dos,'Municipio',[['','—'],...vvMapaMunicipios.map(m=>[m,m])],x.municipio||'');
  const lo=campo(dos,'Localidad o colonia (opcional)','text',x.localidad||'');lo.maxLength=120;
  const co=campo(f,'Coordenadas (cópialas en Google Maps con clic derecho y pégalas aquí)','text',x.lat!=null?x.lat+', '+x.lon:'');co.placeholder='19.2433, -103.7250';
  const rL=nodo('label','','vv-tab-mio vv-tab-check',f);const red=nodo('input','','',rL);red.type='checkbox';red.checked=redondearPorDefecto;nodo('span','Mostrar ubicación aproximada (redondea a cerca de 1 km para proteger el lugar y a las personas)',null,rL);
  return ()=>{const c=vvMapaCoordenadas(co.value);if(co.value.trim()&&!c)throw new Error('No entendí las coordenadas. Pégalas como 19.2433, -103.7250.');if(c?.fuera)throw new Error('Esas coordenadas quedan fuera de Colima.');
   const p=c&&red.checked?{lat:Math.round(c.lat*100)/100,lon:Math.round(c.lon*100)/100}:c;return {municipio:mu.value||null,localidad:lo.value.trim()||null,lat:p?p.lat:null,lon:p?p.lon:null,ubicacion:red.checked?'aproximada':'revisada'}};
 }
 function formularioAporte(x={}){
  const d=ventana(x.id?'Editar aporte':'Nuevo aporte');const f=nodo('form','','vv-tab-form',d);
  nodo('p','Sin nombres de personas, teléfonos, domicilios ni datos de niñas, niños o adolescentes.','vv-tab-gris',f);
  const dos=nodo('div','','vv-tab-dos',f);
  const cp=elegir(dos,'Tipo',Object.entries(vvMapaCapasAporte).map(([k,v])=>[k,v[0]]),x.capa||'problematica');
  const cl=campo(dos,'Clave del post-it (opcional)','text',x.clave||'');cl.placeholder='P-12';cl.maxLength=6;
  const tres=nodo('div','','vv-tab-dos',f);
  const tm=elegir(tres,'Tema',[['','—'],...Object.entries(vvMapaTemas)],x.tema||'');
  const tr=elegir(tres,'Tema relacionado (opcional)',[['','—'],...Object.entries(vvMapaTemas)],x.tema_relacionado||'');
  const ti=campo(f,'¿Qué pasa? (título corto)','text',x.titulo||'');ti.required=true;ti.maxLength=120;
  const re=campo(f,'Relato (opcional)','textarea',x.relato||'');re.maxLength=1500;
  const ub=elegir(f,'Ubicación',[['punto','Un lugar en el mapa'],['general','Todo Colima'],['sin','No sé dónde']],x.ubicacion==='general'||x.ubicacion==='sin'?x.ubicacion:'punto');
  const leerUbicacion=ubicacionCampos(f,x,x.id?x.ubicacion==='aproximada':(x.capa||'problematica')==='problematica');
  const cuatro=nodo('div','','vv-tab-tres',f);
  const es=elegir(cuatro,'Si es acción: estado',[['','—'],...Object.entries(vvMapaEstado)],x.estado_accion||'');
  const or=elegir(cuatro,'Origen',Object.entries(vvMapaOrigen),x.origen||'taller');
  const fe=campo(cuatro,'Fecha','date',x.fecha||'');
  let pub=null;if(M.editor){const l=nodo('label','','vv-tab-mio vv-tab-check',f);pub=nodo('input','','',l);pub.type='checkbox';pub.checked=!!x.publicado;nodo('span','Publicado en el mapa',null,l)}
  const acc=nodo('div','','vv-tab-acciones',f);nodo('button','Guardar','vv-tab-primario',acc).type='submit';
  if(x.id)boton(acc,'Borrar aporte',async()=>{if(!await vvPreguntarEnPagina('¿Borrar «'+x.titulo+'»? No se puede deshacer.','Sí, borrar','Borrar aporte'))return;const q=await client.from('vv_mapa_aportes').delete().eq('id',x.id);if(q.error)return aviso('No se pudo borrar: '+q.error.message);d.close();aviso('Aporte borrado.');recargar()},'vv-mapa-boton');
  f.onsubmit=async ev=>{ev.preventDefault();
   let lugar;try{lugar=leerUbicacion()}catch(err){return aviso(err.message)}
   const clave=cl.value.trim().toUpperCase().replace(/\s/g,'');if(clave&&!/^[LPA]-[0-9]{1,4}$/.test(clave))return aviso('La clave debe verse como L-12, P-3 o A-7.');
   let ubicacion=ub.value==='punto'?lugar.ubicacion:ub.value;if(ub.value==='punto'&&lugar.lat==null)return aviso('Pega las coordenadas del lugar o elige «Todo Colima» o «No sé dónde».');
   const datos={capa:cp.value,clave:clave||null,tema:tm.value||null,tema_relacionado:tr.value||null,titulo:ti.value.trim(),relato:re.value.trim()||null,municipio:lugar.municipio,localidad:lugar.localidad,lat:ub.value==='punto'?lugar.lat:null,lon:ub.value==='punto'?lugar.lon:null,ubicacion,estado_accion:cp.value==='accion'?(es.value||null):null,origen:or.value,fecha:fe.value||null};
   if(pub)datos.publicado=pub.checked;
   const q=x.id?await client.from('vv_mapa_aportes').update(datos).eq('id',x.id):await client.from('vv_mapa_aportes').insert(datos);
   if(q.error)return aviso('No se pudo guardar: '+q.error.message);
   d.close();aviso(x.id?'Aporte actualizado.':datos.publicado?'Aporte guardado y publicado.':'Aporte guardado como borrador.');recargar()};
 }
 async function cargarAportes(texto){
  const filas=vvMapaCsv(texto),ok=[],mal=[];
  filas.forEach((o,i)=>{const n='Fila '+(i+2);
   const tipo=vvMapaSinAcentos(vvMapaCampo(o,'tipo','capa')).replace('accion','accion');const capaA=['lugar','problematica','accion'].find(k=>tipo.startsWith(k.slice(0,4)));
   const titulo=vvMapaCampo(o,'titulo','que pasa','nombre').slice(0,120);
   if(!capaA)return mal.push(n+': el tipo debe ser lugar, problemática o acción');if(titulo.length<2)return mal.push(n+': falta el título');
   const clave=vvMapaCampo(o,'clave').toUpperCase().replace(/\s/g,'');if(clave&&!/^[LPA]-[0-9]{1,4}$/.test(clave))return mal.push(n+': la clave «'+clave+'» no tiene la forma P-12');
   const tema=Object.keys(vvMapaTemas).find(k=>vvMapaSinAcentos(vvMapaCampo(o,'tema')).startsWith(k.slice(0,4)))||null;
   const c=vvMapaCoordenadas(vvMapaCampo(o,'coordenadas')||(vvMapaCampo(o,'latitud','lat')+', '+vvMapaCampo(o,'longitud','lon','lng')));
   let ubic=vvMapaSinAcentos(vvMapaCampo(o,'ubicacion'));ubic=['revisada','aproximada','general','sin'].find(k=>ubic.startsWith(k))||(c&&!c.fuera?'aproximada':'sin');
   if(c?.fuera)return mal.push(n+': las coordenadas quedan fuera de Colima');
   if(['revisada','aproximada'].includes(ubic)&&!c)return mal.push(n+': falta la ubicación (o escribe «general» o «sin» en ubicación)');
   const p=c&&ubic==='aproximada'?{lat:Math.round(c.lat*100)/100,lon:Math.round(c.lon*100)/100}:c;
   const origen=['taller','lona','virtual'].find(k=>vvMapaSinAcentos(vvMapaCampo(o,'origen')).startsWith(k))||'taller';
   const fecha=vvMapaCampo(o,'fecha');
   ok.push({capa:capaA,clave:clave||null,tema,titulo,relato:vvMapaCampo(o,'relato').slice(0,1500)||null,municipio:vvMapaMunicipio(vvMapaCampo(o,'municipio')),localidad:vvMapaCampo(o,'localidad').slice(0,120)||null,lat:['revisada','aproximada'].includes(ubic)?p.lat:null,lon:['revisada','aproximada'].includes(ubic)?p.lon:null,ubicacion:ubic,origen,fecha:/^\d{4}-\d{2}-\d{2}$/.test(fecha)?fecha:null});
  });
  if(!ok.length)return aviso('No encontré aportes válidos. '+mal.slice(0,3).join(' · '));
  if(ok.length>300)return aviso('Son '+ok.length+' aportes; sube como máximo 300 por archivo.');
  if(!await vvPreguntarEnPagina('Se guardarán '+ok.length+' aportes como borrador.'+(mal.length?'\n\nNo se guardarán '+mal.length+' filas:\n'+mal.slice(0,8).join('\n'):''),'Sí, guardar','Guardar aportes'))return;
  const q=await client.from('vv_mapa_aportes').insert(ok);if(q.error)return aviso('No se pudo guardar: '+q.error.message);
  aviso(ok.length+' aportes guardados como borrador.'+(mal.length?' '+mal.length+' filas tenían problemas.':''));recargar();
 }
 function formularioCapa(c={}){
  const d=ventana(c.id?'Editar capa':'Nueva capa');const f=nodo('form','','vv-tab-form',d);
  const n=campo(f,'Nombre de la capa','text',c.nombre||'');n.required=true;n.maxLength=80;n.placeholder='Fábricas que contaminan';
  const de=campo(f,'¿Qué muestra y por qué la hicieron?','textarea',c.descripcion||'');de.maxLength=1500;
  const dos=nodo('div','','vv-tab-dos',f);const fu=campo(dos,'Fuente','text',c.fuente||'');fu.maxLength=300;fu.placeholder='Recorridos de Volcán Vivo, 2026';const fe=campo(dos,'Fecha','date',c.fecha||'');
  const si=elegir(f,'Dibujo por defecto (cada lugar puede llevar otro)',Object.entries(vvMapaSimbolos).map(([k,v])=>[k,v[0]]),c.simbolo||'fabrica');
  const vista=nodo('div','','vv-mapa-vista',f);const ver=()=>vista.replaceChildren(vvMapaIcono(si.value,40));si.onchange=ver;ver();
  const acc=nodo('div','','vv-tab-acciones',f);nodo('button','Guardar','vv-tab-primario',acc).type='submit';
  if(c.id)boton(acc,'Borrar capa',async()=>{if(!await vvPreguntarEnPagina('¿Borrar la capa «'+c.nombre+'» y sus '+M.elementos.filter(e=>e.capa_id===c.id).length+' lugares? No se puede deshacer.','Sí, borrar capa','Borrar capa'))return;const q=await client.from('vv_mapa_capas').delete().eq('id',c.id);if(q.error)return aviso('No se pudo borrar: '+q.error.message);d.close();estado.mapaCapa='';aviso('Capa borrada.');recargar()},'vv-mapa-boton');
  f.onsubmit=async ev=>{ev.preventDefault();
   const datos={nombre:n.value.trim(),descripcion:de.value.trim()||null,fuente:fu.value.trim()||null,fecha:fe.value||null,simbolo:si.value};
   const q=c.id?await client.from('vv_mapa_capas').update(datos).eq('id',c.id):await client.from('vv_mapa_capas').insert(datos).select().single();
   if(q.error)return aviso('No se pudo guardar: '+q.error.message);
   d.close();if(!c.id&&q.data?.id)estado.mapaCapa=q.data.id;aviso(c.id?'Capa actualizada.':'Capa creada. Ahora agrega sus lugares.');recargar()};
 }
 function formularioElemento(e,capaE){
  const d=ventana(e.id?'Editar lugar':'Nuevo lugar en «'+capaE.nombre+'»');const f=nodo('form','','vv-tab-form',d);
  nodo('p','Sin nombres de personas, teléfonos ni domicilios particulares.','vv-tab-gris',f);
  const ti=campo(f,'Nombre','text',e.titulo||'');ti.required=true;ti.maxLength=120;ti.placeholder='Ingenio, mina, tiradero…';
  const de=campo(f,'Qué pasa ahí (opcional)','textarea',e.descripcion||'');de.maxLength=1500;
  const fila=nodo('div','','vv-mapa-elegir',f);const si=elegir(fila,'Dibujo',Object.entries(vvMapaSimbolos).map(([k,v])=>[k,v[0]]),e.simbolo||capaE.simbolo);
  const aL=nodo('label','','vv-tab-mio vv-tab-check',f);const ac=nodo('input','','',aL);ac.type='checkbox';ac.checked=!!e.activo;nodo('span','Activo ahora (derrame o ecocidio que sigue pasando)',null,aL);
  const vista=nodo('div','','vv-mapa-vista',fila);const ver=()=>vista.replaceChildren(vvMapaIcono(si.value,40,ac.checked));si.onchange=ac.onchange=ver;ver();
  const leerUbicacion=ubicacionCampos(f,e,e.id?e.ubicacion==='aproximada':['dano','otro'].includes(vvMapaSimbolos[capaE.simbolo]?.[1]));
  const fe=campo(f,'Fecha (opcional)','date',e.fecha||'');
  const acc=nodo('div','','vv-tab-acciones',f);nodo('button','Guardar','vv-tab-primario',acc).type='submit';
  if(e.id)boton(acc,'Borrar lugar',async()=>{if(!await vvPreguntarEnPagina('¿Borrar «'+e.titulo+'»?','Sí, borrar','Borrar lugar'))return;const q=await client.from('vv_mapa_elementos').delete().eq('id',e.id);if(q.error)return aviso('No se pudo borrar: '+q.error.message);d.close();aviso('Lugar borrado.');recargar()},'vv-mapa-boton');
  f.onsubmit=async ev=>{ev.preventDefault();
   let lugar;try{lugar=leerUbicacion()}catch(err){return aviso(err.message)}
   if(lugar.lat==null)return aviso('Pega las coordenadas del lugar.');
   const datos={titulo:ti.value.trim(),descripcion:de.value.trim()||null,simbolo:si.value,activo:ac.checked,...lugar,fecha:fe.value||null};
   const q=e.id?await client.from('vv_mapa_elementos').update(datos).eq('id',e.id):await client.from('vv_mapa_elementos').insert({...datos,capa_id:capaE.id});
   if(q.error)return aviso('No se pudo guardar: '+q.error.message);
   d.close();aviso(e.id?'Lugar actualizado.':'Lugar agregado.');recargar()};
 }
 async function subirArchivo(f,capaE){
  if(f.size>5e6)return aviso('El archivo pesa más de 5 MB. Divídelo en partes.');
  let r;try{r=vvMapaLeerArchivo(f.name,await f.text(),capaE.simbolo)}catch(err){return aviso('No pude leer el archivo: '+(err.message||'revisa el formato'))}
  if(!r.salida.length)return aviso('No encontré lugares que se puedan subir. '+r.problemas.slice(0,3).join(' · '));
  if(r.salida.length>500)return aviso('Son '+r.salida.length+' lugares; sube como máximo 500 por archivo.');
  const tipos=Object.entries(r.salida.reduce((o,x)=>(o[x.simbolo]=(o[x.simbolo]||0)+1,o),{})).map(([k,n])=>n+' '+vvMapaSimbolos[k][0].toLowerCase()).join(', ');
  if(!await vvPreguntarEnPagina('Se agregarán '+r.salida.length+' lugares a «'+capaE.nombre+'» ('+tipos+'). Su ubicación se guarda como aproximada.'+(r.problemas.length?'\n\nNo se agregarán '+r.problemas.length+':\n'+r.problemas.slice(0,8).join('\n'):''),'Sí, agregar','Agregar lugares'))return;
  const q=await client.from('vv_mapa_elementos').insert(r.salida.map(x=>({...x,capa_id:capaE.id})));
  if(q.error)return aviso('No se pudo subir: '+q.error.message);
  aviso(r.salida.length+' lugares agregados.'+(r.problemas.length?' '+r.problemas.length+' no se pudieron leer.':''));recargar();
 }
}
// Una tarea conserva su ID. La proyección trae únicamente los ámbitos que permite la base.
const vvTiposProyecto01100=Object.freeze({propio:'Proyecto propio',externo_acompanado:'Proceso externo acompañado',representacion:'Representación'})
const vvTipoProyecto01100=p=>Object.hasOwn(vvTiposProyecto01100,p?.tipo_proyecto)?p.tipo_proyecto:p?.slug==='cumbre-climatica-juvenil'?'externo_acompanado':p?.slug==='representacion-de-sociedad-civil-en-el-consejo-estatal-de-cambio-clima'?'representacion':'propio'
const vvErrorPendiente01100=e=>['PGRST202','42703','42883'].includes(e?.code)
const vvIdsTarea01100=t=>t.conjunta?t.proyectos_ids:[t.proyecto_id]
const vvEnProyecto01100=(t,id)=>vvIdsTarea01100(t).includes(id)
async function vvLeerTipos01100(cliente,ids){
 if(!ids.length)return {disponible:true,filas:[]}
 const filas=[]
 for(let i=0;i<ids.length;i+=80){
  const r=await cliente.from('vv_proyectos_equipo').select('id,tipo_proyecto,descripcion_corta').in('id',ids.slice(i,i+80))
  if(vvErrorPendiente01100(r.error))return {disponible:false,filas:[]}
  if(r.error)throw r.error
  if(!Array.isArray(r.data))throw Error('No se confirmó la clasificación de proyectos.')
  filas.push(...r.data)
 }
 return {disponible:true,filas}
}
async function vvLeerConjuntas01100(cliente,ids){
 if(!ids.length)return {disponible:true,filas:[]}
 const r=await cliente.rpc('vv_tareas_conjuntas_01100',{p_proyectos:ids})
 if(vvErrorPendiente01100(r.error))return {disponible:false,filas:[]}
 if(r.error)throw r.error
 if(!Array.isArray(r.data))throw Error('No se recibió una lista válida de tareas conjuntas.')
 const permitidos=new Set(ids)
 const filas=r.data.flatMap(t=>{
  if(!t?.id||!Array.isArray(t.proyectos_ids))return []
  const proyectos_ids=[...new Set(t.proyectos_ids.filter(id=>permitidos.has(id)))]
  if(!proyectos_ids.length)return []
  return [{...t,proyectos_ids,conjunta:true,proyecto_id:proyectos_ids.includes(t.proyecto_id)?t.proyecto_id:proyectos_ids[0]}]
 })
 return {disponible:true,filas}
}
function vvCombinarTareas01100(ordinarias,conjuntas){
 const porTarea=new Map(ordinarias.map(t=>[t.id,t]))
 for(const t of conjuntas)porTarea.set(t.id,t)
 return [...porTarea.values()]
}
// Especies ganadas en Enfoque. Cada tarea completada suma una especie; el tiempo solo llena el círculo.
// Regla de datos: el registro solo crece. Ningún cambio de diseño, tarea reabierta u oculta quita una especie.
const vvEspeciesFuentes={
 parota:['UACh, monografía de semillas forestales','https://rngr.net/publications/semillas-de-especies-forestales/monografias/enterolobium-cyclocarpum-jacq.-griseb.-mimosaceae/at_download/file'],
 rosamorada:['UACh, monografía de semillas forestales','https://npn.rngr.net/publications/semillas-de-especies-forestales/monografias/tabebuia-rosea-berol-dc-bignoniaceae/at_download/file'],
 primavera:['J. K. Francis, árboles de Puerto Rico','https://npn.rngr.net/publications/arboles-de-puerto-rico/tabebuia-donnell-smithii/at_download/file'],
 guasima:['CONAFOR, ficha de la guásima','https://idefor.cnf.gob.mx/documents/1502/download'],
 garrobo:['Vélez-Hernández et al., 2012','https://www.redalyc.org/pdf/1730/173024970003.pdf'],
 ciruelo:['Mandujano et al., 1994, selva seca de Jalisco','https://revistas.ucr.ac.cr/index.php/rbt/article/download/22466/22630/53285'],
 iguana:['Morales Mávil, 2010, UNAM','https://ru.dgb.unam.mx/bitstream/20.500.14330/TES01000665633/3/0665633_A1.pdf'],
 chachalaca:['BirdLife International','https://datazone.birdlife.org/species/factsheet/west-mexican-chachalaca-ortalis-poliocephala/details'],
 parotaSelva:['Pineda-Herrera et al., 2017','https://core.ac.uk/download/228949385.pdf'],
 rosaSelva:['Pineda-Herrera et al., 2016','https://www.redalyc.org/pdf/416/41647012003.pdf'],
 tecoman:['Selva baja de Tecomán, Madera y Bosques, 2021','https://www.scielo.org.mx/pdf/mb/v27n1/2448-7597-mb-27-01-e2712091-s1.pdf'],
 iguanaMancha:['Iguana verde en La Mancha, UADY','https://www.revista.ccba.uady.mx/ojs/index.php/TSA/article/download/1280/1272'],
 tlacuache:['Therya ixmana, tlacuaches de México','https://theryaixmana.mastozoologiamexicana.com/index.php/theryaixmana/article/download/241/250/4530'],
 colima:['Estrategia estatal de biodiversidad de Colima','https://admiweb.col.gob.mx/archivos_prensa/banco_img/file_63d934cc850c6_EstrategiaECUSBEC.pdf']
}
// El orden es el orden en que se ganan. «bioma» solo aparece cuando una fuente de la ficha lo respalda.
const vvEspecies=[
 {id:'parota',nombre:'Parota',ciencia:'Enterolobium cyclocarpum',tipo:'planta',texto:'Árbol de 20 a 30 metros que pierde sus hojas cada año. Su vaina enroscada tiene forma de oreja. Los árboles adultos resisten el fuego y la sequía, y por eso se usa en restauración.',bioma:'Selva mediana subcaducifolia',fuentes:['parota','parotaSelva'],
  dibujo:'<path d="M30 57c1-9 0-15-3-22l4-1 2 7 5-8 3 2c-5 7-6 13-5 22z" fill="#7A5238"/><path d="M4 30c0-7 6-10 11-10 2-7 9-11 17-11s15 4 17 11c6 0 11 4 11 10 0 5-5 7-10 6-4 3-9 3-12 0-4 2-9 2-12 0-4 3-9 3-12 0-5 1-10-1-10-6z" fill="#386641"/><path d="M11 26c2-3 6-4 9-2 2-6 8-9 14-8 5 1 9 4 10 8 4-1 7 0 9 3" fill="none" stroke="#7FA65A" stroke-width="4" stroke-linecap="round"/><path d="M53 45c4 0 7 3 7 6s-3 6-7 6-6-3-6-5 2-4 4-3 2 3 0 3" fill="none" stroke="#5A3726" stroke-width="3.4" stroke-linecap="round"/><path d="M12 58h34" stroke="#A9825E" stroke-width="2.4" stroke-linecap="round"/>'},
 {id:'garrobo',nombre:'Garrobo',ciencia:'Ctenosaura pectinata',tipo:'animal',texto:'Iguana negra endémica de México y especie amenazada. En la selva seca de Jalisco come frutos de ciruelo y deja las semillas lejos del árbol.',bioma:'Selva baja caducifolia',fuentes:['garrobo','ciruelo'],
  dibujo:'<path d="M3 55h58" stroke="#A9825E" stroke-width="5" stroke-linecap="round"/><path d="M27 43C16 45 8 42 5 31c-1-5 2-8 5-6-2 7 5 11 17 9z" fill="#4A4A55"/><path d="M8 32l5-2M10 38l4-4M16 42l2-6M22 44l1-7" stroke="#C9BFA6" stroke-width="2"/><path d="M23 35c6-7 18-8 25-5 5-5 12-4 13 1 0 4-4 6-9 6-4 7-20 9-29 5z" fill="#4A4A55"/><path d="M27 32l1-5 3 3 2-5 3 4 3-5 2 5 3-3 1 4z" fill="#2E2747"/><path d="M29 40l-4 11h-5M46 38l3 12h5" fill="none" stroke="#4A4A55" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="55" cy="30" r="1.7" fill="#F2C14E"/><path d="M34 35c4 3 9 3 13 0" fill="none" stroke="#8A8794" stroke-width="2" stroke-linecap="round"/>'},
 {id:'primavera',nombre:'Primavera',ciencia:'Roseodendron donnell-smithii',tipo:'planta',texto:'Árbol de la familia de las bignonias, conocido por sus flores amarillas. Crece de forma natural en suelos aluviales y en suelos de ceniza volcánica.',fuentes:['primavera'],
  dibujo:'<path d="M29 58c1-10 0-16-6-25l3-2 6 9 6-12 3 2-6 15c-1 4-1 8 0 13z" fill="#8A6547"/><g fill="#E0A100"><circle cx="17" cy="28" r="9"/><circle cx="46" cy="26" r="10"/><circle cx="32" cy="15" r="11"/><circle cx="32" cy="29" r="8"/></g><g fill="#FFD84D"><circle cx="14" cy="25" r="4"/><circle cx="22" cy="20" r="4.5"/><circle cx="30" cy="11" r="5"/><circle cx="39" cy="16" r="4.5"/><circle cx="48" cy="22" r="5"/><circle cx="33" cy="26" r="4"/><circle cx="43" cy="30" r="3.5"/></g><path d="M16 58h32" stroke="#A9825E" stroke-width="2.4" stroke-linecap="round"/><g fill="#E0A100"><circle cx="20" cy="55" r="2"/><circle cx="44" cy="55" r="2"/><circle cx="50" cy="57" r="1.6"/></g>'},
 {id:'tlacuache',nombre:'Tlacuache',ciencia:'Didelphis virginiana',tipo:'animal',texto:'Marsupial que forma parte de la fauna de Colima. Los tlacuaches encuentran alimento y refugio en la guásima, otra especie de esta colección.',fuentes:['tlacuache','guasima','colima'],
  dibujo:'<path d="M14 45C4 47 2 38 7 33c4-4 9-1 7 3" fill="none" stroke="#D99A93" stroke-width="3.6" stroke-linecap="round"/><path d="M12 47c-1-13 9-21 21-20 9 1 14 7 14 14 0 5-3 8-8 8H15z" fill="#8D8791"/><path d="M17 38c3-6 9-9 15-8M20 44c3-6 8-8 13-8" fill="none" stroke="#B9B3BC" stroke-width="2.4" stroke-linecap="round"/><path d="M36 31c5-6 12-5 15 0l10 9c1 2-1 4-4 4H44c-6 0-10-7-8-13z" fill="#FBF6EE" stroke="#8D8791" stroke-width="1.6"/><circle cx="39" cy="28" r="4.6" fill="#3B3440"/><circle cx="49" cy="27" r="4" fill="#3B3440"/><circle cx="50" cy="35" r="2" fill="#2E2747"/><circle cx="60" cy="40" r="2.2" fill="#CE7581"/><path d="M19 48v6h-4M29 49v5h-4M41 48v6h5" fill="none" stroke="#6D6671" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 58h54" stroke="#A9825E" stroke-width="2.4" stroke-linecap="round"/>'},
 {id:'rosamorada',nombre:'Rosamorada',ciencia:'Tabebuia rosea',tipo:'planta',texto:'Árbol que pierde sus hojas y da flores grandes de color rosa lavanda, a veces moradas o blancas. Es una especie melífera, es decir, alimenta a las abejas.',bioma:'Selva mediana subcaducifolia y selva baja caducifolia',fuentes:['rosamorada','rosaSelva','tecoman'],
  dibujo:'<path d="M29 58c1-11 0-17-5-25l3-2 5 9 6-10 3 2-5 13c-1 4-1 8 0 13z" fill="#7A5B4C"/><g fill="#B65C8E"><circle cx="18" cy="27" r="10"/><circle cx="45" cy="28" r="10"/><circle cx="32" cy="16" r="12"/><circle cx="32" cy="30" r="7"/></g><g fill="#F0A9CB"><circle cx="15" cy="23" r="4"/><circle cx="23" cy="29" r="3.6"/><circle cx="27" cy="12" r="5"/><circle cx="37" cy="17" r="5"/><circle cx="47" cy="24" r="4.4"/><circle cx="41" cy="32" r="3.4"/></g><path d="M16 58h32" stroke="#A9825E" stroke-width="2.4" stroke-linecap="round"/><path d="M49 49l7 2 2 4-5 1zM12 51l5-2 1 5-4 1z" fill="#D982AE"/>'},
 {id:'chachalaca',nombre:'Chachalaca',ciencia:'Ortalis poliocephala',tipo:'animal',texto:'Ave endémica de México, de la vertiente del Pacífico. Come frutos de ciruelo en la selva seca y deja las semillas lejos del árbol.',bioma:'Selva baja caducifolia',fuentes:['chachalaca','ciruelo'],
  dibujo:'<path d="M3 50c18-3 38-3 58 1" fill="none" stroke="#7A5238" stroke-width="4" stroke-linecap="round"/><path d="M24 39L4 59l7 1 20-15z" fill="#5C5347"/><path d="M7 57l5 1" stroke="#E9D3A7" stroke-width="3"/><path d="M20 38c2-10 11-15 20-14l5-9c3-5 11-4 11 2 0 4-3 6-5 9-1 13-9 20-19 19-7 0-13-2-12-7z" fill="#8B7355"/><path d="M27 44c8 2 17-2 20-11 1 9-6 16-14 15z" fill="#E7CDA0"/><path d="M24 36c5-5 11-6 16-3-3 6-10 8-16 3z" fill="#6B5940"/><path d="M55 15l7 3-7 2z" fill="#4A4A55"/><circle cx="51" cy="16" r="3" fill="#CE5D5D"/><circle cx="51" cy="16" r="1.4" fill="#231D35"/><path d="M33 47v4M39 45v6" stroke="#4A4A55" stroke-width="2.4" stroke-linecap="round"/>'},
 {id:'guasima',nombre:'Guásima',ciencia:'Guazuma ulmifolia',tipo:'planta',texto:'Árbol nativo de hasta 25 metros. Da alimento y refugio a venados, pericos, tlacuaches y ardillas. Tiene gran potencial para restaurar suelos con erosión.',fuentes:['guasima'],
  dibujo:'<path d="M29 58c1-9 0-15-7-23l3-2 7 8 8-9 3 2-8 12c-1 4-1 8 0 12z" fill="#6E4E3A"/><path d="M8 32c-3-8 4-13 9-12 1-8 9-12 16-10 7-3 14 3 14 9 7 0 11 7 8 13-3 5-9 5-13 3-6 4-12 4-17 0-6 4-14 3-17-3z" fill="#557A3A"/><path d="M14 29c3-4 8-4 11-1M29 18c4-4 9-3 12 0M37 31c3-4 8-4 11-1" fill="none" stroke="#A3BE6C" stroke-width="3.4" stroke-linecap="round"/><g fill="#2E2747"><circle cx="20" cy="23" r="2.4"/><circle cx="30" cy="27" r="2.4"/><circle cx="43" cy="24" r="2.4"/><circle cx="35" cy="14" r="2.2"/><circle cx="50" cy="31" r="2.2"/><circle cx="48" cy="55" r="2.2"/><circle cx="17" cy="55" r="2.2"/></g><path d="M12 58h40" stroke="#A9825E" stroke-width="2.4" stroke-linecap="round"/>'},
 {id:'iguana',nombre:'Iguana verde',ciencia:'Iguana iguana',tipo:'animal',texto:'Reptil herbívoro de zonas tropicales, de México a Brasil. Come frutos y participa en la dispersión de semillas.',bioma:'Manglar, selva baja inundable y selva mediana',fuentes:['iguana','iguanaMancha'],
  dibujo:'<path d="M3 47c20 5 38 5 58 0" fill="none" stroke="#7A5238" stroke-width="5" stroke-linecap="round"/><path d="M23 39C12 41 7 47 8 60" fill="none" stroke="#5E8C3A" stroke-width="5" stroke-linecap="round"/><path d="M9 51l-4-1M13 45l-3-3M19 41l-2-4" stroke="#33512B" stroke-width="2.4"/><path d="M19 38c4-9 15-12 25-9 3-7 13-9 16-3 1 4-2 7-7 8-2 8-8 11-16 11-9 0-18-1-18-7z" fill="#6FA044"/><path d="M50 34c1 5-1 9-4 11-2-3-3-7-2-11z" fill="#A9C66B"/><path d="M22 33l1-6 3 3 2-6 4 4 2-6 4 5 3-5 2 5 4-5 1 5z" fill="#33512B"/><circle cx="55" cy="25" r="1.9" fill="#231D35"/><circle cx="50" cy="30" r="2.2" fill="#D6E3AE"/><path d="M28 42l-3 6M40 43l3 5" stroke="#5E8C3A" stroke-width="4" stroke-linecap="round"/>'}
]
const vvEspeciePorId=id=>vvEspecies.find(e=>e.id===id)
const vvEspeciesObjeto=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{}
const vvEspeciesLista=x=>Array.isArray(x)?x:[]
// Une dos registros sin perder nada de ninguno: otra pestaña pudo guardar mientras tanto.
function vvEspeciesUnir(guardado,actual){
 const a=vvEspeciesObjeto(guardado),b=vvEspeciesObjeto(actual),especies={...vvEspeciesObjeto(a.especies)}
 for(const [id,n] of Object.entries(vvEspeciesObjeto(b.especies)))especies[id]=Math.max(Number(especies[id])||0,Number(n)||0)
 const max=k=>Math.max(0,Number(a[k])||0,Number(b[k])||0),r={...a,...b,terminadas:[...new Set([...vvEspeciesLista(a.terminadas),...vvEspeciesLista(b.terminadas)])]}
 for(const k of ['segundos','minutos'])if(k in a||k in b)r[k]=max(k)
 if(a.dias||b.dias){r.dias={...vvEspeciesObjeto(a.dias)};for(const [d,n] of Object.entries(vvEspeciesObjeto(b.dias)))r.dias[d]=Math.max(Number(r.dias[d])||0,Number(n)||0)}
 if(a.origen||b.origen)r.origen={...vvEspeciesObjeto(b.origen),...vvEspeciesObjeto(a.origen)}
 if(a.especies||b.especies){r.especies=especies;r.premios={...vvEspeciesObjeto(b.premios),...vvEspeciesObjeto(a.premios)}}
 return r
}
// Suma al registro las tareas completadas que aún no tienen especie. Devuelve los id de especie recién ganados.
function vvEspeciesConciliar(datos,completadas=[]){
 const suma=(id,n=1)=>{datos.especies[id]=(Number(datos.especies[id])||0)+n}
 const previas=vvEspeciesLista(datos.terminadas),ganadas=[]
 if(!datos.especies){
  // Primera vez con tarjetas: conserva lo que mostraba el ecosistema anterior (plantas por tiempo, animales por tareas).
  datos.especies={};datos.premios={};datos.origen={}
  const antes=['parota','primavera','rosamorada','guasima'],animales=['garrobo','tlacuache','chachalaca','iguana']
  const plantas=Math.floor((Number(datos.minutos)||0)/15)
  for(let i=0;i<antes.length;i++){const n=Math.floor((plantas+antes.length-1-i)/antes.length);if(n>0){suma(antes[i],n);datos.origen[antes[i]]='tiempo'}}
  previas.forEach((t,i)=>{const id=animales[i%4];suma(id);datos.premios[t]=id})
 }
 datos.premios=vvEspeciesObjeto(datos.premios)
 datos.terminadas=[...new Set([...previas,...completadas])]
 // La parota es la primera especie de toda persona con una tarea completada.
 if(previas.length&&!datos.especies.parota){suma('parota');ganadas.push('parota');datos.origen={...vvEspeciesObjeto(datos.origen),parota:'tarea'}}
 for(const t of datos.terminadas){
  if(datos.premios[t])continue
  const nueva=vvEspecies.find(e=>!datos.especies[e.id])||vvEspecies.reduce((m,e)=>datos.especies[e.id]<datos.especies[m.id]?e:m)
  suma(nueva.id);datos.premios[t]=nueva.id;ganadas.push(nueva.id)
 }
 return ganadas
}
function vvEspecieDibujo(e){
 const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 64 64');s.setAttribute('aria-hidden','true');s.setAttribute('class','vv-especie-dibujo');s.innerHTML=e.dibujo;return s
}
// Cómo se ganó, solo si el registro lo sabe.
function vvEspecieComo(datos,id,tareaDe=()=>''){
 const o=vvEspeciesObjeto(datos.origen)[id]
 if(o==='tiempo')return 'Con tiempo de enfoque, según la regla anterior.'
 if(o==='tarea')return 'Con tu primera tarea completada.'
 const t=Object.keys(vvEspeciesObjeto(datos.premios)).find(k=>datos.premios[k]===id);if(!t)return ''
 const titulo=tareaDe(t);return titulo?'Al completar la tarea '+titulo+'.':'Al completar una tarea.'
}
function vvEspeciesTarjetas(host,datos,{nueva='',tareaDe,porDescubrir=false}={}){
 const n=(tag,s,p,cls='')=>{const x=document.createElement(tag);x.textContent=s;if(cls)x.className=cls;p.append(x);return x}
 const sec=n('div','',host,'vv-especies');sec.setAttribute('role','region');sec.setAttribute('aria-label','Tus especies')
 n('h3','Tus especies',sec)
 const propias=vvEspecies.filter(e=>Number(datos.especies?.[e.id])>0)
 n('p',propias.length?'Cada tarea completada suma una. Las que ganas se conservan.':'Tu primera tarea completada suma una parota.',sec,'vv-especies-nota')
 if(!propias.length&&!porDescubrir)return sec
 const lista=n('ul','',sec,'vv-especies-lista'),ficha=n('div','',sec,'vv-especie-ficha');ficha.id='vv-especie-ficha'+(porDescubrir?'-logros':'');ficha.hidden=true
 let abierta=null
 const cerrar=()=>{const b=abierta;ficha.hidden=true;ficha.replaceChildren();abierta?.setAttribute('aria-expanded','false');abierta=null;b?.focus()}
 for(const e of propias){
  const b=n('button','',n('li','',lista),'vv-especie');b.type='button';b.dataset.especie=e.id;b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls',ficha.id)
  if(e.id===nueva)b.classList.add('vv-especie-nueva')
  b.append(vvEspecieDibujo(e));n('strong',e.nombre,b);n('small','Ya lo tienes',b)
  const veces=Number(datos.especies[e.id]);if(veces>1)n('span','× '+veces,b,'vv-especie-veces')
  b.onclick=()=>{
   if(abierta===b){cerrar();return}
   abierta?.setAttribute('aria-expanded','false');abierta=b;b.setAttribute('aria-expanded','true');ficha.replaceChildren();ficha.hidden=false
   ficha.append(vvEspecieDibujo(e));const c=n('div','',ficha),h=n('h4',e.nombre,c);h.tabIndex=-1;n('em',e.ciencia,c).lang='la'
   const dato=(k,v)=>{if(!v)return;const p=n('p','',c);n('strong',k+' ',p);p.append(v)}
   dato('Bioma',e.bioma);n('p',e.texto,c);dato('Cómo se ganó',vvEspecieComo(datos,e.id,tareaDe))
   const f=n('p','Fuente'+(e.fuentes.length>1?'s':'')+' ',c,'vv-especie-fuentes')
   e.fuentes.forEach((k,i)=>{if(i)f.append(' · ');const a=n('a',vvEspeciesFuentes[k][0],f);a.href=vvEspeciesFuentes[k][1];a.target='_blank';a.rel='noopener noreferrer'})
   const x=n('button','Cerrar ficha',c);x.type='button';x.onclick=cerrar
   h.focus({preventScroll:true});ficha.scrollIntoView({block:'nearest'})
  }
 }
 if(porDescubrir)for(const e of vvEspecies.filter(e=>!propias.includes(e))){
  const x=n('div','',n('li','',lista),'vv-especie vv-especie-pendiente');x.append(vvEspecieDibujo(e));n('strong',e.nombre,x);n('small','Por descubrir',x)
 }
 return sec
}
// Lo que has logrado: resumen de concentración. Informa lo hecho; no compara, no pone metas ni marca días vacíos.
const vvEnfoqueDuracion=s=>{const m=Math.floor((Number(s)||0)/60),h=Math.floor(m/60);return h?h+' h'+(m%60?' '+m%60+' min':''):m+' min'}
function vvLogrosEnfoque(host,datos,{hoy,semana,completadas,estaSemana,esteMes,tareaDe}){
 const n=(tag,s,p,cls='')=>{const x=document.createElement(tag);x.textContent=s;if(cls)x.className=cls;p.append(x);return x}
 const caja=n('div','',host,'vv-logros-cuerpo'),izq=n('div','',caja),der=n('div','',caja)
 const dias=vvEspeciesObjeto(datos.dias),seg=d=>Math.max(0,Number(dias[d])||0),total=Math.max(0,Number(datos.segundos)||0,(Number(datos.minutos)||0)*60)
 const cifras=n('div','',izq,'vv-logros-cifras')
 const cifra=(v,t,nota='')=>{const c=n('div','',cifras);n('strong',v,c);n('span',t,c);if(nota)n('small',nota,c);return c}
 cifra(String(Math.floor(seg(hoy)/60)),'minutos de enfoque hoy')
 cifra(vvEnfoqueDuracion(semana.reduce((a,d)=>a+seg(d),0)),'de enfoque esta semana')
 cifra(String(completadas),completadas===1?'tarea completada':'tareas completadas',[estaSemana?estaSemana+' esta semana':'',esteMes?esteMes+' este mes':''].filter(Boolean).join(' · '))
 const semillas=Math.floor(total/600),cs=cifra(String(semillas),semillas===1?'semillita de parota':'semillitas de parota','1 por cada 10 minutos')
 const sv=document.createElementNS('http://www.w3.org/2000/svg','svg');sv.setAttribute('viewBox','0 0 24 24');sv.setAttribute('aria-hidden','true');sv.setAttribute('class','vv-semilla');sv.innerHTML='<ellipse cx="12" cy="12" rx="7" ry="10" transform="rotate(28 12 12)" fill="#7A4A2E"/><ellipse cx="12" cy="12" rx="3.8" ry="6.4" transform="rotate(28 12 12)" fill="none" stroke="#E0B27A" stroke-width="1.6"/>';cs.prepend(sv)
 const fig=n('figure','',izq,'vv-logros-grafica');n('figcaption','Minutos de enfoque por día, esta semana',fig)
 const max=Math.max(1,...semana.map(seg)),nombres=['lunes','martes','miércoles','jueves','viernes','sábado','domingo'],lista=n('ul','',fig)
 semana.forEach((d,i)=>{const m=Math.floor(seg(d)/60),li=n('li','',lista);if(d===hoy)li.className='vv-dia-hoy'
  li.title=nombres[i]+': '+vvEnfoqueDuracion(seg(d))
  n('span',m?String(m):'',li,'vv-dia-valor').setAttribute('aria-hidden','true')
  const b=n('i','',li);b.style.height=m?Math.max(4,Math.round(84*seg(d)/max))+'px':'0';b.setAttribute('aria-hidden','true')
  n('span',nombres[i].slice(0,3),li,'vv-dia-nombre').setAttribute('aria-hidden','true');n('span',nombres[i]+', '+vvEnfoqueDuracion(seg(d)),li,'vv-solo-lector')})
 const sinFecha=total-Object.values(dias).reduce((a,x)=>a+(Number(x)||0),0)
 if(sinFecha>=60)n('p','Las semillitas incluyen '+vvEnfoqueDuracion(sinFecha)+' de enfoque anteriores, guardados sin fecha.',izq,'vv-especies-nota')
 vvEspeciesTarjetas(der,datos,{tareaDe,porDescubrir:true})
 n('p','Tu tiempo y tus especies se guardan solo en este navegador. En otro equipo, las especies se recuperan a partir de tus tareas completadas; los minutos no.',host,'vv-especies-nota vv-logros-aviso')
}
// Modo Enfoque: panel lateral con notas y temporizador de la pestaña; especies ganadas en este navegador.
const vvEnfoqueDuraciones=[15,25,45]
const vvEnfoqueOrden=(a,b)=>{
 const prioridad={urgente:0,alta:1,media:2,baja:3},energia={baja:1,media:2,alta:3};
 return (a.fecha_limite||'9999').localeCompare(b.fecha_limite||'9999')||
 (prioridad[a.prioridad]??4)-(prioridad[b.prioridad]??4)||(energia[a.energia]??4)-(energia[b.energia]??4)||
 String(a.titulo||'').localeCompare(String(b.titulo||''),'es')
}
// Con «unir», antes de guardar relee lo guardado y suma ambos registros: nada de lo ganado se pierde.
function vvEnfoqueMemoria(usuario,almacen,unir){
 const id='vv-enfoque-v1:'+usuario
 const leer=()=>{const x=JSON.parse(almacen().getItem(id)||'{}');return x&&typeof x==='object'&&!Array.isArray(x)?x:{}}
 let error=false,cache={}
 try{cache=leer()}catch{error=true}
 return {datos:cache,error:()=>error,guarda(){try{
  if(unir){let previo={};try{previo=leer()}catch{const roto=almacen().getItem(id);if(roto&&!almacen().getItem(id+':respaldo'))almacen().setItem(id+':respaldo',roto)}
   Object.assign(cache,unir(previo,cache))}
  almacen().setItem(id,JSON.stringify(cache));error=false}catch{error=true}}}
}
function vvEnfoqueSaldo(s,ahora=Date.now()){
 const max=s.minutos*60000
 return Math.min(max,Math.max(0,s.hasta!=null?s.hasta-ahora:s.resto))
}
function vvEnfoqueMostrarTiempo(ms){
 const segundos=Math.ceil(Math.max(0,ms)/1000);
 return String(Math.floor(segundos/60)).padStart(2,'0')+':'+String(segundos%60).padStart(2,'0')
}
function vvEnfoqueElegirHoy(ids,id,m=3){return ids.includes(id)?ids.filter(x=>x!==id):ids.length<m?[...ids,id]:ids}
async function vvEnfoqueRPC(cliente,op,d={}){
 const r=await cliente.rpc('vv_enfoque_01800',{op,d})
 if(r.error){if(['PGRST202','42883'].includes(r.error.code)){const e=Error('El ecosistema compartido requiere la actualización 01800.');e.code=r.error.code;throw e}throw r.error}
 if(!Number.isSafeInteger(r.data?.minutos)||!Number.isSafeInteger(r.data?.tareas))throw Error('No se recibió el total compartido.')
 return r.data
}
function vvEnfoqueMontar(d,{tareas,usuario,hoy,inicial,nombre,titulo=t=>t.titulo,marcar,tareaId,listaHoy=false,completadas=[],tareaDe,diaActual=()=>hoy,aportar,puedeAportar=()=>false}){
 const n=(tag,s='',p=d,cls='')=>{const el=document.createElement(tag);el.textContent=s;if(cls)el.className=cls;p?.append(el);return el}
 const b=(p,s,click,cls='',icono='')=>{const el=n('button',s,p,cls);el.type='button';el.addEventListener('click',click)
  const svg=icono&&typeof vvIconoPanel==='function'?vvIconoPanel(icono):null;if(svg){svg.classList.add('vv-icono-con-texto');el.prepend(svg)}
  return el}
 const pasoAhora=(texto,p=panel)=>{const x=n('p','',p,'vv-enfoque-ahora');n('strong','Ahora: ',x);x.append(document.createTextNode(texto));x.role='status';return x}
 const cache=vvEnfoqueMemoria(usuario,()=>sessionStorage),jardin=vvEnfoqueMemoria(usuario,()=>localStorage,vvEspeciesUnir)
 const root=n('section','',d,'vv-enfoque');d.classList.add('vv-enfoque-dialogo','vv-enfoque-lateral');d.setAttribute('aria-label','Enfoque')
 const error=n('p','',root,'vv-enfoque-error');error.role='alert'
 const aviso=n('p','',root,'vv-enfoque-aviso');aviso.role='status'
 const panel=n('div','',root)
 let intervalo=0,ocupado=false,cerrado=false,nueva='',logro=''
 const guardar=()=>{cache.guarda();jardin.guarda();if(cache.error()||jardin.error())error.textContent='Este navegador no permite guardar Enfoque. Tus cambios al tablero siguen siendo independientes.'}
 const tarea=(id)=>tareas.find(t=>t.id===id)
 const idsHoy=()=>cache.datos.hoy?.dia===hoy&&Array.isArray(cache.datos.hoy.ids)?cache.datos.hoy.ids.filter(id=>tarea(id)).slice(0,3):[]
 cache.datos.hoy={dia:hoy,ids:idsHoy()}
 const buscada=()=>tarea(cache.datos.sesion?.id)
 if(!buscada()&&cache.datos.sesion){delete cache.datos.sesion;guardar()}
 const resume=()=>{const s=cache.datos.sesion;if(s?.hasta!=null&&!s.final){s.resto=vvEnfoqueSaldo(s);s.hasta=null;s.pausado=true;guardar()}}
 function terminar(s){
  if(s.final)return
  s.resto=vvEnfoqueSaldo(s);s.hasta=null;s.final=true;s.pausado=false
  const hechos=Math.floor((s.minutos*60000-s.resto)/1000),dia=diaActual()
  jardin.datos.segundos=Math.max(0,Number(jardin.datos.segundos)||0,(Number(jardin.datos.minutos)||0)*60)+hechos
  jardin.datos.dias={...vvEspeciesObjeto(jardin.datos.dias)};jardin.datos.dias[dia]=(Number(jardin.datos.dias[dia])||0)+hechos
  jardin.datos.minutos=Math.floor(jardin.datos.segundos/60);guardar()
 }
 vvEspeciesConciliar(jardin.datos,completadas);guardar()
 // Círculo de concentración: el anillo se llena con el tiempo del bloque. Es informativo, sin metas ni rachas.
 function circulo(valor,unidad){
  const c=n('div','',panel,'vv-enfoque-circulo'),ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 200 200');svg.setAttribute('aria-hidden','true')
  const aro=cls=>{const x=document.createElementNS(ns,'circle');for(const [k,v] of [['cx',100],['cy',100],['r',90],['pathLength',100],['class',cls]])x.setAttribute(k,v);svg.append(x);return x}
  aro('vv-aro-base');const avance=aro('vv-aro-avance');c.append(svg)
  const texto=n('div','',c),reloj=n('p',valor,texto,'vv-enfoque-reloj'),u=n('p',unidad,texto,'vv-enfoque-unidad')
  return {reloj,unidad:u,llenar:f=>{avance.style.strokeDashoffset=String(100-100*Math.min(1,Math.max(0,f)))}}
 }
 let revision=0
 function pintar(){
  const turno=++revision
  clearInterval(intervalo);error.textContent='';aviso.textContent='';panel.replaceChildren()
  if(cache.error()||jardin.error())error.textContent='No se pudo recuperar Enfoque en este navegador.'
  const t=buscada(),s=cache.datos.sesion
  if(!t||!s){
   if(logro){const l=n('p',logro,panel,'vv-enfoque-logro');l.role='status'}
   if(!tareas.length){n('p','No tienes tareas asignadas pendientes. Cuando te asignen una, aparecerá aquí.',panel);vvEspeciesTarjetas(panel,jardin.datos,{nueva,tareaDe});return}
   const lista=n('label','Tarea',panel),sel=n('select','',lista)
   for(const t of tareas){const op=n('option',titulo(t)+' · '+nombre(t.proyecto_id),sel);op.value=t.id}
   sel.setAttribute('aria-label','Tarea')
   if(tarea(tareaId))sel.value=tareaId
   // El título completo se lee aunque el selector lo recorte.
   const completo=n('p','',panel,'vv-enfoque-titulo017');completo.setAttribute('aria-live','polite');const ver=()=>{const x=tarea(sel.value);completo.textContent=x?titulo(x):''};sel.addEventListener('change',ver);ver()
   let minutos=vvEnfoqueDuraciones.includes(cache.datos.bloque)?cache.datos.bloque:25
   const c=circulo(String(minutos),'minutos');c.llenar(1)
   const grupo=n('div','',panel,'vv-enfoque-bloques');grupo.setAttribute('role','radiogroup');grupo.setAttribute('aria-label','Tiempo de enfoque')
   for(const m of vvEnfoqueDuraciones){const l=n('label','',grupo),r=n('input','',l);r.type='radio';r.name='vv-enfoque-bloque';r.value=m;r.checked=m===minutos;n('span',m+' min',l)
    r.onchange=()=>{minutos=m;c.reloj.textContent=String(m);cache.datos.bloque=m;guardar()}}
   b(panel,'Iniciar enfoque',()=>{if(!tarea(sel.value)||!vvEnfoqueDuraciones.includes(minutos))return
    const ms=minutos*60000;cache.datos.sesion={clave:crypto.randomUUID(),id:sel.value,minutos,resto:ms,hasta:Date.now()+ms,final:false,pausado:false,nota:String(cache.datos.notas?.[sel.value]||'').slice(0,1000)};logro='';nueva='';guardar();pintar()},'vv-enfoque-primario vv-enfoque-iniciar','play')
   vvEspeciesTarjetas(panel,jardin.datos,{nueva,tareaDe})
   const h=n('details','',panel);h.open=listaHoy;n('summary','Mis tareas para hoy (hasta 3)',h)
   n('p','Marca las que quieres hacer hoy. Solo tú las ves y se borran mañana.',h,'vv-enfoque-ayuda')
   const elegidas=new Set(idsHoy());const cantidad=n('p',elegidas.size+' de 3 elegidas',h);cantidad.role='status'
   for(const x of tareas){const l=n('label','',h,'vv-enfoque-hoy'),c=n('input','',l);c.type='checkbox';c.checked=elegidas.has(x.id);n('span',titulo(x),l)
    c.onchange=()=>{const previo=idsHoy(),nuevo=vvEnfoqueElegirHoy(previo,x.id);if(c.checked&&!nuevo.includes(x.id)){c.checked=false;aviso.textContent='Puedes elegir hasta tres tareas para hoy. Puedes cambiar tu selección.';return}
     cache.datos.hoy={dia:hoy,ids:nuevo};guardar();cantidad.textContent=nuevo.length+' de 3 elegidas';aviso.textContent='';
    }
   }
   return
  }
  const ident=n('p','',panel,'vv-enfoque-proyecto');inicial(ident,t.proyecto_id);n('span',nombre(t.proyecto_id),ident)
  n('h3',titulo(t),panel)
  pasoAhora(s.final?'terminó la sesión. Elige qué pasó con la tarea: Guardar avance si la sigues después, o Completar tarea si ya quedó.':s.hasta!=null?'trabaja solo en esta tarea. Si te interrumpen, pausa.':'está en pausa. Cuando puedas, reanuda.')
  const aro=circulo('',s.final?'bloque terminado':s.hasta!=null?'de '+s.minutos+' minutos':'en pausa'),reloj=aro.reloj
  reloj.setAttribute('role','timer');reloj.setAttribute('aria-label','Tiempo restante')
  const linea=n('div','',panel,'vv-enfoque-acciones')
  const extra=n('div','',panel)
  vvEspeciesTarjetas(panel,jardin.datos,{tareaDe})
  const notas=n('details','',panel);notas.open=!!s.nota;n('summary','Notas rápidas · solo en esta pestaña',notas)
  const nota=n('textarea','',notas);nota.setAttribute('aria-label','Notas rápidas');nota;nota.maxLength=1000;nota.rows=3;nota.value=s.nota||''
  nota.oninput=()=>{s.nota=nota.value;cache.datos.notas={...(cache.datos.notas||{}),[s.id]:s.nota};guardar()}
  if(!s.final){
   const corre=s.hasta!=null
   b(linea,corre?'Pausar':'Reanudar',()=>{if(s.hasta!=null)resume();else{s.hasta=Date.now()+s.resto;s.pausado=false;guardar()}pintar()},'vv-enfoque-primario',corre?'pause':'play')
   b(linea,'Terminar sesión',()=>{terminar(s);pintar()},'','square')
   b(linea,'Pausar y salir',()=>{resume();d.close()},'','log-out')
   const tic=()=>{if(cerrado||turno!==revision)return;const saldo=vvEnfoqueSaldo(s);reloj.textContent=vvEnfoqueMostrarTiempo(saldo);aro.llenar(1-saldo/(s.minutos*60000))
    if(saldo===0&&s.hasta!=null){terminar(s);pintar()}}
   intervalo=setInterval(tic,250);tic()
  }else{
   {const hecho=s.minutos*60000-vvEnfoqueSaldo(s);reloj.textContent=vvEnfoqueMostrarTiempo(hecho);reloj.setAttribute('aria-label','Tiempo de concentración');aro.llenar(hecho/(s.minutos*60000));aro.unidad.textContent='de concentración'}
   if(aportar){
    const segundos=Math.floor((s.minutos*60000-s.resto)/1000)
    if(s.clave&&segundos>=60&&!s.aportado)b(extra,'Sumar mi tiempo al ecosistema del equipo',async e=>{
     const btn=e.currentTarget;btn.disabled=true;error.textContent=''
     try{await aportar('tiempo',{clave:s.clave,segundos});s.aportado=true;guardar();btn.remove();aviso.textContent='Listo: tu tiempo se sumó al ecosistema del equipo.'}
     catch(x){btn.disabled=false;error.textContent=x?.message||'No se pudo aportar tiempo.'}
    })
   }
   const compartir=aportar&&puedeAportar(t)?n('input','',null):null
   if(compartir){compartir.type='checkbox';const l=n('label','',extra,'vv-enfoque-hoy');l.append(compartir);n('span','Al completar, sumar esta tarea al ecosistema del equipo (solo cuenta el total)',l)}
   const despejar=()=>{delete cache.datos.sesion;guardar()}
   const despues=b(linea,'Salir sin cambios',()=>d.close(),'','log-out')
   b(linea,'Elegir otra tarea',()=>{despejar();pintar()},'','arrow-left')
   for(const [nombreEstado,estado] of [['Guardar avance','en_curso'],['Completar tarea','completada']]){
    if(t.etapa&&estado==='completada')continue
    b(linea,nombreEstado,async ev=>{
     if(ocupado)return;ocupado=true;for(const btn of linea.querySelectorAll('button'))btn.disabled=true;error.textContent='';aviso.textContent='Guardando en el tablero…'
     try{
      await marcar(t,estado)
      if(estado==='completada'){
       const antes={...jardin.datos.especies};vvEspeciesConciliar(jardin.datos,[t.id]);guardar()
       const e=vvEspeciePorId(jardin.datos.premios[t.id]);nueva=e?.id||''
       logro=e?'Completaste la tarea. '+e.nombre+(antes[e.id]?' suma otra a tus especies.':' ya es parte de tus especies.'):'Completaste la tarea.'
       const k=tareas.indexOf(t);if(k>=0)tareas.splice(k,1)
       if(compartir?.checked){
        try{await aportar('tarea',{tarea:t.id})}
        catch(x){
         aviso.textContent='La tarea quedó completada en el tablero.'
         error.textContent='No se confirmó el aporte al ecosistema. '+(x?.message||'')
         const retry=b(panel,'Reintentar solo el aporte',async ev2=>{
          const retryBtn=ev2.currentTarget;retryBtn.disabled=true;
          try{await aportar('tarea',{tarea:t.id});despejar();pintar()}
          catch(f){retryBtn.disabled=false;error.textContent=f?.message||'No se pudo aportar.'}
         })
         linea.hidden=true
         return
        }
       }
       despejar();pintar();root.scrollIntoView?.({block:'start'})
      }else {aviso.textContent='Avance guardado: la tarea queda en curso. Puedes salir o seguir.';despues.focus()}
     }catch(x){aviso.textContent='';error.textContent=x?.message||'No se pudo guardar el avance.'}
     finally{ocupado=false;for(const btn of linea.querySelectorAll('button'))btn.disabled=false}
    },estado==='completada'?'vv-enfoque-primario':'',estado==='completada'?'check':'save')
   }
  }
 }
 const cerrar=()=>{if(cerrado)return;resume();cerrado=true;clearInterval(intervalo)}
 d.addEventListener('close',cerrar,{once:true})
 // El tablero reemplaza su DOM al navegar o salir, sin despachar close en todas las versiones del navegador.
 const obs=new MutationObserver(()=>{if(!d.isConnected){cerrar();obs.disconnect()}})
 obs.observe(document.body,{childList:true,subtree:true})
 d.addEventListener('close',()=>obs.disconnect(),{once:true})
 pintar()
}
// La integración personal no comparte horarios, títulos, identificadores ni minutos.
const vvEnergiaRetorno=(()=>{
 const p=new URLSearchParams(location.hash.slice(1)),estado=p.get('vv_gcal')
 if(!estado)return null
 history.replaceState(history.state,'',location.pathname+location.search+'#/mis-tareas')
 let previo=null
 try{previo=JSON.parse(sessionStorage.getItem('vv-gcal-estado')||'null');sessionStorage.removeItem('vv-gcal-estado')}catch{}
 return {estado,codigo:p.get('code'),rechazado:p.has('rechazado'),previo,usado:false}
})()
function vvEnergiaTareas(tareas,hoy,domingo){
 const abiertas=tareas.filter(t=>!['cancelada','completada'].includes(t.estado))
 const vencidas=abiertas.filter(t=>t.fecha_limite&&t.fecha_limite<hoy)
 const estaSemana=abiertas.filter(t=>t.fecha_limite&&t.fecha_limite<=domingo)
 const mins=t=>typeof t.duracion_min==='number'&&Number.isFinite(t.duracion_min)&&t.duracion_min>0?t.duracion_min:null
 return {abiertas:abiertas.length,vencidas:vencidas.length,proximas:estaSemana.length-vencidas.length,
  minutos:estaSemana.reduce((n,t)=>n+(mins(t)||0),0),sinEstimacion:estaSemana.filter(t=>mins(t)===null).length}
}
const vvEnergiaHoras=m=>new Intl.NumberFormat('es-MX',{maximumFractionDigits:1}).format(m/60)+' h'
function vvEnergiaNivel(t,ocupados){
 const conocidos=Number.isInteger(ocupados)&&ocupados>=0
 const alto=t.minutos+(conocidos?ocupados:0)>=30*60
 return {alto,nivel:alto?'alta':conocidos&&!t.sinEstimacion?'moderada':null}
}
async function vvEnergiaCall(client,op,m={}){
 const r=await client.functions.invoke('vv-energia-google',{body:{op,...m}})
 if(r.error){
  let msg
  try{msg=(await r.error.context?.json())?.error}catch{}
  throw Error(msg||'No se pudo consultar Google Calendar. Revisa la conexión o intenta de nuevo.')
 }
 if(r.data?.error&&r.data?.conectado!==true)throw Error(r.data.error)
 if(!r.data||typeof r.data!=='object')throw Error('La respuesta no se pudo verificar.')
 return r.data
}
function vvEnergiaSemana(root,{client,user,tareas,hoy,lunes,domingo,proyectos,nodo,boton}){
 const t=vvEnergiaTareas(tareas,hoy,domingo)
 const privada=nodo('div','','vv-energia-datos',root)
 function dato(etiqueta,valor){
  const f=nodo('div','','',privada);nodo('strong',valor,null,f);nodo('span',etiqueta,null,f)
 }
 const reset=()=>{privada.replaceChildren();dato('Por hacer',String(t.abiertas));dato('Vencidas',String(t.vencidas));dato('Vencen esta semana',String(t.proximas));dato('Tareas estimadas',vvEnergiaHoras(t.minutos))}
 const carga=nodo('p','','vv-tab-gris',root),mensaje=nodo('p','','vv-energia-aviso',root);mensaje.setAttribute('aria-live','polite')
 const acciones=nodo('div','','vv-tab-acciones',root),compartir=nodo('details','','vv-energia-compartir',root)
 const texto=nodo('summary','Compartir mi nivel con coordinación',null,compartir)
 nodo('p','Elige un proyecto y comparte solo el nivel de esta semana. No se comparte ningún horario, fecha de evento ni cifra.',null,compartir)
 let info=null,generacion=0,estadoOp=false
 const status=(s,f=false)=>{mensaje.textContent=s;mensaje.setAttribute('role',f?'alert':'status')}
 const select=nodo('select','','vv-tab-selector',compartir)
 select.setAttribute('aria-label','Proyecto para compartir')
 select.add(new Option('Elige un proyecto',''))
 for(const p of proyectos)select.add(new Option(p.nombre,p.id))
 compartir.hidden=!proyectos.length
 const respuesta=nodo('p','','',compartir);respuesta.setAttribute('aria-live','polite')
 const est=()=>info?.semana===lunes?info?.minutos:null
 async function share(op){
  const proyecto=select.value;if(!proyecto)return
  if(op!=='estado'&&estadoOp)return
  const requerido=vvEnergiaNivel(t,est()).nivel
  if(op==='compartir'&&!requerido){respuesta.textContent='Aún no hay un nivel completo para compartir. No se publicó nada.';return}
  const n=++generacion;estadoOp=op!=='estado';respuesta.textContent='Consultando…'
  try{
   const r=await client.rpc('vv_carga_01600',{p_proyecto:proyecto,p_op:op,p_nivel:op==='compartir'?requerido:null})
   if(r.error)throw r.error
   if(n!==generacion)return
   respuesta.textContent=r.data==='alta'?'Compartes: carga alta.':r.data==='moderada'?'Compartes: carga moderada.':'No compartes un nivel esta semana.'
  }catch(e){if(n===generacion)respuesta.textContent=e?.message||'No se pudo guardar el nivel.'}
  finally{if(op!=='estado')estadoOp=false}
 }
 select.onchange=()=>{generacion++;respuesta.textContent='';void share('estado')}
 boton(compartir,'Compartir esta semana',()=>share('compartir'),'vv-tab-subvista')
 boton(compartir,'Dejar de compartir',()=>share('quitar'),'vv-tab-subvista')
 function pintar(cargando=false){
  reset();const m=est(),conocido=Number.isInteger(m)&&m>=0
  dato('Ocupadas en Google',conocido?vvEnergiaHoras(m):'Sin dato')
  if(conocido)dato('Carga estimada',vvEnergiaHoras(t.minutos+m))
  const nivel=vvEnergiaNivel(t,m)
  const falta=t.sinEstimacion?(t.sinEstimacion===1?'Una tarea de la semana sigue sin tiempo estimado. ':t.sinEstimacion+' tareas de la semana siguen sin tiempo estimado. '):''
  carga.textContent=(nivel.alto?'La carga estimada es alta. Considera mover algo o pedir apoyo. ':!conocido?'No sabemos qué tan ocupada está tu semana fuera del panel. ':'El cálculo cubre el calendario principal y las tareas registradas, no toda tu disponibilidad. ')+falta+(conocido?'Si una tarea también está en Calendar, puede contarse dos veces.':'')
  acciones.replaceChildren()
  if(cargando)return
  if(info?.conectado){
   vvRotularIcono(boton(acciones,'Actualizar horas',actualizar,'vv-tab-subvista'),'Actualizar horas','history')
   boton(acciones,'Desconectar Google Calendar',desconectar,'vv-tab-subvista')
  }else{
   boton(acciones,'Conectar Google Calendar',conectar,'vv-tab-subvista')
   nodo('p','Conectar Google Calendar es opcional. Puedes usar el panel sin conectarlo.','vv-tab-gris',acciones)
  }
 }
 async function actualizar(){
  if(estadoOp)return;estadoOp=true
  pintar(true);status('Consultando horas ocupadas…')
  try{info=await vvEnergiaCall(client,'semana');status(info.error||'',!!info.error)}
  catch(e){info=null;status(e.message,true)}
  finally{estadoOp=false;pintar()}
 }
 async function conectar(){
  if(estadoOp)return;estadoOp=true;pintar(true);status('Preparando conexión de solo lectura…')
  try{
   const x=await vvEnergiaCall(client,'inicio'),u=new URL(x.url)
   if(u.origin!=='https://accounts.google.com'||u.pathname!=='/o/oauth2/v2/auth'||!/^[-_A-Za-z0-9]{43}$/.test(x.estado))throw Error('Enlace de autorización inválido.')
   sessionStorage.setItem('vv-gcal-estado',JSON.stringify({estado:x.estado,usuario:user}))
   location.assign(u.href)
  }catch(e){status(e.message,true);estadoOp=false;pintar()}
 }
 async function desconectar(){
  if(estadoOp)return;estadoOp=true
  pintar(true);status('Desconectando…')
  try{
   const x=await vvEnergiaCall(client,'quitar');info={conectado:false,minutos:null}
   respuesta.textContent='Se retiraron los niveles compartidos.'
   status(x.revocado?'Calendario desconectado. Se eliminaron la conexión y los niveles.':'El panel eliminó la conexión y los niveles. Google no confirmó la revocación; retira el acceso también en tu cuenta de Google.',!x.revocado)
  }catch(e){status(e.message,true)}
  finally{estadoOp=false;pintar()}
 }
 async function inicio(){
  const r=vvEnergiaRetorno
  if(r&&!r.usado){
   r.usado=true
   if(r.previo?.usuario!==user||r.previo.estado!==r.estado||r.rechazado||!r.codigo){
    info={conectado:false};pintar();status('No se completó la autorización. Puedes conectar de nuevo.',true);return
   }
   estadoOp=true;status('Confirmando la conexión…');pintar(true)
   try{await vvEnergiaCall(client,'confirmar',{estado:r.estado,codigo:r.codigo})}
   catch(e){info={conectado:false};status(e.message,true);return}
   finally{r.codigo=null;estadoOp=false;pintar()}
  }
  await actualizar()
 }
 reset();void inicio()
}
async function vvEnergiaEquipo(root,{client,proyecto,personas,nodo}){
 const zona=nodo('section','','vv-tab-caja vv-energia-equipo',root)
 nodo('h2','Niveles compartidos',null,zona)
 nodo('p','Solo niveles que cada persona eligió compartir con la coordinación de este proyecto.','vv-tab-gris',zona)
 try{
  const r=await client.rpc('vv_carga_01600',{p_proyecto:proyecto,p_op:'equipo',p_nivel:null})
  if(r.error)throw r.error
  if(!zona.isConnected)return
  const filas=Array.isArray(r.data)?r.data:[]
  if(!filas.length)nodo('p','Nadie compartió su nivel esta semana.','vv-tab-gris',zona)
  else for(const x of filas)nodo('p',(personas.get(x.persona)||'Integrante')+' · '+(x.nivel==='alta'?'Carga alta':'Carga moderada'),null,zona)
 }catch(e){
  if(!zona.isConnected)return
  const p=nodo('p',e?.code==='PGRST202'?'Esta función requiere la actualización 01600.':'No se pudieron consultar los niveles compartidos.','vv-tab-gris',zona);p.setAttribute('role','alert')
 }
}
// Controles de proceso interno; no publica en Saberes o Instagram.
const vvTiposDocumento01500=Object.freeze([["guia","Guía"],["procedimiento","Procedimiento"],["plan","Plan"],["registro","Registro"],["formulario","Formulario"],["protocolo","Protocolo"],["presentacion","Presentación"],["redes","Diseño para redes"],["material_propio","Material propio"],["mapa","Mapa"],["estudio","Estudio"],["postulacion","Postulación"],["constancia","Constancia"],["informe","Informe"],["oficio","Oficio"]]);
const vvControlesCampos01500=Object.freeze({"oficio":[["numero","Folio","text",true],["fecha","Fecha","date",true],["asunto","Asunto","text",true],["destinatario","Destinatario","text",true],["estado","Estado",["Borrador","En revisión","Enviado","Acuse"],true],["responsable","Responsable (opcional)","text"],["docs","Enlace al Docs o a la pestaña","url",true],["pestana","Nombre de la pestaña","text",true],["firmado","Enlace al PDF firmado (opcional)","url"]],"redes":[["texto","Texto","textarea",true],["canva","Canva editable","url"],["exportado","Exportado","url"],["revision","Revisión",["Borrador","En revisión","Aprobada","Cambios solicitados"]],["fecha_publicacion","Fecha de publicación","date"],["enlace","Enlace publicado","url"],["texto_alternativo","Texto alternativo","textarea"],["consentimiento","Consentimiento de rostros",["No aplica","Pendiente","Obtenido","No otorgado"]]],"material":[["titulo","Nombre","text",true],["soporte","Formato",["Digital","Impreso","Ambos"]],["editable","Editable","url"],["pdf","PDF final","url"],["tamano","Tamaño"],["papel","Papel"],["tinta","Tinta"],["cantidad","Cantidad","int"],["costo","Costo (MXN)","decimal"],["impresion","Fecha de impresión","date"],["recibio","Quién recibió"],["repartio","Dónde se repartió","textarea"],["existencia","Existencia","int"],["reimpresion","Reimpresión",["No prevista","Pendiente","Solicitada","Hecha"]],["saberes","¿Va a Saberes?",["Sí","No"]],["saberes_estado","Estado en Saberes",["Borrador","En revisión","Listo","Publicado fuera del panel"]],["saberes_publico","Enlace público","url"],["saberes_descarga","Descarga","url"],["saberes_licencia","Licencia"],["saberes_precio","Precio (MXN)","decimal"]]});
const vvControlesNombre01500={oficio:'Oficios',redes:'Publicaciones para redes',material:'Material propio'};

// Google Docs → menú de la pestaña → Copiar enlace. No se adivina ningún ID.
function vvOficioDocs01500(valor){
 try{
  const u=new URL(valor),id=u.pathname.match(/^\/document\/(?:u\/\d+\/)?d\/([a-zA-Z0-9_-]{10,128})(?:\/(?:edit|view))?\/?$/)?.[1];
  if(u.origin!=='https://docs.google.com'||u.username||u.password||!id)return null;
  const tabs=u.searchParams.getAll('tab'),tab=tabs[0]||'';
  if(tabs.length>1||(tabs.length===1&&!/^t\.[a-zA-Z0-9_-]{1,128}$/.test(tab)))return null;
  const base='https://docs.google.com/document/d/'+id+'/edit';
  return {base,tab,url:tab?base+'?tab='+tab:base};
 }catch{return null}
}

async function vvControles01500(host,{client,idProyecto,proyectos,opciones,estado,pintar,nodo,boton,campo,elegir,ventana,errorPanel}){
 const general=opciones.general;
 const permitidos=proyectos.filter(opciones.puede);
 const ambitos=[...(general?[['','General del colectivo']]:[]),...permitidos.map(p=>[p.id,p.nombre])];
 const actual=idProyecto??(ambitos.some(([id])=>id===estado.controlProyecto)?estado.controlProyecto:ambitos[0]?.[0]);
 const sec=nodo('section','','vv-ctrl01500',host);
 nodo('p','Aquí se sigue el proceso. Las versiones aprobadas se consultan en Documentos.','vv-tab-gris',sec);
 if(actual===undefined||!ambitos.some(([id])=>id===actual)){nodo('p','No tienes permiso de coordinación en este ámbito. Para Oficios, pide ayuda a la coordinación del proyecto o a Administración.','vv-tab-vacio',sec);return}
 if(idProyecto==null){
  nodo('p','Elige un proyecto en Ámbito para consultar o registrar sus oficios.','vv-tab-gris',sec);
  const ambito=elegir(sec,'Ámbito',ambitos,actual);
  ambito.onchange=()=>{estado.controlProyecto=ambito.value;pintar()};
 }
 const tipo=Object.hasOwn(vvControlesCampos01500,estado.controlTipo)?estado.controlTipo:'oficio';
 const nav=nodo('div','','vv-tab-subvistas',sec);nav.setAttribute('role','tablist');nav.setAttribute('aria-label','Controles');
 for(const [k,label] of Object.entries(vvControlesNombre01500)){
  const b=boton(nav,label,()=>{estado.controlTipo=k;pintar()},'vv-tab-subvista');
  b.setAttribute('role','tab');b.setAttribute('aria-selected',String(k===tipo));
 }
 const zona=nodo('div','','vv-tab-caja',sec);
 zona.setAttribute('role','tabpanel');zona.setAttribute('aria-label',vvControlesNombre01500[tipo]);
 const msg=nodo('p','Cargando…','vv-tab-gris',zona);msg.role='status';
 const scope={p_proyecto:actual||null,p_tipo:tipo};
 if(tipo==='oficio'&&!actual){msg.textContent='Los oficios se registran por proyecto, no en General del colectivo.';return}
 let r,plantilla=null,registroPlantilla=null;
 try{
  if(tipo==='oficio'){
   const p=await client.rpc('vv_oficio_plantilla_01500',{p_proyecto:actual});
   if(p.error)throw p.error;
   registroPlantilla=p.data;plantilla=vvOficioDocs01500(registroPlantilla?.url);
  }
  r=await client.rpc('vv_control_listar_01500',scope)
 }catch(e){r={error:e}}
 if(!zona.isConnected)return;
 if(r.error||!Array.isArray(r.data)){msg.role='alert';msg.className='err28';msg.textContent=['PGRST202','42883'].includes(r.error?.code)?'Controles se habilita después de aplicar y verificar la migración 01500.':'No se pudo cargar: '+errorPanel(r.error||new Error('Respuesta no válida.'));return}
 msg.remove();
 const campos=vvControlesCampos01500[tipo];
 if(tipo==='oficio'){
  if(!plantilla){
   nodo('p','Falta configurar la plantilla aprobada de Oficios.','vv-tab-vacio',zona).role='status'
   nodo('p',opciones.puedeEnlazarOficios
    ?'Administración puede enlazar el Google Docs institucional aprobado que usa este proyecto. Enlazarlo no crea un archivo ni cambia los permisos de Drive.'
    :'Pide a Administración que enlace el Google Docs aprobado de Oficios. Cuando esté listo, la coordinación del proyecto podrá registrar sus oficios.','vv-tab-gris',zona)
   if(opciones.puedeEnlazarOficios)boton(zona,'Enlazar plantilla de Oficios',enlazarPlantilla,'vv-tab-primario')
   return
  }
  nodo('p','En Google Drive los permisos son para todo el archivo. Quien tenga acceso al Docs puede ver todas sus pestañas; no pongas información que no se deba compartir con esas personas.','vv-tab-gris',zona);
  nodo('p','Un oficio = una pestaña del mismo Google Docs. Crea la pestaña en ese archivo y regístrala aquí; no crees una copia ni subas un PDF.','vv-tab-gris',zona);
  boton(zona,'Registrar oficio',()=>editar(),'vv-tab-primario');
 }else boton(zona,'＋ '+({redes:'Nueva publicación',material:'Nuevo material'})[tipo],()=>editar(),'vv-tab-primario');
 if(!r.data.length)nodo('p','Todavía no hay registros en este ámbito.','vv-tab-vacio',zona);
 const lista=nodo('div','','vv-tab-biblioteca',zona);
 const encabezado=tipo==='oficio'?'asunto':tipo==='redes'?'texto':'titulo';
 const tituloFila=d=>String(d[encabezado]||'').slice(0,100);
 for(const fila of r.data){
  const d=fila.datos||{};
  const card=nodo('article','','vv-tab-caja',lista);
  nodo('h3',tituloFila(d),null,card);
  if(tipo==='oficio'){
   nodo('p',[d.numero,d.estado].filter(Boolean).join(' · '),'vv-tab-gris',card);
   const enlace=vvOficioDocs01500(d.docs);
   const directo=enlace?.base===plantilla.base&&enlace.tab;
   const a=nodo('a','Abrir oficio ↗','vv-tab-cal-link',card);
   a.href=directo?enlace.url:plantilla.base;a.target='_blank';a.rel='noopener noreferrer';
   if(!directo)nodo('p','En el Docs busca la pestaña «'+d.pestana+'».','vv-tab-gris',card);
  }
  const detalles=nodo('details','','',card);
  nodo('summary','Ver datos del registro',null,detalles);
  const dl=nodo('dl','','',detalles);
  for(const [k,label,t] of campos){
   if(k===encabezado&&tipo!=='redes'||tipo==='oficio'&&k==='docs'||d[k]==null||d[k]==='')continue;
   nodo('dt',label,null,dl);
   const dd=nodo('dd','','',dl);
   if(t==='url'&&/^https:\/\/[^\s]+$/i.test(d[k])){
    const a=nodo('a','Abrir enlace ↗',null,dd);a.href=d[k];a.target='_blank';a.rel='noopener noreferrer';
   }else dd.textContent=String(d[k]);
  }
  boton(card,'Editar',()=>editar(fila),'vv-tab-subvista');
 }
 function enlazarPlantilla(){
  const d=ventana('Enlazar plantilla de Oficios'),f=nodo('form','','vv-tab-form',d)
  nodo('p','Pega el enlace al Google Docs ya aprobado. Es la plantilla institucional; los permisos de Drive se aplican al archivo completo, no a una pestaña.','vv-tab-gris',f)
  const enlace=campo(f,'Enlace al Google Docs aprobado','url',registroPlantilla?.url||'')
  enlace.required=true;enlace.maxLength=800
  const error=nodo('p','','err28',f);error.role='alert'
  const acc=nodo('div','','vv-tab-acciones',f)
  boton(acc,'Cancelar',()=>d.close(),'vv-tab-subvista')
  const guardar=nodo('button','Guardar enlace','vv-tab-primario',acc);guardar.type='submit'
  f.onsubmit=async e=>{
   e.preventDefault();if(guardar.disabled)return
   const docs=vvOficioDocs01500(enlace.value.trim())
   if(!docs){error.textContent='Pega un enlace válido a Google Docs.';enlace.focus();return}
   guardar.disabled=true;error.textContent=''
   try{
    const tabla=client.from('vv_biblioteca_documentos')
    // La política 01500 solo permite a Administración enlazar el único Docs vigente.
    const q=registroPlantilla?.id
     ?tabla.update({url:docs.base}).eq('id',registroPlantilla.id).eq('tipo','oficio').eq('activo',true)
     :tabla.insert({titulo:'Plantilla institucional de Oficios',tipo:'oficio',version:'1.0',activo:true,para_nuevos:false,url:docs.base})
    const r=await q.select('id').single()
    if(r.error||!r.data?.id)throw r.error||new Error('No se confirmó el enlace.')
    d.close();pintar()
   }catch(e){error.textContent=e.code==='23505'?'Otra persona ya enlazó la plantilla. Cierra este formulario y vuelve a abrir Oficios.':'No se pudo enlazar: '+errorPanel(e)}
   finally{guardar.disabled=false}
  }
  enlace.focus()
 }
 function editar(fila={}){
  const w=ventana(tipo==='oficio'?(fila.id?'Editar oficio':'Registrar oficio'):(fila.id?'Editar registro':'Nuevo registro'));
  const f=nodo('form','','vv-tab-form',w);
  nodo('p',idProyecto==null?(ambitos.find(([id])=>id===actual)?.[1]||''):'Este proyecto','vv-tab-gris',f);
  const camposUi=new Map();
  let grid=null;
  for(const [k,label,t='text',requerido] of campos){
   if(!grid||k==='saberes'){if(k==='saberes'){nodo('h3','Saberes',null,f);nodo('p','Solo seguimiento; esto no publica ni cambia Saberes.','vv-tab-gris',f)}grid=nodo('div','','vv-ctrl01500-grid',f)}
   const defecto=tipo==='oficio'?({fecha:opciones.hoy?.()||new Date().toISOString().slice(0,10),docs:plantilla.base,estado:'Borrador'})[k]:null;
   const valor=fila.datos?.[k]??defecto??'';
   const input=Array.isArray(t)?elegir(grid,label,[['','Sin definir'],...t.map(x=>[x,x])],valor):campo(grid,label,['int','decimal'].includes(t)?'number':t,valor);
   input.required=!!requerido;
   if(['int','decimal'].includes(t)){input.min='0';input.step=t==='int'?'1':'0.01'}
   else if(t!=='date'&&!Array.isArray(t))input.maxLength=t==='textarea'?4000: t==='url'?800:200;
   camposUi.set(k,[input,t]);
  }
  const error=nodo('p','','err28',f);error.role='alert';
  let sugerir=null;
  if(tipo==='oficio'){
   const folio=camposUi.get('numero')[0],fecha=camposUi.get('fecha')[0],asunto=camposUi.get('asunto')[0],pestana=camposUi.get('pestana')[0],enlace=camposUi.get('docs')[0];
   folio.maxLength=28;folio.setAttribute('autocapitalize','characters');
   const ayuda=nodo('div','','vv-ctrl01500-ayuda',f);
   const sugerido=campo(ayuda,'Nombre sugerido de la pestaña','text','');sugerido.readOnly=true;
   const mensaje=nodo('p','','vv-tab-gris',ayuda);mensaje.role='status';
   const prepararNombre=()=>{
    const tema=Array.from(asunto.value.trim().replace(/\s+/g,' ')).slice(0,48).join('');
    sugerido.value=folio.value.trim().toUpperCase()&&tema?folio.value.trim().toUpperCase()+' · '+tema:'';
   };
   folio.addEventListener('input',prepararNombre);asunto.addEventListener('input',prepararNombre);
   prepararNombre();
   const otro=boton(ayuda,'Sugerir otro folio',()=>sugerir(true),'vv-tab-subvista');
   boton(ayuda,'Usar nombre sugerido',()=>{if(sugerido.value)pestana.value=sugerido.value},'vv-tab-subvista');
   boton(ayuda,'Copiar nombre sugerido',async()=>{
    if(!sugerido.value){mensaje.textContent='Completa folio y asunto primero.';return}
    try{await navigator.clipboard.writeText(sugerido.value);mensaje.textContent='Nombre copiado.'}
    catch{sugerido.focus();sugerido.select();mensaje.textContent='Nombre seleccionado para copiar.'}
   },'vv-tab-subvista');
   const abrir=nodo('a','Abrir plantilla aprobada ↗','vv-tab-cal-link',ayuda);
   abrir.href=plantilla.base;abrir.target='_blank';abrir.rel='noopener noreferrer';
   nodo('p','Para enlace directo, copia el enlace desde el menú de la pestaña en Google Docs. Si dejas el enlace al archivo, se mostrará qué pestaña buscar.','vv-tab-gris',ayuda);
   enlace.addEventListener('change',()=>{const validado=vvOficioDocs01500(enlace.value.trim());if(validado?.base===plantilla.base)enlace.value=validado.url});
   let seq=0;
   sugerir=async(forzar=false)=>{
    const anio=Number(fecha.value.slice(0,4));if(anio<1900||anio>2199)return;
    const num=++seq,anterior=folio.value;otro.disabled=true;
    try{
     const r=await client.rpc('vv_oficio_sugerir_01500',{p_proyecto:actual,p_anio:anio});
     if(r.error||!r.data)throw r.error||new Error('Sin sugerencia disponible.');
     if(num===seq&&w.isConnected&&folio.value===anterior&&(!fila.id||forzar)){folio.value=r.data;prepararNombre()}
    }catch(e){if(num===seq&&w.isConnected)error.textContent='No se pudo sugerir el folio: '+errorPanel(e)}
    finally{if(num===seq)otro.disabled=false}
   };
   fecha.addEventListener('change',()=>{if(!fila.id)sugerir()});
   if(!fila.id)sugerir();
  }
  const acc=nodo('div','','vv-tab-acciones',f);
  boton(acc,'Cancelar',()=>w.close(),'vv-tab-subvista');
  const g=nodo('button','Guardar','vv-tab-primario',acc);g.type='submit';
  f.onsubmit=async ev=>{
   ev.preventDefault();error.textContent='';
   const datos={};
   for(const [k,[input,t]] of camposUi){
    const v=input.value.trim();if(input.required&&!v){error.textContent='Completa el campo requerido.';input.focus();return}
    if(v==='')continue;
    if(t==='url'&&!/^https:\/\/[^\s]+$/i.test(v)){error.textContent='Usa enlaces que empiecen con https://.';input.focus();return}
    datos[k]=['int','decimal'].includes(t)?Number(v):v;
   }
   if(tipo==='oficio'){
    const destino=vvOficioDocs01500(datos.docs);
    if(destino?.base!==plantilla.base){error.textContent='Usa el mismo Docs aprobado o un enlace válido a una pestaña de ese archivo.';camposUi.get('docs')[0].focus();return}
    datos.docs=destino.url;datos.numero=datos.numero.toUpperCase();
   }
   g.disabled=true;
   try{
    const r=await client.rpc('vv_control_guardar_01500',{...scope,p_id:fila.id||null,p_version:fila.version??null,p_datos:datos});
    if(r.error||!r.data?.id)throw r.error||new Error('No se confirmó el guardado.');
    w.close();pintar();
   }catch(e){error.textContent='No se guardó: '+errorPanel(e)}finally{g.disabled=false}
  };
 }
}
// Foros 02100: contenido de integrantes siempre se presenta como texto.
async function vvForos02100(host,{client,proyecto,origen,estado,guardarVista=()=>{},modera,nodo,boton,campo,elegir,ventana,errorPanel}){
 const sec=nodo('section','','vv-foro02100',host), proyectoId=proyecto?.id||null;
 const cats=['Compras','Constancias','Comunicación','Sede'];
 const modos={propuesta:'Propuesta',elegir:'Elegir opción',puntuar:'Puntuar (1–5)',ordenar:'Ordenar opciones',horario:'Elegir horario'};
 const reacciones={apoyo:'Apoyo',duda:'Duda',objecion:'Objeción'};
 const dt=x=>x?new Date(x).toLocaleString('es-MX',{timeZone:'America/Mexico_City'}):'';
 const eZona=nodo('p','','err28',sec);eZona.role='alert';
 const call=async(op,d={})=>{
  const r=await client.rpc('vv_foro_02100',{op,p_proyecto:proyectoId,d});
  if(r.error)throw r.error;
  return r.data;
 };
 const error=e=>{if(!sec.isConnected)return;eZona.textContent=['PGRST202','42883'].includes(e?.code)?'Foros se habilita después de verificar la migración 02100.':'No se pudo completar. '+errorPanel(e)};
 const shell=nodo('div','','',sec);
 const titulo=nodo('h3',origen?'Comentarios del registro':'Foros y decisiones',null,shell);
 if(!origen)guardarVista();
 const nav=nodo('div','','vv-tab-acciones',shell);
 const cuerpo=nodo('div','','',shell);
 let tema=null, temas=[], filtro='', seq=0;
 const accion=(p,t,fn,clase,icono)=>vvRotularIcono(boton(p,t,fn,clase),t,icono);
 function modal(label,edita,guardar){
  const w=ventana(label),f=nodo('form','','vv-tab-form vv-foro02100',w);
  const leer=edita(f), err=nodo('p','','err28',f);err.role='alert';
  const acciones=nodo('div','','vv-tab-acciones',f);
  boton(acciones,'Cancelar',()=>w.close(),'vv-tab-subvista');
  const g=nodo('button','Guardar','vv-tab-primario',acciones);g.type='submit';
  f.onsubmit=async e=>{
   e.preventDefault();g.disabled=true;err.textContent='';
   try{const valor=leer();await guardar(valor);w.close();if(sec.isConnected)await cargar()}catch(e){err.textContent='No se guardó. '+errorPanel(e)}finally{g.disabled=false}
  };
 }
 const control=(f,label,type,value,max=0,req=false)=>{const n=campo(f,label,type,value);if(max)n.maxLength=max;n.required=req;return n};
 const topicKey=()=>proyectoId||'general';
 const temaDatos=()=>({tema:tema?.id||null,...(origen||{})});
 function temaNuevo(){
  modal('Nuevo tema',f=>{
   const categoria=elegir(f,'Tema',cats.map(c=>[c,c]),filtro||cats[0]);
   const titulo=control(f,'Título','text','',160,true),contexto=control(f,'Contexto','textarea','',6000,true);
   const privacidad=modera?elegir(f,'Visibilidad',[['equipo','Equipo del proyecto'],['privada','Solo coordinación']],'equipo'):null;
   return ()=>({categoria:categoria.value,titulo:titulo.value.trim(),contexto:contexto.value.trim(),privada:privacidad?.value==='privada'});
  },async d=>{estado.foroTemaId=await call('tema',d);estado.foroTemaProyecto=topicKey();guardarVista()})
 }
 async function comentar(padre=null){
  let miembros=[];
  try{miembros=await call('miembros',temaDatos())||[]}catch(e){error(e);return}
  if(!sec.isConnected)return;
  modal(padre?'Responder':'Nuevo comentario',f=>{
   const texto=control(f,'Comentario','textarea','',6000,true);
   const nombre=elegir(f,'Mencionar a',[['','Sin mención'],...miembros.map(p=>[p.id,p.nombre])],'');
   const foro=origen&&!padre?elegir(f,'Vincular a foro (opcional)',[['','Sin vínculo'],...temas.map(t=>[t.id,t.titulo])],''):null;
   return ()=>({...temaDatos(),tema:foro?.value||tema?.id||null,padre:padre?.id||null,cuerpo:texto.value.trim(),mencion:nombre.value||null});
  },async d=>{
   if(origen&&padre?.vinculado){
    // Responder a un comentario enlazado se hace dentro de su hilo de foro.
    throw Error('Abre el tema del foro para responder a este comentario vinculado.');
   }
   await call('mensaje',d)
  })
 }
 function reaccionar(m){
  modal('Reacción',f=>{
   const clase=elegir(f,'Reacción',Object.entries(reacciones),'apoyo'),motivo=control(f,'Motivo de la reacción','textarea','',1200,true);
   return ()=>{if(!motivo.value.trim())throw Error('Agrega el motivo de tu reacción.');return {mensaje:m.id,clase:clase.value,motivo:motivo.value.trim()}};
  },d=>call('reaccion',d))
 }
 function renderMensajes(z,ms){
  const hijos=new Map(),ids=new Set(ms.map(m=>m.id));
  for(const m of ms){const k=ids.has(m.padre)?m.padre:null;if(!hijos.has(k))hijos.set(k,[]);hijos.get(k).push(m)}
  const render=(l,raiz,depth=0)=>{
   for(const m of l){
    const a=nodo('article','','vv-tab-caja vv-foro-mensaje',raiz);
    nodo('small',m.nombre+' · '+dt(m.creado)+(m.resuelto?' · Resuelto':'')+(m.oculto?' · Oculto':'')+(origen&&m.vinculado?' · Vinculado a foro':''),'vv-tab-gris',a);
    nodo('p',m.cuerpo,'vv-foro-texto',a);
    for(const r of m.reacciones||[])nodo('p',reacciones[r.clase]+' · '+r.nombre+(r.motivo?' · '+r.motivo:''),'vv-tab-gris vv-foro-texto',a);
    const ac=nodo('div','','vv-tab-acciones',a);
    if(!origen||!m.vinculado)boton(ac,'Responder',()=>comentar(m),'vv-tab-subvista');
    boton(ac,'Reaccionar',()=>reaccionar(m),'vv-tab-subvista');
    if(modera)boton(ac,m.oculto?'Volver a mostrar':'Ocultar',async()=>{try{await call('moderar',{mensaje:m.id});await cargar()}catch(e){error(e)}},'vv-tab-subvista');
    if(modera||m.mia)boton(ac,m.resuelto?'Reabrir':'Resolver',async()=>{try{await call('resolver',{mensaje:m.id});await cargar()}catch(e){error(e)}},'vv-tab-subvista');
    if(hijos.has(m.id)){const nested=nodo('div','','vv-foro-hijos',depth<2?a:raiz);render(hijos.get(m.id),nested,depth+1)}
   }
  };
  if(!ms.length)nodo('p','Todavía no hay comentarios.','vv-tab-gris',z);else render(hijos.get(null)||[],z);
 }
 function nuevaConsulta(){
  modal('Nueva propuesta o encuesta',f=>{
   const modo=elegir(f,'Modalidad',Object.entries(modos),'propuesta');
   const titulo=control(f,'Título','text','',160,true), contexto=control(f,'Contexto','textarea','',6000,true);
   const opciones=control(f,'Opciones (una por línea)','textarea','',1500),plazo=control(f,'Plazo (opcional, hora local)','datetime-local','');
   const quorum=control(f,'Quórum (opcional)','number','');quorum.min=1;quorum.max=999;
   const ajustar=()=>{plazo.required=modo.value==='propuesta'};modo.onchange=ajustar;ajustar();
   nodo('p','Si una propuesta no tiene opciones, se vota Apoyo, Duda u Objeción. Para horario, incluye fecha, hora y zona en cada opción.','vv-tab-gris',f);
   return ()=>({...temaDatos(),modalidad:modo.value,titulo:titulo.value.trim(),contexto:contexto.value.trim(),
    opciones:opciones.value.split('\n').map(x=>x.trim()).filter(Boolean),plazo:plazo.value?new Date(plazo.value).toISOString():null,quorum:quorum.value||null});
  },d=>call('consulta',d))
 }
 function votar(c){
  modal('Votar: '+c.titulo,f=>{
   const previo=c.votos.find(v=>v.mia);
   let selects;
   if(c.modalidad==='puntuar'||c.modalidad==='ordenar'){
    const max=c.modalidad==='puntuar'?5:c.opciones.length;
    selects=c.opciones.map((label,i)=>elegir(f,label,Array.from({length:max},(_,j)=>[String(j+1),String(j+1)]),String(previo?.respuesta?.[i]||i%max+1)));
   }else{
    const opts=c.opciones.map((l,i)=>[String(i),l]);
    if(c.modalidad==='propuesta')opts.unshift(...Object.entries(reacciones));
    selects=[elegir(f,'Tu voto',[['','Elige tu voto'],...opts],previo?String(previo.respuesta):'')];selects[0].required=true;
   }
   const razon=control(f,'Motivo','textarea',previo?.motivo||'',1200);
   return ()=>{
    const v=selects[0].value, respuesta=['puntuar','ordenar'].includes(c.modalidad)?selects.map(x=>Number(x.value)):(/^\d+$/.test(v)?Number(v):v);
    if(c.modalidad==='propuesta'&&!razon.value.trim())throw Error('Agrega el motivo de tu voto.');
    return {...temaDatos(),consulta:c.id,respuesta,motivo:razon.value.trim()};
   };
  },d=>call('voto',d))
 }
 function definir(c,op){
  const conf={resultado:['Registrar resultado','Resultado','textarea',4000],tarea:['Crear tarea del resultado','Título de la tarea','text',160],acuerdo:['Crear acuerdo en minuta','Texto del acuerdo','textarea',500]}[op];
  modal(conf[0],f=>{
   const entrada=control(f,conf[1],conf[2],op==='tarea'?c.titulo:op==='acuerdo'?c.resultado.slice(0,500):'',conf[3],true);
   let minuta;
   if(op==='acuerdo'){
    minuta=elegir(f,'Minuta',[['','Cargando minutas…']],'');minuta.required=true;
    let q=client.from('vv_notas_proyecto').select('id,titulo').eq('tipo','minuta').eq('archivada',false).order('titulo').limit(100);
    q=proyectoId?q.eq('proyecto_id',proyectoId):q.is('proyecto_id',null);
    Promise.resolve(q).then(r=>{
     if(r.error){minuta.replaceChildren(new Option('No se pudieron cargar: '+errorPanel(r.error),''));return}
     minuta.replaceChildren(new Option('Elige una minuta',''),...(r.data||[]).map(n=>new Option(n.titulo,n.id)));
    }).catch(e=>minuta.replaceChildren(new Option('No se pudieron cargar: '+errorPanel(e),'')));
   }
   if(op!=='resultado')nodo('p','No se asignará responsable ni fecha.','vv-tab-gris',f);
   return ()=>({...temaDatos(),consulta:c.id,[op==='acuerdo'?'texto':op==='tarea'?'titulo':'resultado']:entrada.value.trim(),minuta:minuta?.value||null});
  },d=>call(op,d))
 }
 function renderConsulta(z,c){
  const a=nodo('article','','vv-tab-caja',z);
  nodo('h4',c.titulo,null,a);
  nodo('small',modos[c.modalidad]+' · '+c.nombre+(c.plazo?' · Cierra '+dt(c.plazo)+' (hora de México)':'')+(c.quorum?' · Quórum '+c.quorum:''),'vv-tab-gris',a);
  nodo('p',c.contexto,'vv-foro-texto',a);
  if(c.opciones.length)nodo('p','Opciones: '+c.opciones.join(' · '),'vv-foro-texto',a);
  nodo('p',c.votos.length+' respuestas','vv-tab-gris',a);
  for(const v of c.votos){
   const r=Array.isArray(v.respuesta)?c.opciones.map((k,i)=>k+': '+v.respuesta[i]).join(' · '):typeof v.respuesta==='number'?c.opciones[v.respuesta]:reacciones[v.respuesta]||v.respuesta;
   nodo('p',v.nombre+' · '+r+(v.motivo?' · '+v.motivo:''),'vv-foro-texto',a);
  }
  const b=nodo('div','','vv-tab-acciones',a);
  if(c.resultado){
   nodo('p','Resultado: '+c.resultado+' · '+c.resultado_autor+' · '+dt(c.resultado_fecha),'vv-foro-texto',a);
   if(modera&&proyectoId&&!c.tarea)boton(b,'Crear tarea',()=>definir(c,'tarea'),'vv-tab-subvista');
   if(modera&&tema.privada&&!c.acuerdo)nodo('small','Para conservar la privacidad, este resultado no pasa a una minuta.','vv-tab-gris',a);
   if(modera&&!tema.privada&&!c.acuerdo)boton(b,'Crear acuerdo de minuta',()=>definir(c,'acuerdo'),'vv-tab-subvista');
   if(c.tarea)nodo('small','Tarea creada.','vv-tab-gris',a);
   if(c.acuerdo)nodo('small','Acuerdo guardado en la minuta.','vv-tab-gris',a);
  }else{
   if(!c.plazo||new Date(c.plazo)>new Date())boton(b,c.votos.some(v=>v.mia)?'Cambiar mi voto':'Votar',()=>votar(c),'vv-tab-subvista');
   if(modera)boton(b,'Registrar resultado',()=>definir(c,'resultado'),'vv-tab-subvista');
  }
 }
 function abrirTema(id){
  estado.foroTemaProyecto=topicKey();estado.foroTemaId=id;guardarVista();cargar()
 }
 async function cargar(){
  const run=++seq;eZona.textContent='';nav.replaceChildren();cuerpo.replaceChildren();
  const espera=nodo('p','Cargando…','vv-tab-gris',cuerpo);espera.role='status';
  try{
   temas=await call('temas');if(run!==seq||!sec.isConnected)return;espera.remove();
   tema=origen?null:temas.find(t=>t.id===estado.foroTemaId&&estado.foroTemaProyecto===topicKey())||null;
   if(origen){
    accion(nav,'Comentar',()=>comentar(),'vv-tab-primario','notebook-pen');
    const ms=await call('mensajes',temaDatos());if(run===seq&&sec.isConnected)renderMensajes(cuerpo,ms);
   }else if(tema){
    accion(nav,'Volver a Foros y decisiones',()=>abrirTema(null),'vv-tab-subvista','arrow-left');
    accion(nav,'Comentar',()=>comentar(),'vv-tab-primario','notebook-pen');
    if(modera)accion(nav,'Nueva propuesta o encuesta',nuevaConsulta,'vv-tab-subvista','plus');
    nodo('small',tema.categoria+(tema.privada?' · Solo coordinación':''),'vv-tab-gris',cuerpo);
    nodo('h4',tema.titulo,null,cuerpo);nodo('p',tema.contexto,'vv-foro-texto',cuerpo);
    const [ms,cs]=await Promise.all([call('mensajes',temaDatos()),call('consultas',temaDatos())]);if(run!==seq||!sec.isConnected)return;
    if(cs.length){nodo('h4','Propuestas y encuestas',null,cuerpo);for(const c of cs)renderConsulta(cuerpo,c)}
    nodo('h4','Conversación',null,cuerpo);renderMensajes(cuerpo,ms);
   }else{
    accion(nav,'Nuevo tema',temaNuevo,'vv-tab-primario','plus');
    boton(nav,'Avisos internos',async()=>{
     const w=ventana('Avisos internos'), listado=nodo('div','','vv-foro02100',w);
     try{
      const avisos=await call('avisos');
      if(!avisos.length)nodo('p','No hay avisos.','vv-tab-gris',listado);
      for(const a of avisos){
       const etiqueta={mencion:'Mención',consulta:'Nueva propuesta o encuesta',resultado:'Resultado'}[a.clase]||a.clase;
       const desc=nodo('article','','vv-tab-caja',listado);
       nodo('p',etiqueta+(a.titulo?' · '+a.titulo:'')+(a.leido?' · Leído':'')+' · '+dt(a.creado),null,desc);
       if(a.tema)boton(desc,'Abrir tema',async()=>{try{await call('leer_aviso',{id:a.id});w.close();abrirTema(a.tema)}catch(e){nodo('p',errorPanel(e),'err28',desc)}},'vv-tab-subvista');
       else if(!a.leido)boton(desc,'Marcar leído',async()=>{try{await call('leer_aviso',{id:a.id});desc.textContent='Mención en un comentario · Leído'}catch(e){nodo('p',errorPanel(e),'err28',desc)}},'vv-tab-subvista');
      }
     }catch(e){nodo('p',errorPanel(e),'err28',listado).role='alert'}
    },'vv-tab-subvista');
    const grupo=elegir(cuerpo,'Filtrar tema',[['','Todos los temas'],...cats.map(c=>[c,c])],filtro);
    const lista=nodo('div','','vv-foro-grid',cuerpo);
    const render=()=>{lista.replaceChildren();
     const visibles=temas.filter(t=>!filtro||t.categoria===filtro);
     if(!visibles.length)nodo('p',filtro?'No hay temas en esta categoría. Elige otra categoría o crea un tema.':'Aún no hay temas. Pulsa Nuevo tema para iniciar una conversación.','vv-tab-gris',lista);
     for(const t of visibles){const card=nodo('article','','vv-tab-caja',lista);nodo('small',t.categoria+(t.privada?' · Privado':''),'vv-tab-gris',card);nodo('h4',t.titulo,null,card);boton(card,'Abrir tema · '+t.titulo,()=>abrirTema(t.id),'vv-tab-subvista')}
    };
    grupo.onchange=()=>{filtro=grupo.value;render()};render();
   }
  }catch(e){espera.remove();error(e)}
 }
 await cargar()
}
// Sala y minuta reservadas por invitación. No se inicia ninguna llamada de red a proveedores.
const vvEsReunion02200=x=>x?.tipo==='reunion'||/(^|[^\p{L}])reuni[oó]n($|[^\p{L}])/iu.test(x?.titulo||'')
const vvReunionUrl02200=s=>typeof s==='string'&&s.length<=450&&/^https:\/\/(meet\.jit\.si\/[A-Za-z0-9_-]{6,100}|meet\.google\.com\/[a-z]{3}-[a-z]{4}-[a-z]{3}|([a-z0-9-]+\.)*zoom\.us\/j\/[0-9]{9,12}(\?pwd=[A-Za-z0-9._~%-]{1,160})?)$/.test(s)
const vvNotaGranolaUrl02200=s=>typeof s==='string'&&s.length<=480&&/^https:\/\/(notes|app)[.]granola[.]ai\/[A-Za-z0-9/_?.=&%#~+-]{1,448}$/.test(s)
async function vvReunionMontar02200(padre,{client,actividad,coordina=false}){
 if(!vvEsReunion02200(actividad)||!actividad.id)return
 const rpc=async(op,d={})=>{
  const r=await client.rpc('vv_reunion_02200',{op,d:{actividad:actividad.id,...d}})
  if(r.error)throw r.error
  return r.data
 }
 const n=(padre,tag,t='',cl='')=>{const x=document.createElement(tag);x.textContent=t;if(cl)x.className=cl;padre.append(x);return x}
 const b=(padre,t,f)=>{const x=n(padre,'button',t,'vv-tab-subvista');x.type='button';x.onclick=f;return x}
 const caja=n(padre,'section','','vv-reunion22');caja.hidden=true
 let datos=null
 function pintar(){
  if(!caja.isConnected)return
  caja.replaceChildren()
  if(!datos){caja.remove();return}
  caja.hidden=false
  n(caja,'h3','Videollamada y minuta de esta reunión')
  const horario=datos.fecha&&datos.hora&&!datos.horario_desactualizado?datos.fecha+' · '+datos.hora+' (centro de México)':'Hora de reunión sin confirmar.'
  n(caja,'p',horario)
  if(datos.solicitante&&datos.enlace)n(caja,'p','Solicitó el enlace: '+datos.solicitante)
  if(datos.cancelada)n(caja,'p','Esta reunión se canceló. No se muestra el enlace.')
  else if(datos.horario_desactualizado)n(caja,'p','La fecha cambió. Confirma el horario antes de compartir el enlace.')
  else if(vvReunionUrl02200(datos.enlace)){
   const a=n(caja,'a','Abrir videollamada','vv-tab-cal-link');a.href=datos.enlace;a.target='_blank';a.rel='noopener noreferrer';a.referrerPolicy='no-referrer'
  }else n(caja,'p','Todavía no hay enlace de videollamada.')
  const material=['agenda','acuerdos','tareas'],labels={agenda:'Orden del día',acuerdos:'Acuerdos',tareas:'Tareas acordadas'}
  if(material.some(k=>datos[k])||vvNotaGranolaUrl02200(datos.nota_granola)){
   const min=n(caja,'details');n(min,'summary','Ver minuta de esta reunión')
   for(const k of material)if(datos[k]){n(min,'h4',labels[k]);n(min,'p',datos[k],'vv-reunion22-texto')}
   if(vvNotaGranolaUrl02200(datos.nota_granola)){const a=n(min,'a','Abrir nota de Granola','vv-tab-cal-link');a.href=datos.nota_granola;a.target='_blank';a.rel='noopener noreferrer';a.referrerPolicy='no-referrer'}
  }
  if(!datos.gestiona)return
  if(!datos.fecha||datos.cancelada){n(caja,'p','Para preparar un enlace, primero confirma la fecha de una reunión activa.');return}
  const abre=b(caja,datos.version?'Editar enlace y minuta':'Pedir enlace reunión',()=>{abre.hidden=true;editor.hidden=false;hora.focus()})
  const editor=n(caja,'form','','vv-reunion22-form');editor.hidden=true
  n(editor,'p','Esto solo guarda un enlace en el panel para las personas que marques. No crea reuniones, cuentas ni invitaciones externas.')
  const etiqueta=(t,tipo,v='')=>{const l=n(editor,'label',t,'vv-reunion22-campo');const x=n(l,tipo==='textarea'?'textarea':'input');if(tipo!=='textarea')x.type=tipo;x.value=v||'';return x}
  const hora=etiqueta('Hora confirmada (centro de México)','time',datos.horario_desactualizado?'':datos.hora)
  const enlace=etiqueta('Enlace HTTPS de Jitsi Meet, Google Meet o Zoom','url',datos.enlace);enlace.maxLength=450
  b(editor,'Generar enlace Jitsi',()=>{
   if(!globalThis.crypto?.randomUUID){msg.textContent='No se pudo generar aquí. Pega un enlace aprobado.';return}
   enlace.value='https://meet.jit.si/VolcanVivo-'+crypto.randomUUID().replaceAll('-','');alerta('Enlace preparado, todavía no guardado.',false)
  })
  n(editor,'p','Jitsi público puede pedir autenticación al anfitrión o no estar disponible. También puedes pegar tu propio enlace de los servicios indicados.')
  const participantes=n(editor,'fieldset');n(participantes,'legend','Verán el enlace y la minuta en el panel')
  const opciones=Array.isArray(datos.opciones)?datos.opciones:[],marcados=new Set(datos.invitados||[]),controles=[]
  if(!opciones.length)n(participantes,'p','No hay integrantes vigentes para invitar.')
  for(const p of opciones){const l=n(participantes,'label','','vv-reunion22-check');const c=n(l,'input');c.type='checkbox';c.value=p.id;c.checked=marcados.has(p.id);n(l,'span',p.nombre);controles.push(c)}
  if(datos.privada)n(editor,'p','Reunión privada: el voluntariado no puede ser invitado.')
  const minuta={}
  for(const k of material){minuta[k]=etiqueta(labels[k],'textarea',datos[k]);minuta[k].maxLength=6000;minuta[k].rows=k==='agenda'?3:2}
  const notaGranola=etiqueta('Enlace de la nota de Granola (opcional)','url',datos.nota_granola);notaGranola.maxLength=480
  n(editor,'p','Pega manualmente el enlace de la nota. El panel no vincula notas automáticamente ni cambia sus permisos en Granola.')
  n(editor,'p','Anota solo acuerdos reales. Si no se nombraron responsables o plazos, déjalos sin indicar. No se crean tareas automáticamente.')
  const msg=n(editor,'p','','vv-reunion22-error');msg.role='alert'
  const alerta=(texto,error=true)=>{msg.role=error?'alert':'status';msg.classList.toggle('vv-reunion22-error',error);msg.textContent=texto}
  const acciones=n(editor,'div','','vv-tab-acciones')
  const cancelar=b(acciones,'Cerrar edición',()=>{pintar()})
  const guardar=n(acciones,'button','Guardar enlace y minuta','vv-tab-primario');guardar.type='submit'
  editor.noValidate=true
  editor.onsubmit=async e=>{
   e.preventDefault();if(guardar.disabled)return
   if(!hora.value){alerta('Indica la hora real de la reunión.');hora.focus();return}
   const url=enlace.value.trim()
   if(url&&!vvReunionUrl02200(url)){alerta('Revisa el enlace HTTPS de Jitsi Meet, Google Meet o Zoom.');enlace.focus();return}
   const nota=notaGranola.value.trim()
   if(nota&&!vvNotaGranolaUrl02200(nota)){alerta('Pega el enlace HTTPS de la nota de Granola.');notaGranola.focus();return}
   guardar.disabled=cancelar.disabled=true;alerta('Guardando…',false)
   try{
    const resp=await rpc('guardar',{fecha:datos.fecha,hora:hora.value,enlace:url,version:datos.version,invitados:controles.filter(c=>c.checked).map(c=>c.value),agenda:minuta.agenda.value,acuerdos:minuta.acuerdos.value,tareas:minuta.tareas.value,nota_granola:nota})
    if(!resp||resp.version<=datos.version)throw Error('No se confirmó el guardado. Vuelve a abrir la reunión antes de reintentar.')
    datos=resp;pintar()
    const ok=n(caja,'p','Enlace y minuta guardados en esta reunión.');ok.role='status'
   }catch(err){alerta(err?.message||'No se pudo guardar.')}
   finally{guardar.disabled=cancelar.disabled=false}
  }
 }
 try{datos=await rpc('leer');pintar()}
 catch(err){
  if(!caja.isConnected)return
  if(!coordina&&['PGRST202','42883','42501'].includes(err?.code)){caja.remove();return}
  caja.hidden=false
  const x=n(caja,'p',['PGRST202','42883'].includes(err?.code)?'Videollamada y minuta reservada requieren la actualización pendiente 02200.':'No se pudo consultar la reunión. '+(err?.message||''),'vv-reunion22-error');x.role='alert'
 }
}

// Apuntarse no confirma el estado de la app ni crea notas en el panel.
const vvAbrirGranola02200='granola://new-document?creation_source=volcanvivo-panel'
async function vvGranolaMontar02200(padre,{client,actividad}){
 if(!vvEsReunion02200(actividad)||!actividad.id)return
 const n=(p,t,s='',c='')=>{const e=document.createElement(t);e.textContent=s;if(c)e.className=c;p.append(e);return e}
 const b=(p,s,f)=>{const e=n(p,'button',s,'vv-tab-subvista');e.type='button';e.onclick=f;return e}
 const link=(p,s,url,externo=false)=>{const e=n(p,'a',s,'vv-tab-cal-link');e.href=url;if(externo){e.target='_blank';e.rel='noopener noreferrer';e.referrerPolicy='no-referrer'}return e}
 const caja=n(padre,'section','','vv-reunion22 vv-granola22')
 caja.setAttribute('aria-label','Apunte para Granola')
 n(caja,'h3','Apunte para Granola')
 const contenido=n(caja,'div'),aviso=n(caja,'p','Consultando apunte…','vv-reunion22-error')
 aviso.role='status'
 let datos=null,enCurso=false
 function mensaje(s,err=false){aviso.role=err?'alert':'status';aviso.textContent=s||''}
 function pintar(){
  if(!caja.isConnected)return
  contenido.replaceChildren()
  if(!datos){caja.remove();return}
  if(datos.bloqueado){n(contenido,'p',datos.mensaje);return}
  n(contenido,'p','Avisa a las personas antes de transcribir. El panel no puede verificar si Granola está transcribiendo ni crea una nota.')
  const acciones=n(contenido,'div','','vv-tab-acciones')
  if(datos.apunte){
   const estado=datos.estado==='confirmado'?'Confirmó que está transcribiendo':'Se apuntó'
   n(contenido,'p',estado+' · '+(datos.nombre||'Integrante del proyecto')).role='status'
   if(datos.mio){
    if(datos.estado==='apuntado'){
     link(acciones,'Abrir Granola',vvAbrirGranola02200)
     link(acciones,'Si no abre, abre Granola y crea una nota nueva', 'https://app.granola.ai',true)
     if(datos.puede_confirmar)b(acciones,'Confirmar que está transcribiendo',()=>operar('confirmar'))
     b(acciones,'Cancelar apunte',()=>operar('cancelar'))
    }else b(acciones,'Terminar confirmación',()=>operar('terminar'))
   }else if(datos.puede_liberar){
    const abrir=b(acciones,'Liberar apunte',()=>{
     abrir.hidden=true;conf.hidden=false;no.focus()
    })
    const conf=n(contenido,'div','','vv-granola22-confirmar');conf.hidden=true
    n(conf,'p','Comprueba primero que la persona no está usando Granola para esta reunión. Quedará registrado quién liberó el apunte.')
    const no=b(conf,'Conservar apunte',()=>{conf.hidden=true;abrir.hidden=false;abrir.focus()})
    b(conf,'Sí, liberar apunte',()=>operar('liberar'))
   }
  }else if(datos.puede_apuntarse)b(acciones,'Grabar con Granola',()=>operar('apuntarse'))
  else n(contenido,'p','Esta cuenta no puede apuntarse para transcribir esta reunión.')
  b(acciones,'Actualizar apunte',()=>operar('leer'))
 }
 async function operar(op){
  if(enCurso||!caja.isConnected)return
  enCurso=true
  const botones=[...contenido.querySelectorAll('button')];botones.forEach(x=>x.disabled=true)
  try{
   const r=await client.rpc('vv_granola_02200',{op,reunion:actividad.id,apunte:datos?.apunte||null,confirma_liberacion:op==='liberar'})
   if(r.error)throw r.error
   if(!caja.isConnected)return
   datos=r.data;pintar()
   if(datos?.mensaje&&!datos.bloqueado)mensaje(datos.mensaje,true)
   else if(op==='apuntarse'&&datos?.mio&&datos.estado==='apuntado'){
    mensaje('Se guardó el apunte. Si Granola no abre, usa el enlace manual.')
    // Solo se intenta abrir tras la confirmación del servidor; la salida manual queda visible.
    window.location.assign(vvAbrirGranola02200)
   }else mensaje({cancelar:'Apunte cancelado.',terminar:'Confirmación terminada.',liberar:'Apunte liberado y registrado.'}[op]||'')
  }catch(err){
   mensaje(['PGRST202','42883'].includes(err?.code)?'El apunte de Granola requiere la actualización pendiente 02200.':err?.message||'No se pudo consultar o guardar el apunte.',true)
   if(op==='leer'&&!contenido.querySelector('button'))b(contenido,'Actualizar apunte',()=>operar('leer'))
  }finally{enCurso=false;botones.forEach(x=>x.disabled=false)}
 }
 await operar('leer')
}
// Logo de proyecto: se procesa en el navegador antes de guardarlo.
// Acepta PNG, JPG, WebP y SVG de hasta 1 MB. El SVG se dibuja como imagen (sin scripts) y se
// convierte a mapa de bits. Recorte cuadrado centrado sin deformar, máximo 256 px, transparencia conservada.
const vvLogoTipos017=['image/png','image/jpeg','image/webp','image/svg+xml']
const vvLogoMax017=1024*1024
const vvLogoVolcan017='<svg class="vv-volcancito017" viewBox="0 0 64 56" aria-hidden="true" focusable="false"><circle cx="50" cy="12" r="6" fill="#B45309"/><path d="M4 50l18-26q3-4 6 0l2 3 3-4q3-3 6 0l20 27z" fill="#6A4C93"/><path d="M27 24q3-2 6 0l-3 3z" fill="#8C72B8"/><path d="M10 50q6-8 12-6t10 6z" fill="#386641"/><path d="M14 44l3-6 3 6zM20 46l3-7 3 7zM40 46l3-6 3 6zM46 48l3-6 3 6z" fill="#386641"/><path d="M24 54q8-6 16-3t20-1v3H24z" fill="#819ED9"/><circle cx="24" cy="38" r="1.4" fill="#FFF7E8"/><circle cx="36" cy="38" r="1.4" fill="#FFF7E8"/><path d="M27.5 41q2.5 2 5 0" stroke="#FFF7E8" stroke-width="1.3" fill="none" stroke-linecap="round"/><circle cx="21.5" cy="41" r="1.6" fill="#CE7581"/><circle cx="38.5" cy="41" r="1.6" fill="#CE7581"/></svg>'
function vvLogoError017(texto){const e=new Error(texto);e.logo017=true;return e}
async function vvLogoProcesar017(archivo){
 if(!archivo)throw vvLogoError017('Elige un archivo de imagen.')
 const tipo=archivo.type||(/\.svg$/i.test(archivo.name)?'image/svg+xml':'')
 if(!vvLogoTipos017.includes(tipo))throw vvLogoError017('Este archivo no sirve. Usa PNG, JPG, WebP o SVG.')
 if(archivo.size>vvLogoMax017)throw vvLogoError017('El archivo pesa más de 1 MB. Reduce su tamaño e inténtalo de nuevo.')
 let fuente=archivo
 if(tipo==='image/svg+xml'){
  const texto=await archivo.text()
  // Un SVG con scripts, eventos o recursos externos se rechaza aunque se dibuje como imagen.
  if(/<script|\son[a-z]+\s*=|javascript:|<foreignObject|(?:href|src)\s*=\s*["']\s*(?:https?:|\/\/)/i.test(texto))throw vvLogoError017('Este SVG trae código o enlaces externos. Expórtalo como SVG simple o como PNG.')
  fuente=new Blob([texto],{type:'image/svg+xml'})
 }
 const url=URL.createObjectURL(fuente)
 try{
  const img=await new Promise((ok,mal)=>{const i=new Image();i.decoding='async';i.onload=()=>ok(i);i.onerror=()=>mal(vvLogoError017('No se pudo leer la imagen. Revisa que el archivo no esté dañado.'));i.src=url})
  const w=img.naturalWidth||256,h=img.naturalHeight||256
  if(w<32||h<32)throw vvLogoError017('La imagen es muy pequeña. Usa una de al menos 64 px por lado.')
  const lado=Math.min(w,h),sx=(w-lado)/2,sy=(h-lado)/2,destino=Math.min(256,Math.max(64,lado))
  const c=document.createElement('canvas');c.width=c.height=destino
  const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(img,sx,sy,lado,lado,0,0,destino,destino)
  // WebP conserva la transparencia y pesa menos; si el navegador no lo genera, queda PNG.
  let dato=c.toDataURL('image/webp',.9)
  if(!dato.startsWith('data:image/webp'))dato=c.toDataURL('image/png')
  if(dato.length>360000)throw vvLogoError017('El logo optimizado sigue siendo muy pesado. Prueba con una imagen más simple.')
  return {dato,lado:destino}
 }finally{URL.revokeObjectURL(url)}
}
// Lectura y guardado. Requiere la migración pendiente 02600, que registra cada cambio; si no está aplicada, se informa sin romper nada.
async function vvLogoLeer017(client,ids){
 const r=await client.rpc('vv_logos_proyecto_02600',{p_proyectos:ids})
 if(r?.error)throw r.error
 return new Map((Array.isArray(r?.data)?r.data:[]).filter(x=>x&&x.id).map(x=>[x.id,{imagen:x.imagen||'',ultimo:x.ultimo||null}]))
}
async function vvLogoGuardar017(client,proyecto,dato){
 const r=await client.rpc('vv_guardar_logo_proyecto_02600',{p_proyecto:proyecto,p_imagen:dato||null})
 if(r?.error){
  if(/02600|does not exist|Could not find|PGRST202/i.test(r.error.message||r.error.code||''))throw vvLogoError017('Guardar el logo necesita la migración 02600, que todavía no está aplicada.')
  throw vvLogoError017(r.error.message||'No se pudo guardar el logo.')
 }
 return true
}
function vvLogoUltimo017(u){
 if(!u||!u.persona)return ''
 const accion={subir:'subió',cambiar:'cambió',quitar:'quitó'}[u.accion]||'cambió'
 let fecha='';try{fecha=new Date(u.fecha).toLocaleString('es-MX',{timeZone:'America/Mexico_City',day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'})}catch{}
 return 'Último cambio: '+u.persona+' '+accion+(fecha?' · '+fecha:'')
}
// Calendario interno: una actividad con rango marca solo inicio y fin aquí; la duración completa va en Gantt.
const vvCal50Vistas=['semana','mes','dia'];
const vvCal50DiaValido=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&vvTabIso(vvTabFecha(s))===s?vvTabFecha(s):null;
function vvCal50Rango(x){
 const ini=vvCal50DiaValido(x.fecha_inicio);
 if(!ini)return null;
 const fin=vvCal50DiaValido(x.fecha_fin);
 return [ini,fin&&fin>=ini?fin:ini];
}
function vvCal50Colores(hex){
 const c=/^#[\da-f]{6}$/i.test(hex||'')?hex:'#6A4C93';
 const oscuro='#2a2034', crema='#fff6e6', blanco='#ffffff', rgb=x=>x.slice(1).match(/../g).map(z=>parseInt(z,16));
 const lum=rgb=>rgb.reduce((a,v,i)=>{const n=v/255;return a+[.2126,.7152,.0722][i]*(n<=.04045?n/12.92:((n+.055)/1.055)**2.4)},0);
 const con=(x,y)=>{const a=lum(x),b=lum(y);return (Math.max(a,b)+.05)/(Math.min(a,b)+.05)};
 const base=rgb(c),lino=rgb(crema),negro=rgb(oscuro),white=rgb(blanco);
 const fg=con(lino,base)>=4.5?crema:con(white,base)>=4.5?blanco:con(negro,base)>=4.5?oscuro:'#000000';
 // En oscuro se oscurece solo lo mínimo necesario para mantener el texto crema sin cambiar el tono del proyecto.
 let fondo=base;
 for(let n=1;con(lino,fondo)<4.5&&n<=100;n++)fondo=base.map(v=>Math.round(v*(1-n/100)));
 return {'--vv-cal-bg-claro':c,'--vv-cal-ink-claro':fg,'--vv-cal-bg-oscuro':'#'+fondo.map(v=>v.toString(16).padStart(2,'0')).join(''),'--vv-cal-ink-oscuro':crema};
}
function vvCal50Agenda(client){
 const cache=new Map(),cola=[];let activas=0,cerrado=false;
 const bombear=()=>{
  while(!cerrado&&activas<3&&cola.length){
   const {id,resolver}=cola.shift();activas++;
   Promise.resolve().then(()=>client.rpc('vv_reunion_02200',{op:'leer',d:{actividad:id}})).then(r=>{
    if(r.error){cache.delete(id);return resolver({error:r.error})}
    const raw=r.data;
    if(!raw||typeof raw!=='object'||Array.isArray(raw))return resolver({});
    const hora=/^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/.test(raw.hora||'')?raw.hora.slice(0,5):'';
    const ids=new Set(Array.isArray(raw.invitados)?raw.invitados:[]);
    return resolver({
     hora:raw.horario_desactualizado||raw.cancelada?'':hora,
     nombres:(Array.isArray(raw.opciones)?raw.opciones:[]).filter(p=>ids.has(p.id)&&typeof p.nombre==='string').map(p=>p.nombre),
     enlace:raw.cancelada||raw.horario_desactualizado?'':raw.enlace,
     minuta:[['Orden del día',raw.agenda],['Acuerdos',raw.acuerdos],['Tareas acordadas',raw.tareas]].filter(([,t])=>typeof t==='string'&&t.trim()),
     nota:raw.nota_granola,gestiona:raw.gestiona===true
    });
   }).catch(error=>{cache.delete(id);resolver({error})}).finally(()=>{activas--;bombear()});
  }
 };
 const leer=id=>{
  if(cerrado||!id)return Promise.resolve({});
  if(cache.has(id))return cache.get(id);
  const p=new Promise(resolver=>cola.push({id,resolver}));cache.set(id,p);bombear();return p;
 };
 return {leer,reiniciar:()=>cache.clear(),detener:()=>{cerrado=true;cache.clear();for(const x of cola.splice(0))x.resolver({})}};
}
const vvCal50Formato=(d,opc)=>new Intl.DateTimeFormat('es-MX',opc).format(d);
function vvCal50Desplazar(grid,desplazar){
 let tacto=null,bloqueado=0;
 grid.addEventListener('touchstart',ev=>{
  if(ev.touches.length!==1){tacto=null;return}
  tacto=[ev.touches[0].clientX,ev.touches[0].clientY];
 },{passive:true});
 grid.addEventListener('touchcancel',()=>tacto=null,{passive:true});
 grid.addEventListener('touchend',ev=>{
  if(!tacto||!ev.changedTouches.length)return;
  const [x,y]=tacto;tacto=null;
  const h=ev.changedTouches[0].clientX-x,v=ev.changedTouches[0].clientY-y;
  if(Math.abs(h)<43||Math.abs(h)<Math.abs(v)*1.3)return;
  ev.preventDefault();bloqueado=performance.now()+300;desplazar(h<0?1:-1);
 },{passive:false});
 grid.addEventListener('click',e=>{if(e.detail&&performance.now()<bloqueado){e.preventDefault();e.stopPropagation()}},true);
}
function vvCal50Vista(host,{nodo,estado,actividades,nombreProyecto,colorDe,tituloInterno,abrir,cambiar,agenda,respetaAlianza,responsable}){
 const vista=estado.vista,ancla=estado.ancla,lunes=vvTabLunes(ancla),mes=new Date(ancla.getFullYear(),ancla.getMonth(),1);
 const hoy=vvHoyPanel(),seleccion=vvTabIso(ancla),movil=matchMedia('(max-width:640px)');
 const inicio=vista==='semana'?lunes:vista==='mes'?vvTabLunes(mes):ancla;
 const total=vista==='semana'?7:vista==='mes'?42:1,dias=Array.from({length:total},(_,i)=>vvTabSumar(inicio,i));
 const cal=nodo('section','','vv-cal50',host);cal.setAttribute('aria-label','Calendario de actividades');
 const formato=opts=>new Intl.DateTimeFormat('es-MX',opts);
 let rango='';
 if(vista==='semana'){
  const f=formato({day:'numeric',month:'short',year:'numeric'});
  const semanaFin=vvTabSumar(lunes,6);rango=(f.formatRange?f.formatRange(lunes,semanaFin):f.format(lunes)+' a '+f.format(semanaFin));
 }else rango=vvCal50Formato(vista==='mes'?mes:ancla,vista==='mes'?{month:'long',year:'numeric'}:{weekday:'long',day:'numeric',month:'long',year:'numeric'});
 const cabRango=nodo('div','','vv-cal50-rotulo',cal);nodo('p',rango,'vv-cal50-rango',cabRango);
 const recorte=document.createElementNS('http://www.w3.org/2000/svg','svg');recorte.setAttribute('viewBox','0 0 62 16');recorte.setAttribute('aria-hidden','true');recorte.setAttribute('class','vv-cal50-recorte');
 for(const d of ['M1 11l10-6 11 2 6-3 13 3-4 5-14-1-3 4-12-1Z','M40 11l6-5 7 2 3-4 5 3-4 7-9-1Z']){
  const pieza=document.createElementNS(recorte.namespaceURI,'path');pieza.setAttribute('d',d);recorte.append(pieza);
 }
 // Sin decoración recortada junto al rango.
 const unaSemana=actividades.map(a=>[a,vvCal50Rango(a)]).filter(([,r])=>r&&((r[0]>=inicio&&r[0]<=dias.at(-1))||(r[1]>=inicio&&r[1]<=dias.at(-1))))
  .sort(([a,ra],[b,rb])=>ra[0]-rb[0]||a.titulo.localeCompare(b.titulo,'es-MX'));
 const data=d=>unaSemana.filter(([,r])=>vvTabIso(r[0])===vvTabIso(d)||vvTabIso(r[1])===vvTabIso(d));
 const hidratar=(a,p)=>{
  if(!p.isConnected||!respetaAlianza(a))return;
  agenda.leer(a.id).then(m=>{
   if(!p.isConnected||m.error)return;
   const datos=[];
   if(m.hora){datos.push(m.hora+' h');p.title='Hora del centro de México'}
   if(m.nombres?.length)datos.push('Personas invitadas: '+m.nombres.join(', '));
   if(datos.length){p.textContent=datos.join(' · ');p.hidden=false}
  });
 };
 const fichas=[];
 const ficha=(padre,a,r,d)=>{
  const b=nodo('button','','vv-cal50-ficha',padre);b.type='button';b.dataset.calId=a.id;
  for(const [k,v] of Object.entries(vvCal50Colores(colorDe(a.proyecto_id))))b.style.setProperty(k,v);
  const encuentro=!a.__tarea50&&vvEsReunion02200(a), inicio=vvTabIso(r[0]),fin=vvTabIso(r[1]),fecha=vvTabIso(d);
  const tipo=a.__tarea50?'Tarea':encuentro?'Reunión':(vvTabTipos[a.tipo]?.[1]||'Actividad');
  const fase=inicio===fin?'':fecha===inicio?' · Inicio':' · Fin';
  nodo('span',tipo+fase,'vv-cal50-tipo',b);
  nodo('strong',tituloInterno(a),'vv-cal50-titulo',b);
  if(a.responsable_id){const n=responsable(a.responsable_id,a);if(n)nodo('span',n,'vv-cal50-meta vv-cal50-quien',b)}
  nodo('span',nombreProyecto(a.proyecto_id),'vv-cal50-proyecto',b);
  if(inicio!==fin)nodo('span',formato({day:'numeric',month:'short'}).formatRange(r[0],r[1]),'vv-cal50-meta',b);
  if(a.ubicacion)nodo('span',a.ubicacion,'vv-cal50-meta',b);
  if(encuentro&&respetaAlianza(a)){const p=nodo('span','','vv-cal50-meta',b);p.hidden=true;fichas.push({b,a,p})}
  b.title=tituloInterno(a)+' · '+nombreProyecto(a.proyecto_id);b.onclick=()=>abrir(a);return b;
 };
 if(vista==='mes'){
  const mini=nodo('div','','vv-cal50-mes-movil',cal);
  for(const nombre of ['Lu','Ma','Mi','Ju','Vi','Sá','Do'])nodo('span',nombre,'vv-cal50-nombre-mini',mini).setAttribute('aria-hidden','true');
  for(const dia of dias){
   const key=vvTabIso(dia),cantidad=data(dia).length;
   const b=nodo('button',String(dia.getDate()),'vv-cal50-mini-dia',mini);b.type='button';b.dataset.fecha=key;
   b.setAttribute('aria-label',vvCal50Formato(dia,{dateStyle:'full'})+(cantidad?' · '+cantidad+(cantidad===1?' actividad':' actividades'):''));
   b.setAttribute('aria-pressed',String(key===seleccion));if(key===hoy)b.setAttribute('aria-current','date');
   b.dataset.fuera=String(dia.getMonth()!==mes.getMonth());b.dataset.tiene=String(!!cantidad);
   b.onclick=()=>cambiar(dia,'mes',()=>host.querySelector('.vv-cal50-mini-dia[data-fecha="'+key+'"]'));
  }
 }
 if(vista==='mes'){const t=nodo('div','','vv-cal50-semana-cab',cal);t.setAttribute('aria-hidden','true');for(const n of ['lun','mar','mié','jue','vie','sáb','dom'])nodo('span',n,null,t)}
 const grid=nodo('div','','vv-cal50-grid',cal);grid.dataset.vista=vista;
 for(const dia of dias){
  const fecha=vvTabIso(dia),actual=fecha===hoy,fin=dia.getDay()===6||dia.getDay()===0;
  const celda=nodo('section','','vv-cal50-dia',grid);Object.assign(celda.dataset,{fecha,hoy:String(actual),selected:String(fecha===seleccion),fin:String(fin)});
  if(vista==='mes'&&dia.getMonth()!==mes.getMonth())celda.dataset.fuera='true';
  const nombreLargo=vvCal50Formato(dia,{dateStyle:'full'});celda.setAttribute('aria-label',nombreLargo);if(actual)celda.setAttribute('aria-current','date');
  const cab=nodo('div','','vv-cal50-cab',celda);
  const fechaCorta=vvCal50Formato(dia,{weekday:vista==='dia'?'long':'short',day:'numeric',month:'short'});
  const fechaEl=nodo(vista==='dia'?'strong':'button',fechaCorta,'vv-cal50-fecha',cab);
  // Diseño aprobado: número grande protagonista y nombre del día debajo.
  fechaEl.textContent='';nodo('span',String(dia.getDate()),'vv-cal50-num',fechaEl);nodo('span',vvCal50Formato(dia,{weekday:vista==='dia'?'long':'short'})+(vista==='dia'?' '+vvCal50Formato(dia,{day:'numeric',month:'long'}):''),'vv-cal50-nombre',fechaEl);
  if(vista!=='dia'){fechaEl.type='button';fechaEl.setAttribute('aria-label','Abrir '+nombreLargo);fechaEl.onclick=()=>cambiar(dia,'dia')}
  if(actual){const h=nodo('span','Hoy','vv-cal50-hoy',cab);vvGloboSiempre017(h,'Fecha de hoy en el centro de México')}
  const items=nodo('div','','vv-cal50-items',celda);const todo=data(dia),lim=vista==='mes'?2:todo.length;
  for(const [a,r] of todo.slice(0,lim))ficha(items,a,r,dia);
  if(!todo.length&&vista==='dia')nodo('p',estado.buscar?'Sin coincidencias.':'Sin actividades ni tareas este día.','vv-cal50-vacio',items);
  if(todo.length>lim){const m=nodo('button','+'+(todo.length-lim)+' más','vv-cal50-mas',items);m.type='button';m.onclick=()=>cambiar(dia,'dia')}
 }
 if(vista==='semana'){
  vvCal50Desplazar(grid,n=>{if(movil.matches)cambiar(vvTabSumar(ancla,n),'semana')});
  nodo('p','Desliza para cambiar de día o usa las flechas.','vv-cal50-vacio vv-cal50-gesto',cal);
 }
 if(estado.buscar)cal.setAttribute('aria-description','Búsqueda aplicada al periodo visible');
 nodo('p','Las actividades con rango marcan inicio y fin; la duración completa está en Gantt. Cada tarea aparece el día que vence.','vv-cal50-vacio vv-cal50-aclaracion',cal);
 // Consultar solo reuniones que aparecen en pantalla. La caché dura esta sesión del tablero,
 // consolida rangos repetidos y nunca monta Granola o abre enlaces.
 if(typeof IntersectionObserver==='function'&&fichas.length){
  const porBoton=new Map(fichas.map(x=>[x.b,x]));
  const o=new IntersectionObserver(entradas=>{
   for(const e of entradas){
    if(!e.target.isConnected){o.unobserve(e.target);continue}
    if(!e.isIntersecting)continue;
    o.unobserve(e.target);const {a,p}=porBoton.get(e.target);hidratar(a,p);
   }
  });
  fichas.forEach(({b})=>o.observe(b));
  return ()=>o.disconnect();
 }
 return ()=>{};
}
// Tablero de actividades y tareas del colectivo, a pantalla completa.
// Vistas: Resumen, Semana, Mes, Tablero (por estado), Lista y Gantt. Usa vv_actividades_proyecto, vv_tareas_proyecto
// y vv_avances_tarea con los permisos de Supabase: cada persona ve los proyectos y tareas que le corresponden.
// Coordinación y edición de un proyecto crean y cambian; quien tiene una tarea asignada reporta su avance.
const vvTabColores=Object.freeze(['#096078','#566680','#2F6F9F','#497C19','#7359C7','#00715C','#B75600','#887100','#3F7A3A','#943493','#C42469','#85563A','#CC391F','#443078','#703044','#4E6FA5','#16283A','#5A3A36','#007CA3','#A63D2F','#2C343C','#7A3B69','#8A5A00','#33691E'])
const vvNombresColor=['Petróleo','Pizarra','Azul cumbre','Oliva verde','Violeta','Esmeralda','Cobre','Mostaza oscura','Bosque','Orquídea','Frambuesa','Café','Bermellón','Índigo','Vino','Azul bruma','Azul marino','Tierra','Azul lago','Terracota','Carbón','Ciruela','Ocre','Pino']
const vvColoresAsignados=new Map(['agua','cumbre-climatica-juvenil','cumbre-climatica-infantil','ecourbanidad','transicion-energetica-justa','parques-vivos','lcoy-2027-postulacion-colima','representacion-de-sociedad-civil-en-el-consejo-estatal-de-cambio-clima','residuos','transicion-energetica-justa-y-sentipensar','volcanikas'].map((slug,i)=>[slug,vvTabColores[i]]))
function vvFondoColor(el,color){
 el.style.background=color
 const [r,g,b]=color.slice(1).match(/../g).map(par=>{
  const x=parseInt(par,16)/255
  return x<=.04045?x/12.92:((x+.055)/1.055)**2.4
 })
 el.style.color=.2126*r+.7152*g+.0722*b>.179?'#000':'#fff'
}
function vvInicialProyecto(padre,nombre,color){
 const marca=document.createElement('i')
 marca.className='vv-inicial'
 marca.textContent=(nombre.match(/[\p{L}\p{N}]/u)?.[0]||'•').toLocaleUpperCase('es-MX')
 marca.setAttribute('aria-hidden','true')
 marca.title=nombre
 marca.style.background=color;marca.style.color='#fff'
 padre.prepend(marca)
 return marca
}
async function vvLeerColores(client,ids){
 try{
  const r=await client.rpc('vv_colores_proyectos',{p_ids:ids})
  if(r.error)throw r.error
  return r.data||{}
 }catch(e){
  throw Error('No se pudieron consultar los colores. Se muestran tonos provisionales. '+(e.message||'Revisa tu conexión.'))
 }
}
const vvZonaPanel=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Mexico_City',year:'numeric',month:'2-digit',day:'2-digit'})
const vvHoyPanel=()=>vvZonaPanel.format(new Date())
const vvDiaPanel=()=>vvTabFecha(vvHoyPanel())
const vvProximas=(lista,hoy=vvHoyPanel())=>lista.filter(a=>a.fecha_inicio&&a.fecha_inicio>=hoy&&!['cancelada','completada'].includes(a.estado)).sort((a,b)=>a.fecha_inicio.localeCompare(b.fecha_inicio))
// Tonos de la franja del proyecto según el color que elige la coordinación. Se busca el tono con más color
// que deje el título a 7:1 o más (holgura sobre el mínimo 4.5:1); el texto pasa a oscuro o claro según el tono.
function vvTonosBarra017(hex){
 const rgb=h=>/^#?[0-9a-f]{6}$/i.test(h||'')?[0,2,4].map(i=>parseInt(h.replace('#','').slice(i,i+2),16)):null
 const lum=c=>c.map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4}).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0)
 const con=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
 const mezcla=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t)),css=c=>'rgb('+c.join(',')+')'
 const OSC=[42,34,56],CLA=[255,255,255],LILA=[243,237,255],META=7
 const out={'--barra-claro017':'#CDBFF5','--texto-claro017':'#2A2238','--barra-oscuro017':'#3E3563','--texto-oscuro017':'#F3EDFF','--linea-claro017':'#6A4C93','--linea-oscuro017':'#CDBFF5'}
 const c=rgb(hex);if(!c)return out
 let listo=false
 for(const t of [.2,.28,.36,.44,.52,.6]){const x=mezcla(c,[255,255,255],t);if(con(x,OSC)>=META){out['--barra-claro017']=css(x);listo=true;break}}
 if(!listo)for(const t of [0,.12,.24,.36,.48]){const x=mezcla(c,[30,24,48],t);if(con(x,CLA)>=META){out['--barra-claro017']=css(x);out['--texto-claro017']='#FFFFFF';break}}
 for(const t of [.3,.4,.5,.6,.7,.8]){const x=mezcla(c,[30,24,48],t);if(con(x,LILA)>=META){out['--barra-oscuro017']=css(x);break}}
 if(con(c,[255,247,232])>=3)out['--linea-claro017']=css(c)
 const vivo=mezcla(c,[255,255,255],.35);if(con(vivo,[46,39,71])>=3)out['--linea-oscuro017']=css(vivo)
 return out
}
const vvColorProyecto=p=>{
 const guardado=p.color?.toUpperCase()
 if(vvTabColores.includes(guardado))return guardado
 const asignado=vvColoresAsignados.get(p.slug)
 if(asignado)return asignado
 // La posición solo depende del identificador, nunca del conjunto visible.
 let h=1
 for(const letra of String(p.id||p.slug))h=Math.imul(h^letra.charCodeAt(0),16777619)
 return vvTabColores[((h^(h>>>16))>>>0)%vvTabColores.length]
}
const vvCalculoAvance='Porcentaje de tareas completadas, sin contar las canceladas. Se redondea al entero más cercano.'
const vvPorcentaje=(n,total)=>total?Math.round(100*n/total):0
function vvAvancePanel(ts){
 const validas=ts.filter(t=>t.estado!=='cancelada')
 return vvPorcentaje(validas.filter(t=>t.estado==='completada').length,validas.length)+'%'
}
const vvTabEstadosTarea={pendiente:'Pendiente',aceptada:'Aceptada',en_curso:'En curso',bloqueada:'Bloqueada',completada:'Completada',cancelada:'Cancelada'};
const vvTabEstadosActividad={borrador:'Borrador',planeada:'Planeada',en_curso:'En curso',pausada:'Pausada',completada:'Completada',cancelada:'Cancelada'};
const vvTabPrioridad={baja:'Baja',media:'Media',alta:'Alta',urgente:'Urgente'};
const vvTabColumnas=[['hacer','Por hacer',['pendiente','aceptada']],['curso','En curso',['en_curso']],['bloqueada','Bloqueada',['bloqueada']],['hecha','Completada',['completada']]];
const vvTabDia=d=>{const x=new Date(d);x.setHours(0,0,0,0);return x};
const vvTabIso=d=>{const x=vvTabDia(d);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};
const vvTabFecha=s=>{if(!s)return null;const [y,m,d]=String(s).slice(0,10).split('-').map(Number);return new Date(y,m-1,d)};
const vvTabSumar=(d,n)=>{const x=vvTabDia(d);x.setDate(x.getDate()+n);return x};
const vvTabLunes=d=>{const x=vvTabDia(d),w=(x.getDay()+6)%7;return vvTabSumar(x,-w)};
const vvTabCorta=d=>d.toLocaleDateString('es-MX',{day:'2-digit',month:'2-digit',year:'numeric'});
const vvTabVistas=[['mio',vvIconosRuta.mio,'Mis tareas'],['colectivo',vvIconosRuta.colectivo,'Co-coordinación'],['resumen',vvIconosRuta.resumen,'Resumen'],['semana',vvIconosRuta.semana,'Semana'],['mes',vvIconosRuta.mes,'Mes'],['dia','calendar-days','Día'],['tablero',vvIconosRuta.tablero,'Tablero'],['porAsignar',vvIconosRuta.porAsignar,'Tareas por asignar'],['lista',vvIconosRuta.lista,'Lista'],['gantt',vvIconosRuta.gantt,'Gantt'],['disponibilidad',vvIconosRuta.disponibilidad,'Disponibilidad'],['misproyectos',vvIconosRuta.misproyectos,'Mis proyectos'],['documentacion',vvIconosRuta.documentacion,'Documentos'],['controles',vvIconosRuta.controles,'Controles'],['inventario',vvIconosRuta.inventario,'Inventario'],['mapa',vvIconosRuta.mapa,'Cartografía'],['equipo',vvIconosRuta.equipo,'Equipo y cuidados'],['ayuda',vvIconosRuta.ayuda,'Ayuda']];
// Grupos de la barra: las vistas parecidas van juntas y se eligen con pestañas arriba del contenido.
const vvTabGrupos=[['mio'],['resumen'],['colectivo'],['g-cal','calendar-days','Calendario',['semana','mes','dia']],['g-tareas','columns-3','Tareas',['tablero','porAsignar','lista','gantt']],['g-equipo','users-round','Equipo y cuidados',['disponibilidad','equipo']],['misproyectos'],['documentacion'],['controles'],['inventario'],['mapa'],['ayuda']];
const vvTabSubNombre={equipo:'Equipo',proyectos:'Proyectos nuevos',enlaces:'Carpetas y calendario',documentos:'Documentos'};
// Energía que pide una actividad o tarea, y su tipo: ayudan a repartir la carga y a cuidarnos en colectivo.
// Colores de la barra izquierda: [nombre, fondo, ¿es claro?]. Todos con contraste alto con su texto y su logo.
const vvTabEnergia={baja:['●○○','Poca energía',1],media:['●●○','Energía media',2],alta:['●●●','Mucha energía',3]};
const vvTabTipos={territorio:['tree-deciduous','En territorio'],escritorio:['laptop','Escritorio'],comunicacion:['megaphone','Comunicación'],cuidados:['heart','Cuidados'],logistica:['package','Logística y materiales'],creativa:['palette','Creativa'],reunion:['users-round','Reunión']};
const vvTabPuntos=t=>vvTabEnergia[t.energia]?.[2]||2;
// Enlaces para agregar a Google Calendar o a cualquier calendario (archivo .ics).
const vvTabCalFecha=d=>vvTabIso(d).replaceAll('-','');
function vvTabGoogle(x,tipo){
 const i=vvTabFecha(tipo==='actividad'?x.fecha_inicio:x.fecha_limite);if(!i)return null;
 const f=vvTabSumar(tipo==='actividad'?(vvTabFecha(x.fecha_fin)||i):i,1);
 const q=new URLSearchParams({action:'TEMPLATE',text:(tipo==='tarea'?'Tarea: ':'')+x.titulo,dates:vvTabCalFecha(i)+'/'+vvTabCalFecha(f),details:(x.descripcion||'')+'\nVolcán Vivo',location:x.ubicacion||''});
 return 'https://calendar.google.com/calendar/render?'+q;
}
// Lee un archivo .ics y devuelve solo inicio y fin de cada evento (sin títulos ni detalles),
// incluyendo repeticiones diarias y semanales sencillas, entre «desde» y «hasta».
function vvTabLeerIcs(texto,desde,hasta){
 const lineas=String(texto).replace(/\r?\n[ \t]/g,'').split(/\r?\n/),eventos=[];let ev=null;
 const fecha=v=>{const m=String(v).match(/(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})?(Z)?)?/);if(!m)return null;const [_,y,mo,d,h,mi,se,z]=m;
  if(h===undefined)return {f:new Date(+y,mo-1,+d),dia:true};return {f:z?new Date(Date.UTC(+y,mo-1,+d,+h,+mi,+(se||0))):new Date(+y,mo-1,+d,+h,+mi,+(se||0)),dia:false}};
 for(const l of lineas){
  if(l==='BEGIN:VEVENT'){ev={};continue}
  if(l==='END:VEVENT'){if(ev?.ini)eventos.push(ev);ev=null;continue}
  if(!ev)continue;const i=l.indexOf(':');if(i<0)continue;const clave=l.slice(0,i).split(';')[0].toUpperCase(),valor=l.slice(i+1);
  if(clave==='DTSTART')ev.ini=fecha(valor);else if(clave==='DTEND')ev.fin=fecha(valor);else if(clave==='RRULE')ev.regla=valor;else if(clave==='TRANSP')ev.libre=valor.trim()==='TRANSPARENT';else if(clave==='STATUS')ev.cancelado=valor.trim()==='CANCELLED';else if(clave==='EXDATE')(ev.excluir??=[]).push(...valor.split(',').map(x=>fecha(x)?.f?.getTime()));
 }
 const salida=[];
 for(const e of eventos){
  if(e.libre||e.cancelado||!e.ini)continue;
  const ini=e.ini.f,fin=e.fin?.f||new Date(ini.getTime()+(e.ini.dia?86400000:3600000)),dur=Math.max(60000,fin-ini);
  const poner=s=>{if(e.excluir?.includes(s.getTime()))return;const f=new Date(s.getTime()+dur);if(f>desde&&s<hasta)salida.push({inicio:s,fin:f})};
  if(!e.regla){poner(ini);continue}
  const r=Object.fromEntries(e.regla.split(';').map(x=>x.split('=')));const paso=Math.max(1,+(r.INTERVAL||1));
  const hastaR=r.UNTIL?fecha(r.UNTIL).f:null,cuantos=r.COUNT?+r.COUNT:Infinity;let n=0;
  const dias=r.BYDAY?r.BYDAY.split(',').map(x=>['SU','MO','TU','WE','TH','FR','SA'].indexOf(x.slice(-2))):null;
  for(let k=0;k<800&&n<cuantos;k++){
   const base=new Date(ini);
   if(r.FREQ==='DAILY')base.setDate(base.getDate()+k*paso);
   else if(r.FREQ==='WEEKLY')base.setDate(base.getDate()+k*7*paso);
   else{poner(ini);break}
   if(base>hasta||(hastaR&&base>hastaR))break;
   const candidatos=r.FREQ==='WEEKLY'&&dias?dias.map(d=>{const x=new Date(base);x.setDate(x.getDate()-x.getDay()+d);return x}).filter(x=>x>=ini).sort((a,b)=>a-b):[base];
   for(const c of candidatos){if(n>=cuantos||(hastaR&&c>hastaR))break;n++;poner(c)}
  }
 }
 return salida.sort((a,b)=>a.inicio-b.inicio);
}
function vvTabIcs(items){
 const esc=t=>String(t||'').replace(/[\;,]/g,m=>'\\'+m).replace(/\n/g,'\\n');
 const lineas=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Volcan Vivo//Tablero//ES'];
 for(const [x,tipo] of items){
  const i=vvTabFecha(tipo==='actividad'?x.fecha_inicio:x.fecha_limite);if(!i)continue;
  const f=vvTabSumar(tipo==='actividad'?(vvTabFecha(x.fecha_fin)||i):i,1);
  lineas.push('BEGIN:VEVENT','UID:'+x.id+'@volcanvivo','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z','DTSTART;VALUE=DATE:'+vvTabCalFecha(i),'DTEND;VALUE=DATE:'+vvTabCalFecha(f),'SUMMARY:'+esc((tipo==='tarea'?'Tarea: ':'')+x.titulo),'DESCRIPTION:'+esc(x.descripcion),'LOCATION:'+esc(x.ubicacion),'END:VEVENT');
 }
 lineas.push('END:VCALENDAR');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([lineas.join('\r\n')],{type:'text/calendar'}));a.download='volcan-vivo.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
}

async function vvTablero(vistaInicial='resumen',opciones={}){
 const client=window.__vvEditorClient||(typeof vvAccesoCliente==='function'?vvAccesoCliente():null);
 const auth=window.__vvEditorAuthorized,real=window.__vvAccesoReal,institucional=vvEsCuentaAdministrativa(),persona=institucional?null:vvAccesoPersona;
 const extras=opciones.restaurar||{};
 const agenda50=vvCal50Agenda(client);let desconectar50=()=>{};
 vvNav30.cerrarTablero();document.getElementById('vv-tablero')?.remove();
 const app=document.createElement('div');app.id='vv-tablero';app.className='vv-tab';document.body.append(app);document.body.classList.add('vv-tab-abierto');
 const nodo=(tag,texto='',cls='',padre)=>{const n=document.createElement(tag);if(texto)n.textContent=texto;if(cls)n.className=cls;if(padre)padre.append(n);return n};
 const boton=(padre,texto,fn,cls='')=>{const b=nodo('button',texto,cls,padre);vvRotularIcono(b,texto);b.type='button';b.onclick=async e=>{e.stopPropagation();b.disabled=true;try{await fn()}catch(err){aviso('No se pudo completar: '+(err.message||'revisa tu conexión'))}finally{b.disabled=false}};return b};
 if(vistaInicial==='mio'&&!persona)vistaInicial='resumen';
 if(!client||!real?.permitido&&!persona){nodo('p','Entra con tu cuenta para ver el tablero.','vv-tab-vacio',app);return}

 // ── Estado ──
 const estado={soloSinEquipo:!!extras.soloSinEquipo,soloRevision:!!extras.soloRevision,inventarioVencidos:!!extras.inventarioVencidos,controlProyecto:extras.controlProyecto,controlTipo:extras.controlTipo,proyectoLibre:opciones.restaurar?.proyectoLibre||'',pestanaProyecto:opciones.pestana||'avance',proyectoAbierto:opciones.proyecto||null,vista:vistaInicial,ancla:vvCal50DiaValido(extras.calendarioFecha)||vvDiaPanel(),calendarioProyecto:opciones.calendarioProyecto||extras.calendarioProyecto||null,verCanceladas:!!opciones.restaurar?.verCanceladas,notaTipo:extras.notaTipo,foroTemaProyecto:extras.foroTemaProyecto,foroTemaId:extras.foroTemaId,soloMio:opciones.soloMio===true,proyectosOcultos:new Set(opciones.restaurar?.ocultos||[]),buscar:opciones.restaurar?.buscar||'',area31:opciones.restaurar?.area31,etapa32:opciones.restaurar?.etapa32,filtro31:opciones.restaurar?.filtro31};
 if(!persona){estado.soloMio=false}
 let proyectos=[],actividades=[],tareas=[],personas=new Map(),miembros=[];
 const ids33=t=>t.responsables?.length?t.responsables:t.asignado_a?[t.asignado_a]:[]
 const esDe33=(t,id)=>!!id&&ids33(t).includes(id)
 const nombres33=t=>ids33(t).map(id=>personas.get(id)||'Integrante').join(', ')
 const filtro33=()=>persona?.id
 function ir33(){if(persona){estado.vista='mio';pintar()}}
 function errorPanel(e){
  const causa=e?.code==='PGRST116'?'El registro cambió o tu cuenta no tiene acceso. Actualiza el tablero.':''
  return [causa,e?.message,e?.code].filter(Boolean).join(' · ')||'Sin respuesta de la base de datos.'
 }
 async function enviar33(q){
  const ctrl=new AbortController()
  let reloj
  try{return await Promise.race([q.abortSignal(ctrl.signal).single(),new Promise((_,fail)=>{reloj=setTimeout(()=>{ctrl.abort();fail(Error('Se agotó el tiempo de espera. Revisa el tablero antes de repetir.'))},14000)})])}
  finally{clearTimeout(reloj)}
 }
 function eliminar33(x,anterior){
  const d=ventana('¿Eliminar esta tarea?')
  nodo('p',(x.conjunta?'Todos los proyectos vinculados':nombreProyecto(x.proyecto_id))+' · '+x.titulo,null,d)
  nodo('p','Se eliminará para todo el equipo. Las tareas con avances se conservan.',null,d)
  if(x.actividad_id)nodo('p','Se quitará de la actividad vinculada. La actividad se conserva.',null,d)
  const msg=nodo('p','','',d);msg.role='status'
  boton(d,'Conservar',()=>d.close(),'vv-tab-subvista')
  boton(d,'Sí, eliminar tarea',async()=>{
   msg.textContent='Eliminando…'
   try{
    if(x.conjunta){
     const r=await client.rpc('vv_eliminar_tarea_conjunta_01100',{p_tarea:x.id,p_actualizado:x.actualizado})
     if(r.error||r.data!==x.id){msg.textContent='No se pudo eliminar. '+errorPanel(r.error);return}
     d.close();anterior.close();await cargar();aviso('Tarea conjunta eliminada de los proyectos vinculados.');return
    }
    let q=client.from('vv_tareas_proyecto').delete().eq('id',x.id).eq('proyecto_id',x.proyecto_id)
    if(x.actualizado)q=q.eq('actualizado',x.actualizado)
    const r=await enviar33(q.select('id'))
    if(r.error||!r.data){msg.textContent=r.error?.message?.includes('avance_protegido')?'Tiene avances registrados. Puedes cancelarla para conservarlos.':'No se pudo eliminar. '+(r.error?.message||'Actualiza el tablero y revisa tus permisos.');return}
    d.close();anterior.close();tareas=tareas.filter(t=>t.id!==x.id);pintar();aviso('Tarea eliminada. Si fue por accidente, vuelve a crearla desde ＋ Tarea.')
   }catch{msg.textContent='No se confirmó la eliminación. Actualiza el tablero.'}
  },'vv-tab-primario')
 }

 const general31=!!persona?.es_coordinacion_general||auth?.rol==='general'
 const areas31=['Convocatorias','Finanzas','Comunicación','Alianzas','Administración','Logística','Cuidados','General']
 const ver31='Solo Coordinación General y la persona asignada pueden ver esta tarea. No se publica.'
 const colectiva31=id=>typeof id==='string'&&id.startsWith('cg:')
 let cierres31=[],archivos31=new Set(),directorio31=[],errorCG31=false,errorMem31=false,cargandoCG31=false
 async function cargar31(ids){
  cargandoCG31=true
  try{
  const [cg,mem,eq,links]=await Promise.all([
   client.from('vv_tareas_colectivo').select('*').order('fecha_limite'),
   ids.length?client.from('vv_cierres_proyecto').select('*').in('proyecto_id',ids).order('cerrado',{ascending:false}):{data:[]},
   general31?client.from('vv_equipo').select('id,nombre').eq('estado','activo').order('nombre'):{data:[]},
   general31?client.from('vv_equipo').select('id').eq('estado','activo').not('auth_user_id','is',null):{data:[]}
  ])
  errorCG31=!!cg.error;errorMem31=!!mem.error
  cierres31=mem.data||[];archivos31=new Set(cierres31.filter(x=>!x.reabrir).map(x=>x.proyecto_id))
  const vinculos=new Set((links.data||[]).map(x=>x.id))
  directorio31=Array.isArray(eq.data)?eq.data.map(x=>({...x,sinCuenta:!links.error&&!vinculos.has(x.id)})):[]
  for(const e of directorio31)personas.set(e.id,e.nombre)
  if(!esAliada)for(const t of cg.data||[])tareas.push({...t,colectivo:true,proyecto_id:'cg:'+t.area})
  }finally{cargandoCG31=false}
 }
 function enlace31(d,url){
  if(!url||!/^https:\/\//i.test(url))return
  const a=nodo('a','Abrir enlace ↗','vv-tab-cal-link',d);a.href=url;a.target='_blank';a.rel='noopener noreferrer'
 }
 function campoEnlace31(f,url){
  const u=campo(f,'Enlace de referencia (opcional)','url',url);u.maxLength=1800;u.placeholder='https://…';u.pattern='https://.+';return u
 }
 const etapas32={preparacion:'Preparando la propuesta',enviada:'Ya aplicamos',espera:'Esperando resultados',aprobada:'Aprobada',no_seleccionada:'No seleccionada',convertida:'Convertida en proyecto'}
 const opciones32=Object.entries(etapas32).filter(([id])=>id!=='convertida')
 function fechas32(d,x){
  for(const [nombre,fecha] of [['Cierre para postular',x.plazo_postulacion],['Envío',x.fecha_envio],['Resultados',x.fecha_resultado]])if(fecha)nodo('p',nombre+' · '+vvDM28(fecha),null,d)
 }
 function ficha32(x,d){
  const caja=nodo('div','','panel32',d)
  nodo('strong',etapas32[x.etapa],null,caja)
  fechas32(caja,x)
  if(x.descripcion)nodo('p',x.descripcion,null,d)
  enlace31(d,x.enlace)
  nodo('p','Responsable de la propuesta · '+(x.asignado_a?personas.get(x.asignado_a)||'Integrante':'Sin asignar'),'vv-tab-gris',d)
  nodo('p',ver31,'vv-tab-gris',d)
  if(x.proyecto_destino){
   const p=proyectos.find(p=>p.id===x.proyecto_destino)
   if(p)boton(d,'Abrir proyecto · '+p.nombre,()=>{d.close();ir32(p.id)},'vv-tab-primario')
   else nodo('p','La propuesta ya es un proyecto. Para abrirlo necesitas acceso a su equipo.',null,d)
   return
  }
  calendarioDe(d,x,'tarea')
  if(!general31){nodo('p','Coordinación General actualiza la etapa de la propuesta.',null,d);return}
  const acciones=nodo('div','','vv-tab-acciones',d)
  if(x.etapa==='aprobada'&&x.estado!=='cancelada')boton(acciones,'Convertir en proyecto',()=>{d.close();convertir32(x)},'vv-tab-primario')
  boton(acciones,'Actualizar etapa y datos',()=>{d.close();formCG31(x)},'vv-tab-subvista')
 }
 function ir32(id){
  estado.vista='misproyectos';estado.proyectoAbierto=id;estado.pestanaProyecto='avance';pintar()
 }
 function convertir32(t){
  const d=ventana('Convertir en proyecto'),f=nodo('form','','vv-tab-form',d)
  nodo('p','Convocatoria aprobada · '+t.titulo,null,f)
  const nombre=campo(f,'Nombre del proyecto','text',t.titulo)
  nombre.minLength=3;nombre.maxLength=160;nombre.required=true
  nodo('p','Quedarás como coordinación y recibirás las plantillas del colectivo. La ficha original conservará las fechas, la descripción, el enlace y la persona responsable.','vv-tab-gris',f)
  nodo('p','Solo quienes ya pueden ver la postulación tendrán acceso a esa ficha. Puedes sumar personas después desde Administración. No se publicará nada.','vv-tab-gris',f)
  let enviar
  const selector=selectorColor(f,null,()=>nombre.value,color=>{if(enviar)enviar.disabled=!color})
  nombre.addEventListener('input',()=>selector.vista())
  const msg=nodo('p','','err28',f);msg.setAttribute('role','alert')
  const fila=nodo('div','','vv-tab-acciones pegado28',f)
  const cancel=boton(fila,'Cancelar',()=>d.close(),'vv-tab-subvista')
  enviar=nodo('button','Crear y abrir proyecto','vv-tab-primario',fila);enviar.type='submit';enviar.disabled=true
  selector.cargar()
  f.onsubmit=async e=>{
   e.preventDefault();if(enviar.disabled||!selector.color)return
   if(nombre.value.trim().length<3){msg.textContent='Escribe al menos tres caracteres.';return}
   enviar.disabled=cancel.disabled=true;nombre.readOnly=true;selector.bloquear(true);msg.textContent='Preparando el proyecto…'
   let nuevo
   try{
    const r=await client.rpc('vv_convertir_convocatoria_con_color',{p_id:t.id,p_version:t.actualizado,p_nombre:nombre.value.trim(),p_color:selector.color})
    if(r.error||!r.data)throw r.error||new Error()
    nuevo=r.data
   }catch(err){
    enviar.disabled=cancel.disabled=false;nombre.readOnly=false
    selector.bloquear(false)
    msg.textContent='No se pudo confirmar la conversión. '+errorPanel(err)
    if(colorOcupado(err))await selector.cargar()
    return
   }
   if(!app.isConnected||real!==window.__vvAccesoReal)return
   try{
    await vvAccesoEntrar(real.user)
    d.close();vvNav30.abrir('proyecto',()=>vvTablero('misproyectos',{proyecto:nuevo}))
   }catch{msg.textContent='Proyecto creado. Recarga el panel para verlo en Mis proyectos.';cancel.disabled=false;cancel.textContent='Cerrar'}
  }
 }
 function origen32(p){
  const t=tareas.find(t=>t.colectivo&&t.proyecto_destino===p.id)
  if(!t)return
  const box=nodo('details','','panel32',contenido)
  nodo('summary','Convocatoria de origen · '+t.titulo,null,box)
  nodo('p','Ficha privada de la postulación. '+ver31,'vv-tab-gris',box)
  if(t.descripcion)nodo('p',t.descripcion,null,box)
  fechas32(box,t);enlace31(box,t.enlace)
  nodo('p','Responsable de la propuesta · '+(t.asignado_a?personas.get(t.asignado_a)||'Integrante':'Sin asignar'),null,box)
 }


 function colectivo(){
  if(!general31)return
  titulo.textContent='Co-coordinación'
  const hero=nodo('article','','vv-tab-caja cg31',contenido)
  nodo('h2','Volcán Vivo · Trabajo del colectivo',null,hero)
  nodo('p','Organiza los pendientes por área. En Convocatorias puedes preparar una postulación sin abrir un proyecto. '+ver31,'vv-tab-gris',hero)
  boton(hero,'Notas y minutas generales',()=>{estado.vista='notas_general';pintar()},'vv-tab-subvista')
  if(cargandoCG31){nodo('p','Cargando tareas del colectivo…','vv-tab-gris',hero).role='status';return}
  if(errorCG31){nodo('p','No se pudieron cargar las tareas.','err28',hero);boton(hero,'Reintentar',cargar);return}
  const todas=tareas.filter(t=>t.colectivo)
  const menu=nodo('div','','areas31',hero)
  for(const a of ['Todas',...areas31]){
   const n=todas.filter(t=>(a==='Todas'||t.area===a)&&(a==='Convocatorias'||!['completada','cancelada'].includes(t.estado))).length
   const b=boton(menu,a+' · '+n,()=>{estado.area31=a;estado.etapa32='todas';estado.filtro31='abiertas';pintar()},'vv-tab-subvista')
   b.setAttribute('aria-pressed',String((estado.area31||'Todas')===a))
  }
  const conv=estado.area31==='Convocatorias'
  if(conv){
   const grupo=nodo('div','','etapas32',hero)
   const propuestas=todas.filter(t=>t.area==='Convocatorias')
   for(const [id,txt] of [['todas','Todas las etapas'],...Object.entries(etapas32)]){
    const cantidad=propuestas.filter(t=>id==='todas'||t.etapa===id).length
    const b=boton(grupo,txt+' · '+cantidad,()=>{estado.etapa32=id;pintar()},'vv-tab-subvista')
    b.setAttribute('aria-pressed',String((estado.etapa32||'todas')===id))
   }
  }
  const filtros=nodo('div','','vv-tab-dos',hero)
  const filtro=elegir(filtros,'Mostrar',[['abiertas','Pendientes'],['libres','Sin asignar'],['atraso','Vencidas'],['bloqueada','Bloqueadas'],['completada','Completadas'],['cancelada','Canceladas'],['todas','Todos los estados']],estado.filtro31||'abiertas')
  filtro.onchange=()=>{estado.filtro31=filtro.value;pintar()}
  if(conv){filtro.parentElement.hidden=true;nodo('p','Elige una propuesta para actualizarla. Si ya fue aprobada, podrás crear el proyecto desde su ficha.','vv-tab-gris',filtros)}
  boton(filtros,estado.area31==='Convocatorias'?'＋ Nueva convocatoria':'＋ Tarea del colectivo',()=>formCG31(),'vv-tab-primario')
  const hoy=vvHoyPanel()
  const lista=tareasVisibles31().sort(ordenEnfoque)
  function tareasVisibles31(){return todas.filter(t=>{
   if(estado.area31&&estado.area31!=='Todas'&&t.area!==estado.area31||estado.soloMio&&!esDe33(t,filtro33())||estado.buscar&&!t.titulo.toLowerCase().includes(estado.buscar))return false
   if(conv)return !estado.etapa32||estado.etapa32==='todas'||t.etapa===estado.etapa32
   const activa=!['completada','cancelada'].includes(t.estado)
   return filtro.value==='todas'||filtro.value===t.estado||activa&&(filtro.value==='abiertas'||filtro.value==='libres'&&!t.asignado_a||filtro.value==='atraso'&&t.fecha_limite&&t.fecha_limite<hoy)
  })}
  if(!lista.length){
   const vacio=nodo('section','','vv-tab-caja',hero);
   nodo('p',todas.length?'No hay tareas con estos filtros. Puedes ver todos los estados y áreas.':'Aquí se registran tareas generales del colectivo. Las tareas de proyectos están en Mis proyectos.','vv-tab-gris',vacio)
   if(todas.length)boton(vacio,'Ver todas las tareas del colectivo',()=>{estado.soloMio=false;estado.buscar='';buscar.value='';estado.area31='Todas';estado.filtro31='todas';estado.etapa32='todas';pintar()},'vv-tab-subvista')
   boton(vacio,'Ir a Mis proyectos',()=>{estado.vista='misproyectos';estado.proyectoAbierto=null;pintar()},'vv-tab-subvista')
  }
  for(const t of lista){
   const row=boton(hero,'',()=>detalle(t,'tarea'),'fila31')
   nodo('span',t.area,'area31',row)
   const info=nodo('span','','',row);nodo('strong',t.titulo,null,info)
   nodo('small',(t.asignado_a?personas.get(t.asignado_a)||'Integrante':'Sin asignar')+' · Prioridad '+vvTabPrioridad[t.prioridad].toLowerCase(),null,info)
   const fecha=nodo('span',vvTabEstadosTarea[t.estado],null,row)
   if(t.etapa){
    row.classList.add('post32');fecha.className='fase32 '+t.etapa;fecha.textContent=etapas32[t.etapa]
    if(t.etapa==='aprobada')nodo('small','Convertir en proyecto →',null,fecha)
    if(t.etapa==='convertida')nodo('small','Ver ficha →',null,fecha)
    if(t.fecha_limite)nodo('small',(t.etapa==='preparacion'?'Cierre · ':'Resultados · ')+vvDM28(t.fecha_limite),t.fecha_limite<hoy?'err28':'',fecha)
    continue
   }
   const tarde=t.fecha_limite&&t.fecha_limite<hoy&&!['completada','cancelada'].includes(t.estado)
   nodo('small',t.fecha_limite?(tarde?'Venció el ':'')+vvDM28(t.fecha_limite):'Sin fecha',tarde?'err28':'',fecha)
  }
 }
 function formCG31(t={}){
  if(!general31)return
  const d=ventana(t.id?'Editar tarea del colectivo':'Nueva tarea del colectivo'),f=nodo('form','','vv-tab-form',d)
  const area=elegir(f,'Área',[['','Elige un área'],...areas31.map(a=>[a,a])],t.area||(areas31.includes(estado.area31)?estado.area31:''));area.required=true
  const nombre=campo(f,'Tarea o convocatoria','text',t.titulo);nombre.required=true;nombre.minLength=3;nombre.maxLength=160
  const par=nodo('div','','vv-tab-dos',f)
  const quien=elegir(par,'Persona responsable',[['','Sin asignar'],...directorio31.map(e=>[e.id,e.nombre+(e.sinCuenta?' · Sin cuenta vinculada':'')])],t.asignado_a||'')
  if(t.asignado_a&&!quien.value)quien.append(new Option('Responsable actual',t.asignado_a,true,true))
  const fecha=campo(par,'Fecha límite','date',t.etapa?t.plazo_postulacion:t.fecha_limite)
  const post=nodo('div','','campos32',f)
  const etapa=elegir(post,'Etapa de la convocatoria',opciones32,t.etapa||'preparacion')
  const fechas=nodo('div','','vv-tab-dos',post)
  const envio=campo(fechas,'Fecha de envío (opcional)','date',t.fecha_envio);envio.max=vvTabIso(new Date())
  const resultado=campo(fechas,'Fecha de resultados (opcional)','date',t.fecha_resultado)
  nodo('p','Después del envío, el calendario usará la fecha de resultados. Se conserva el cierre de la convocatoria.','vv-tab-gris',post)
  nodo('p',ver31+' Si aún no tiene cuenta vinculada, verá la tarea cuando se le dé acceso.','vv-tab-gris',f)
  const dos=nodo('div','','vv-tab-dos',f)
  const pr=elegir(dos,'Prioridad',Object.entries(vvTabPrioridad),t.prioridad||'media')
  const en=elegir(dos,'Energía',[['','Sin indicar'],['baja','Baja'],['media','Media'],['alta','Alta']],t.energia||'')
  const desc=campo(f,'Descripción y siguientes pasos','textarea',t.descripcion);desc.maxLength=5000
  const enlace=campoEnlace31(f,t.enlace)
  const dur=campo(f,'Tiempo estimado en minutos','number',t.duracion_min);dur.min=5;dur.max=1440
  const acc=nodo('div','','vv-tab-acciones pegado28',f)
  boton(acc,'Cancelar',()=>d.close(),'vv-tab-subvista')
  const b=nodo('button','Guardar tarea','vv-tab-primario',acc);b.type='submit'
  const presentar32=()=>{
   const es=area.value==='Convocatorias'
   nombre.closest('label').firstChild.textContent=es?'Nombre de la propuesta':'Tarea'
   desc.closest('label').firstChild.textContent=es?'Descripción de la propuesta y siguientes pasos':'Descripción y siguientes pasos'
   post.hidden=!es
   for(const c of [etapa,envio,resultado]){c.disabled=!es;if(c.parentElement.classList.contains('fechas28'))for(const i of c.parentElement.children)i.disabled=!es}
   fecha.closest('label').firstChild.textContent=es?'Cierre para postular':'Fecha límite'
   const h=d.querySelector('h2')
   if(es)h.textContent=t.id?'Actualizar convocatoria':'Nueva convocatoria'
   else h.textContent=t.id?'Editar tarea del colectivo':'Nueva tarea del colectivo'
   d.setAttribute('aria-label',h.textContent)
   b.textContent=es?'Guardar convocatoria':'Guardar tarea'
  }
  area.addEventListener('change',presentar32);presentar32()
  vvRecuperar28(f,'colectivo|'+(t.id||'nueva'))
  f.onsubmit=async e=>{
   e.preventDefault();if(b.disabled)return
   const datos={area:area.value,titulo:nombre.value.trim(),asignado_a:quien.value||null,fecha_limite:fecha.value||null,prioridad:pr.value,energia:en.value||null,descripcion:desc.value.trim(),enlace:enlace.value.trim()||null,duracion_min:+dur.value||null}
   const es=datos.area==='Convocatorias'
   if(es&&envio.value&&resultado.value&&envio.value>resultado.value){aviso('Los resultados no pueden ser anteriores al envío.');b.disabled=false;return}
   Object.assign(datos,{etapa:es?etapa.value:null,plazo_postulacion:es?fecha.value||null:null,fecha_envio:es?envio.value||null:null,fecha_resultado:es?resultado.value||null:null})
   if(datos.asignado_a!==(t.asignado_a||null)&&!await vvPreguntarEnPagina('¿Guardar «'+datos.titulo+'» en '+datos.area+' · '+vvSel28(quien)+'?'+(t.id?' Volverá a Pendiente.':''),'Sí, guardar'))return
   b.disabled=true
   try{
    const tabla=client.from('vv_tareas_colectivo')
    const r=await (t.id?tabla.update(datos).eq('id',t.id).eq('actualizado',t.actualizado):tabla.insert(datos)).select('*').single()
    if(r.error)throw r.error
    d.close();estado.area31=datos.area;estado.etapa32='todas';estado.filtro31='todas';estado.buscar='';buscar.value=''
    if(r.data){tareas=tareas.filter(x=>x.id!==r.data.id);tareas.push({...r.data,colectivo:true,proyecto_id:'cg:'+r.data.area})}
    pintar();aviso((es?'Convocatoria guardada · '+etapas32[datos.etapa]:'Tarea guardada · '+datos.area)+' · '+vvSel28(quien))
   }catch{aviso('No se pudo confirmar el guardado. Revisa la conexión, la persona y si alguien modificó la tarea.')}finally{b.disabled=false}
  }
 }

 // ── Notas y minutas ──
 // Texto en Supabase y archivos en Drive enlazados. Solo se cargan las notas del proyecto abierto.
 const vvNotasTipos={orden_dia:'Orden del día',minuta:'Minuta',nota:'Nota',idea:'Idea',correccion:'Corrección del panel'};
 const vvNotaFecha=s=>s?new Date(s).toLocaleString('es-MX',{day:'2-digit',month:'2-digit',year:'numeric',hour:'numeric',minute:'2-digit'}):'';
 const vvNotaEscapar=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function vvNotaMarkdown(padre,texto){
  const lineas=String(texto||'').split(/\r?\n/);let lista=null;
  const inline=s=>vvNotaEscapar(s)
   .replace(/\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g,'<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
   .replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>');
  for(const linea of lineas){
   const t=linea.trim();
   if(!t){lista=null;continue}
   const casilla=t.match(/^[-*] \[( |x|X)\] (.+)$/),item=t.match(/^[-*] (.+)$/);
   if(casilla||item){
    if(!lista)lista=nodo('ul','','vv-nota-lista',padre);
    const li=nodo('li','','',lista);
    if(casilla){const c=nodo('input','','',li);c.type='checkbox';c.disabled=true;c.checked=casilla[1].toLowerCase()==='x';li.insertAdjacentHTML('beforeend',' '+inline(casilla[2]))}
    else li.innerHTML=inline(item[1]);
    continue;
   }
   lista=null;
   if(t.startsWith('## ')){const h=nodo('h3','','',padre);h.innerHTML=inline(t.slice(3))}
   else if(t.startsWith('# ')){const h=nodo('h3','','',padre);h.innerHTML=inline(t.slice(2))}
   else{const p=nodo('p','','',padre);p.innerHTML=inline(t)}
  }
  if(!padre.children.length)nodo('p','Todavía sin texto. Edítala para empezar.','vv-tab-gris',padre);
 }
 function vvNotaPuedeEscribir(proyectoId){
  if(auth?.rol==='admin')return true;
  if(!proyectoId)return general31;
  return asignaciones.some(a=>a.proyecto_id===proyectoId&&['coordina','coordinacion','edicion','edita','colabora','colaboracion'].includes(a.rol)&&(!a.vence||a.vence>=vvHoyPanel()));
 }
 async function notasPanel(proyecto){
  const proyectoId=proyecto?.id||null;
  titulo.textContent=proyecto?'Notas y minutas · '+proyecto.nombre:'Notas y minutas · Co-coordinación';
  const caja=nodo('article','','vv-tab-caja vv-notas',contenido);
  if(proyecto)caja.style.setProperty('--nota-color',colorDe(proyecto.id));
  nodo('h2',proyecto?'Notas y minutas':'Co-coordinación',null,caja);
  nodo('p',proyecto?'Solo lo ve el equipo de este proyecto. Los archivos se quedan en Drive y aquí va el enlace.':'Orden del día general y correcciones del panel. Solo Coordinación General y administración.','vv-tab-gris',caja);
  const estadoNota=nodo('p','Cargando notas…','vv-tab-gris',caja);estadoNota.setAttribute('role','status');
  let q=client.from('vv_notas_proyecto').select('id,proyecto_id,actividad_id,tipo,titulo,cuerpo,fijada,autor_id,editor_id,granola_nota_id,granola_enlace,creado,actualizado').eq('archivada',false).order('fijada',{ascending:false}).order('actualizado',{ascending:false}).limit(200);
  q=proyectoId?q.eq('proyecto_id',proyectoId):q.is('proyecto_id',null);
  const r=await q;
  if(r.error){
   estadoNota.textContent=/vv_notas_proyecto/.test(r.error.message||'')?'Falta aplicar en Supabase la migración de Notas y minutas. Todavía no se puede guardar aquí.':'No se pudieron cargar las notas. '+(r.error.message||'');
   return;
  }
  estadoNota.remove();
  const notas=r.data||[];
  const puedeEscribir=vvNotaPuedeEscribir(proyectoId);
  const barra=nodo('div','','vv-notas-barra',caja);
  const buscador=nodo('input','','vv-tab-buscar vv-notas-buscar',barra);buscador.type='search';
  buscador.placeholder=proyecto?'Buscar en notas de este proyecto':'Buscar en notas generales';
  buscador.setAttribute('aria-label',buscador.placeholder);
  const accionNota=(padre,texto,fn,icono)=>vvRotularIcono(boton(padre,texto,fn,'vv-nota-accion'),texto,icono)
  if(puedeEscribir)accionNota(barra,'Nueva nota',()=>formularioNota(proyecto),'plus');
  const tipos=proyecto?['todas','orden_dia','minuta','nota','idea','foros']:['todas','orden_dia','minuta','nota','idea','correccion',...(auth?.rol==='admin'?['foros']:[])];
  let tipoActivo=estado.notaTipo&&tipos.includes(estado.notaTipo)?estado.notaTipo:'todas';
  const pestanas=nodo('div','','vv-tab-subvistas vv-notas-tipos',caja);pestanas.setAttribute('role','tablist');
  const zona=nodo('div','','vv-notas-zona',caja);
  let abierta=null;
  const pintarNotas=()=>{
   pestanas.replaceChildren();
   for(const t of tipos){
    const b=boton(pestanas,t==='foros'?'Foros y decisiones':t==='todas'?'Todas las notas':vvNotasTipos[t],()=>{tipoActivo=t;estado.notaTipo=t;pintarNotas()},'vv-tab-subvista');
    if(t==='foros')vvRotularIcono(b,'Foros y decisiones','notebook-pen');
    b.setAttribute('role','tab');b.setAttribute('aria-selected',String(t===tipoActivo));
   }
   barra.hidden=tipoActivo==='foros';
   if(tipoActivo==='foros'){zona.replaceChildren();foro02100(zona,proyecto);return}
   const buscar=buscador.value.trim().toLowerCase();
   const visibles=notas.filter(n=>(buscar?(n.titulo+' '+n.cuerpo).toLowerCase().includes(buscar):tipoActivo==='todas'||n.tipo===tipoActivo));
   zona.replaceChildren();
   const lista=nodo('div','','vv-notas-lista',zona);
   if(tipoActivo==='orden_dia'&&!notas.some(n=>n.tipo==='orden_dia'&&n.fijada)){
    nodo('p','Todavía no hay hoja de orden del día fijada.','vv-tab-gris',lista);
    if(puedeEscribir)accionNota(lista,'Crear hoja de trabajo',()=>formularioNota(proyecto,{tipo:'orden_dia',titulo:'Temas para la próxima reunión',fijada:true,cuerpo:'## Temas\n- \n\n## Acuerdos por revisar\n- '}),'clipboard-list');
   }
   if(!visibles.length&&tipoActivo!=='orden_dia')nodo('p',buscar?'No hay notas que coincidan con la búsqueda.':'Todavía no hay notas en esta lista.','vv-tab-gris',lista);
   for(const n of visibles){
    const b=nodo('button','','vv-nota-tarjeta'+(abierta?.id===n.id?' activa':''),lista);b.type='button';
    nodo('span',vvNotasTipos[n.tipo]+(n.fijada?' · Fijada':''),'vv-nota-chip',b);
    nodo('strong',n.titulo,null,b);
    nodo('small',vvNotaFecha(n.actualizado)+(n.editor_id?' · '+(personas.get(n.editor_id)||'Integrante'):''),null,b);
    b.setAttribute('aria-expanded',String(abierta?.id===n.id));b.onclick=()=>{abierta=n;pintarNotas();zona.querySelector('.vv-nota-hoja h3')?.focus()};
   }
   const hoja=nodo('article','','vv-nota-hoja',zona);
   if(!abierta||!visibles.some(n=>n.id===abierta.id)){
    abierta=null;hoja.remove();return;
   }
   const n=abierta;
   nodo('span',vvNotasTipos[n.tipo]+(n.tipo==='idea'?' · Todavía no es decisión':''),'vv-nota-chip',hoja);
   nodo('h3',n.titulo,null,hoja).tabIndex=-1;
   nodo('p',[vvNotaFecha(n.actualizado),n.editor_id?'Editó '+(personas.get(n.editor_id)||'integrante'):'',n.autor_id?'Creó '+(personas.get(n.autor_id)||'integrante'):''].filter(Boolean).join(' · '),'vv-tab-gris',hoja);
   const cuerpo=nodo('div','','vv-nota-cuerpo',hoja);vvNotaMarkdown(cuerpo,n.cuerpo);
   if(n.granola_enlace)enlace31(hoja,n.granola_enlace);
   if(puedeEscribir){
    const acc=nodo('div','','vv-tab-acciones',hoja);
    boton(acc,'Editar',()=>formularioNota(proyecto,n),'vv-tab-subvista');
    boton(acc,'Archivar',async()=>{
     if(!await vvPreguntarEnPagina('¿Archivar «'+n.titulo+'»? Dejará de aparecer en la lista.','Sí, archivar','Archivar nota'))return;
     const u=await client.from('vv_notas_proyecto').update({archivada:true}).eq('id',n.id).select('id').single();
     if(u.error){aviso('No se pudo archivar. '+(u.error.message||''));return}
     aviso('Nota archivada.');pintar();
    },'vv-tab-subvista');
   }
   if(n.tipo==='minuta'){acuerdosNota(hoja,proyecto,n,puedeEscribir);if(proyecto||auth?.rol==='admin')abrirComentarios02100(hoja,proyecto,'minuta',n.id)}
  };
  buscador.oninput=pintarNotas;
  pintarNotas();
 }
 function foro02100(padre,proyecto,origen=null){
  return vvForos02100(padre,{client,proyecto,origen,estado,guardarVista:()=>{try{const s=JSON.parse(sessionStorage.getItem('vv-tablero-vista')||'{}');if(s.usuario===real?.user?.id)sessionStorage.setItem('vv-tablero-vista',JSON.stringify({...s,notaTipo:estado.notaTipo,foroTemaProyecto:estado.foroTemaProyecto,foroTemaId:estado.foroTemaId}))}catch{}},modera:proyecto?coordinaProyecto(proyecto.id):auth?.rol==='admin',nodo,boton,campo,elegir,ventana,errorPanel})
 }
 function abrirComentarios02100(padre,proyecto,tipo,id){
  if(!id||esAliada||(!proyecto&&auth?.rol!=='admin'))return;
  vvRotularIcono(boton(padre,'Comentarios del registro',()=>{
   const d=ventana('Comentarios del registro');
   return foro02100(nodo('div','','',d),proyecto,{origen_tipo:tipo,origen:id});
  },'vv-tab-subvista'),'Comentarios del registro','notebook-pen');
 }
 async function acuerdosNota(padre,proyecto,nota,puedeEscribir){
  const caja=nodo('section','','vv-nota-acuerdos',padre);
  nodo('h4','Acuerdos',null,caja);
  const lista=nodo('div','','',caja);nodo('p','Cargando acuerdos…','vv-tab-gris',lista);
  const r=await client.from('vv_acuerdos_nota').select('id,texto,tarea_id,creado').eq('nota_id',nota.id).order('creado');
  lista.replaceChildren();
  if(r.error){nodo('p','No se pudieron cargar los acuerdos. '+(r.error.message||''),'vv-tab-gris',lista);return}
  if(!r.data?.length)nodo('p','Todavía no hay acuerdos en esta minuta.','vv-tab-gris',lista);
  for(const a of r.data||[]){
   const fila=nodo('div','','vv-nota-acuerdo',lista);
   nodo('p',a.texto,null,fila);
   if(a.tarea_id)nodo('small','Ya es tarea del proyecto.','vv-tab-gris',fila);
   else if(proyecto&&puedeGestionar(proyecto.id))boton(fila,'Convertir en tarea',()=>{
    formularioTarea({proyecto_id:proyecto.id,titulo:a.texto.slice(0,160),descripcion:'Acuerdo de la minuta «'+nota.titulo+'».',alCrear:async tarea=>{
     const u=await client.from('vv_acuerdos_nota').update({tarea_id:tarea.id}).eq('id',a.id);
     if(u.error)aviso('La tarea se creó, pero no se pudo enlazar con el acuerdo. '+(u.error.message||''));
     else pintar();
    }});
   },'vv-tab-primario');
   else if(!proyecto)nodo('small','Para convertirlo en tarea, ábrelo desde el proyecto que corresponda.','vv-tab-gris',fila);
  }
  if(puedeEscribir){
   const form=nodo('form','','vv-nota-acuerdo-form',caja);
   const texto=campo(form,'Nuevo acuerdo','text','');texto.required=true;texto.minLength=3;texto.maxLength=500;
   const guardar=nodo('button','Agregar acuerdo','vv-tab-subvista',form);guardar.type='submit';
   form.onsubmit=async e=>{
    e.preventDefault();guardar.disabled=true;
    const u=await client.from('vv_acuerdos_nota').insert({nota_id:nota.id,texto:texto.value.trim()}).select('id').single();
    guardar.disabled=false;
    if(u.error){aviso('No se pudo guardar el acuerdo. '+(u.error.message||''));return}
    aviso('Acuerdo guardado.');pintar();
   };
  }
 }
 function formularioNota(proyecto,nota={}){
  const proyectoId=proyecto?.id||null;
  const d=ventana(nota.id?'Editar nota':'Nueva nota'),f=nodo('form','','vv-tab-form',d);
  const tipos=proyecto?['orden_dia','minuta','nota','idea']:['orden_dia','minuta','nota','idea','correccion'];
  const tipo=elegir(f,'Tipo',tipos.map(t=>[t,vvNotasTipos[t]]),nota.tipo||estado.notaTipo||'nota');
  const tituloNota=campo(f,'Título','text',nota.titulo||'');tituloNota.required=true;tituloNota.minLength=3;tituloNota.maxLength=180;
  const cuerpo=campo(f,'Texto','textarea',nota.cuerpo||'');cuerpo.rows=14;cuerpo.maxLength=60000;
  nodo('p','Puedes usar ## para subtítulos, - para listas, - [ ] para casillas y [texto](https://…) para enlaces de Drive. No subas archivos aquí.','vv-tab-gris',f);
  const fijadaL=nodo('label','','vv-tab-mio vv-tab-check',f),fijada=nodo('input','','',fijadaL);
  fijada.type='checkbox';fijada.checked=!!nota.fijada;nodo('span','Fijar arriba',null,fijadaL);
  const msg=nodo('p','','',f);msg.setAttribute('role','status');
  const acc=nodo('div','','vv-tab-acciones pegado28',f);
  boton(acc,'Cancelar',()=>d.close(),'vv-tab-subvista');
  const guardar=nodo('button','Guardar nota','vv-tab-primario',acc);guardar.type='submit';
  f.onsubmit=async e=>{
   e.preventDefault();guardar.disabled=true;msg.textContent='Guardando…';
   const datos={tipo:tipo.value,titulo:tituloNota.value.trim(),cuerpo:cuerpo.value,fijada:fijada.checked};
   const r=nota.id
    ?await client.from('vv_notas_proyecto').update(datos).eq('id',nota.id).select('*').single()
    :await client.from('vv_notas_proyecto').insert({...datos,proyecto_id:proyectoId}).select('*').single();
   guardar.disabled=false;
   if(r.error){msg.textContent='No se pudo guardar. '+(r.error.message||'Revisa tu conexión y tus permisos.');return}
   estado.notaTipo=datos.tipo;d.close();aviso('Nota guardada · '+datos.titulo);pintar();
  };
 }
 async function reunionOrdenDelDia(padre,x){
  if(!vvEsReunion02200(x))return;
  const r=await client.from('vv_notas_proyecto').select('id,titulo').eq('proyecto_id',x.proyecto_id).eq('tipo','orden_dia').eq('fijada',true).eq('archivada',false).maybeSingle();
  if(!padre.isConnected||r.error||!r.data)return;
  boton(padre,'Abrir orden del día · '+r.data.titulo,()=>{
   estado.vista='misproyectos';estado.proyectoAbierto=x.proyecto_id;estado.pestanaProyecto='notas';estado.notaTipo='orden_dia';
   padre.closest('dialog')?.close();pintar();
  },'vv-tab-subvista');
 }


 function memoria31(p){
  const box=nodo('article','','vv-tab-caja cg31',contenido)
  nodo('h2','Memoria de '+p.nombre,null,box)
  if(errorMem31){nodo('p','No se pudo consultar el historial. Vuelve a cargar el panel.',null,box);return}
  const hist=cierres31.filter(x=>x.proyecto_id===p.id)
  const ahora=hist.find(x=>!x.reabrir)
  const puede=general31||coordinaProyecto(p.id)
  nodo('p','La memoria la puede leer el equipo interno del proyecto, Coordinación General y administración. Evita registrar información personal o sensible. Nada se publica automáticamente.','vv-tab-gris',box)
  if(puede&&ahora)boton(box,'Reabrir proyecto',async()=>{
   if(!await vvPreguntarEnPagina('¿Reabrir «'+p.nombre+'»? Volverá al inicio y a la barra de proyectos. Se conserva esta memoria.','Sí, reabrir','Reabrir proyecto'))return
   const r=await client.from('vv_cierres_proyecto').update({reabrir:true}).eq('id',ahora.id).select('id').single()
   if(r.error)return aviso('No se pudo reabrir. '+errorPanel(r.error))
   await cargar();aviso('Proyecto reabierto · '+p.nombre)
  },'vv-tab-primario')
  if(puede&&!ahora){
   const nt=tareas.filter(t=>vvEnProyecto01100(t,p.id)&&!['completada','cancelada'].includes(t.estado)).length
   const na=actividades.filter(t=>t.proyecto_id===p.id&&!['completada','cancelada'].includes(t.estado)&&t.fecha_inicio>=vvHoyPanel()).length
   nodo('p','Al cerrar, el proyecto pasa a «Proyectos cerrados» y sale de la barra lateral. Se conservan la página web, tareas y documentos. Los pendientes siguen asignados.',null,box)
   nodo('p','Antes de cerrar, revisa tus registros visibles · '+nt+' tareas abiertas · '+na+' actividades próximas.',null,box)
   boton(box,'Preparar cierre',()=>{
    const d=ventana('Cierre · '+p.nombre),f=nodo('form','','vv-tab-form',d)
    const fecha=campo(f,'Fecha de cierre','date',vvTabIso(new Date()));fecha.max=vvTabIso(new Date());fecha.required=true
    const res=campo(f,'¿Qué logramos y con quiénes?','textarea'),apr=campo(f,'¿Qué aprendimos y qué cambiaríamos?','textarea'),sig=campo(f,'¿Qué queda pendiente o queremos retomar? (opcional)','textarea')
    for(const x of [res,apr,sig]){x.maxLength=5000;if(x!==sig){x.required=true;x.minLength=3}}
    const enlace=campoEnlace31(f)
    nodo('p','Memoria interna para el equipo del proyecto y las coordinaciones autorizadas. La ficha se conserva aunque reabran el proyecto.','vv-tab-gris',f)
    const l=nodo('label','',null,f);const check=nodo('input','','',l);check.type='checkbox';check.required=true;nodo('span',' Revisé los pendientes y quiero cerrar este proyecto.',null,l)
    const acc=nodo('div','','vv-tab-acciones pegado28',f);boton(acc,'Cancelar',()=>d.close(),'vv-tab-subvista')
    const b=nodo('button','Guardar memoria y cerrar','vv-tab-primario',acc);b.type='submit'
    f.onsubmit=async e=>{
     e.preventDefault();if(b.disabled)return;b.disabled=true
     try{
      const r=await client.from('vv_cierres_proyecto').insert({proyecto_id:p.id,fecha:fecha.value,resultados:res.value.trim(),aprendizajes:apr.value.trim(),seguimiento:sig.value.trim(),enlace:enlace.value.trim()||null}).select('id').single()
      if(r.error)throw r.error
      d.close();await cargar();aviso('Memoria guardada · '+p.nombre+' está cerrado.')
     }catch{aviso('No se pudo confirmar el cierre. Revisa las respuestas, la conexión y si alguien ya lo cerró.')}finally{b.disabled=false}
    }
   },'vv-tab-primario')
  }
  if(coordinaProyecto(p.id)){
   nodo('h3','La historia en la página web',null,box)
   nodo('p','Prepara un resumen público con resultados, fotos autorizadas y materiales. La ficha interna se conserva por separado.',null,box)
   accionesWeb(p,box)
  }
  for(const c of hist){
   const card=nodo('article','','mem31',box)
   nodo('h3','Cierre del '+vvDM28(c.fecha)+(c.reabrir?' · Reabierto el '+vvDM28(c.reabierto):' · Cerrado'),null,card)
   for(const [k,v] of [['Resultados',c.resultados],['Aprendizajes',c.aprendizajes],['Para retomar',c.seguimiento]])if(v){nodo('strong',k,null,card);nodo('p',v,null,card)}
   enlace31(card,c.enlace)
  }
  if(!hist.length)nodo('p','Todavía no hay cierres registrados.','vv-tab-gris',box)
 }


 // Disponibilidad: horas por semana, días sin disponibilidad, bloques ocupados (sin detalles) y horarios para reunión.
 let dispo={listo:false,falta:false,semanas:[],ausencias:[],ocupado:[],franjas:[]};
 const asignaciones=typeof vvAccesoProyectos!=='undefined'?vvAccesoProyectos.map(vvAsignacionEquipo):[];
 const puedeGestionar=id=>colectiva31(id)?general31:auth?.rol==='admin'||(auth?.coordina||[]).includes(id)||asignaciones.some(a=>a.proyecto_id===id&&['coordina','coordinacion','edicion','edita'].includes(a.rol));
 let porId=new Map()
 const colorDe=id=>vvColorProyecto(porId.get(id)||{id})
 const fondoProyecto=(el,id)=>vvFondoColor(el,colorDe(id))
 const inicial=(el,id)=>vvInicialProyecto(el,nombreProyecto(id),colorDe(id))
 let errorColores='',errorConjuntas='',errorTipos='',hayConjuntas=false,hayTipos=false
 const coincide=x=>{
  if(!estado.buscar)return true;
  const normal=t=>{const c=String(t||'').toLowerCase();return vvCal50Vistas.includes(estado.vista)?c.normalize('NFD').replace(/\p{M}/gu,''):c};
  return [x.titulo,...vvIdsTarea01100(x).map(nombreProyecto)].some(t=>normal(t).includes(normal(estado.buscar)));
 };
 const puedeCambiarTarea=t=>t.conjunta?t.puede_editar===true:puedeGestionar(t.proyecto_id)||!!(persona&&esDe33(t,persona.id))
 function marcasTarea(padre,t){
  if(!t.conjunta){const x=nodo('span',nombreProyecto(t.proyecto_id),'vv-tab-etiqueta',padre);inicial(x,t.proyecto_id);return}
  const grupo=nodo('span','','vv-vinculos',padre);grupo.setAttribute('aria-label','Proyectos vinculados')
  for(const id of vvIdsTarea01100(t)){
   const ficha=nodo('span','','vv-vinculos-proyecto',grupo);inicial(ficha,id);nodo('span',nombreProyecto(id),null,ficha)
  }
 }
 async function guardarConjunta(t,proyectosIds,datos){
  const r=await client.rpc('vv_guardar_tarea_conjunta_01100',{p_tarea:t.id||null,p_proyectos:proyectosIds,p_datos:{...datos,...(t.id?{actualizado:t.actualizado}:{} )}})
  if(r.error)throw r.error
  if(!r.data||t.id&&r.data!==t.id)throw Error('No se confirmó el registro de la tarea conjunta.')
  return r.data
 }
 function leyenda(){
  const l=nodo('div','','vv-leyenda',contenido)
  nodo('strong','Proyectos',null,l)
  const ids=new Set(proyectos.filter(p=>!estado.proyectosOcultos.has(p.id)&&!archivos31.has(p.id)).map(p=>p.id))
  for(const x of [...tareasVisibles(),...actividadesVisibles()])for(const id of vvIdsTarea01100(x))ids.add(id)
  for(const id of ids){
   const item=nodo('span','','',l)
   inicial(item,id)
   item.append(nombreProyecto(id))
  }
  if(!ids.size)l.remove()
 }
 const nombreProyecto=id=>colectiva31(id)?'Colectivo · '+id.slice(3):porId.get(id)?.nombre||'Proyecto';
 const visibles=lista=>lista.filter(x=>vvIdsTarea01100(x).some(id=>!estado.proyectosOcultos.has(id)));
 const delTipo01100=(t,tipo)=>vvIdsTarea01100(t).some(id=>!estado.proyectosOcultos.has(id)&&vvTipoProyecto01100(porId.get(id))===tipo);
 function avancesSeparados01100(destino,ts){
  for(const tipo of ['externo_acompanado','representacion']){
   const otras=ts.filter(t=>delTipo01100(t,tipo));
   if(otras.length)nodo('p',vvTiposProyecto01100[tipo]+' · '+vvAvancePanel(otras),'vv-tab-gris',destino)
  }
 }
 const tareasVisibles=(incluirCanceladas=false)=>visibles(tareas).filter(t=>(incluirCanceladas===true||t.estado!=='cancelada')&&(!estado.soloMio||esDe33(t,filtro33()))&&coincide(t));
 const actividadesVisibles=()=>{
  const propias=estado.soloMio?new Set(tareas.filter(t=>esDe33(t,filtro33())).map(t=>t.actividad_id)):null
  return visibles(actividades).filter(a=>a.estado!=='cancelada'&&(!propias||propias.has(a.id)||a.responsable_id===filtro33())&&coincide(a))
 }

 // ── Estructura: barra lateral, encabezado y contenido ──
 const lateral=nodo('aside','','vv-tab-lateral',app);
 const fijo=nodo('div','','inicioFijo30',lateral),marca=nodo('div','','vv-tab-marca',fijo);vvNav30.marca(marca)
 const logo=document.querySelector('.vv-logo');if(logo){const l=logo.cloneNode();l.classList.add('vv-tab-logo');marca.append(l)}
 // Valores seguros para el tablero original y preferencias de la cuenta activa.
 app.style.setProperty('--t-morado','var(--vv-ap-boton,#5b4bb8)');
 app.style.setProperty('--t-oscuro','var(--vv-ap-boton,#5b4bb8)');
 vvAparienciaActivar();
 nodo('strong','Volcán Vivo',null,marca);
 nodo('p',institucional?'Administración':persona?'Hola, '+persona.nombre:'Hola','vv-tab-hola',lateral);
 if(asignaciones.length&&asignaciones.every(a=>a.rol==='aliada')){const ids=[...new Set(asignaciones.map(a=>a.organizacion_id).filter(Boolean))];
  if(ids.length&&client)client.from('vv_organizaciones').select('id,nombre,logo,sitio').in('id',ids).then(r=>{if(r.data?.length){const c=nodo('div','','vv-tab-colabora',lateral);lateral.insertBefore(c,lateral.querySelector('.vv-tab-menu'));nodo('small','En colaboración con',null,c);for(const o of r.data)fichaOrganizacion(c,o)}}).catch(()=>{})}
 const menu=nodo('div','','vv-tab-menu',lateral);menu.setAttribute('role','navigation');menu.setAttribute('aria-label','Vistas del tablero');
 nodo('h3','Proyectos','vv-tab-sub',lateral);
 const filtros=nodo('div','','vv-tab-filtros',lateral);
 const mioEtiqueta=nodo('label','','vv-tab-mio',lateral);const mioCaja=nodo('input','','',mioEtiqueta);mioCaja.type='checkbox';mioCaja.checked=estado.soloMio;nodo('span','Ver solo mis tareas',null,mioEtiqueta);
 mioCaja.disabled=!persona
 mioCaja.onchange=()=>{estado.soloMio=!!persona&&mioCaja.checked;if(!estado.soloMio&&estado.vista==='mio')estado.vista='lista';pintar()}
 const pie=nodo('div','','vv-tab-pie',lateral);
 // Mis vistas: cada persona elige qué pestañas ve. Se guarda en su cuenta, si está disponible.
 // «Mi espacio» siempre queda, porque es su punto de partida.
 const ocultasGuardadas=()=>{const m=real?.user?.user_metadata?.vistas_ocultas;if(Array.isArray(m))return m;try{return JSON.parse(localStorage.getItem('vv-vistas-ocultas')||'[]')}catch{return []}};
 estado.vistasOcultas=new Set(ocultasGuardadas());
 if(estado.vistasOcultas.has(estado.vista)&&estado.vista!=='mio')estado.vista=persona?'mio':'resumen';
 const seccionVistas=d=>{
  nodo('p','Elige las vistas que quieres ver en la barra. Las demás siguen ahí; puedes volver a activarlas cuando quieras. Se guarda en tu cuenta.','vv-tab-gris',d);
  const lista=nodo('div','','vv-tab-mis-vistas',d);
  for(const g of vvTabGrupos)for(const id of (g.length===1?[g[0]]:g[3])){
   if(!disponible(id))continue;const [,icono,texto]=vvTabVistas.find(v=>v[0]===id);
   if(g.length>1&&id===g[3].find(disponible))nodo('h4',g[2],'vv-tab-config-grupo',lista);
   const l=nodo('label','','vv-tab-mio',lista);const c=nodo('input','','',l);c.type='checkbox';c.checked=!estado.vistasOcultas.has(id);
   vvRotularIcono(nodo('span',texto,null,l),texto,icono);
   if(id==='mio'){c.checked=true;c.disabled=true;nodo('small',' (siempre visible)','vv-tab-gris',l);continue}
   c.onchange=async()=>{
    if(c.checked)estado.vistasOcultas.delete(id);else estado.vistasOcultas.add(id);
    const arr=[...estado.vistasOcultas];try{localStorage.setItem('vv-vistas-ocultas',JSON.stringify(arr))}catch{}
    if(estado.vistasOcultas.has(estado.vista))estado.vista=persona?'mio':'resumen';
    pintar();
    const r=await client.auth.updateUser({data:{vistas_ocultas:arr}});
    if(r.error){aviso('Se usará en esta computadora, pero no se pudo guardar en tu cuenta.');return}
    if(real?.user)real.user.user_metadata={...(real.user.user_metadata||{}),vistas_ocultas:arr};
   };
  }
 };
 // Avisos por correo: cada persona decide si los quiere, cada cuánto y qué incluyen. Empiezan apagados.
 const seccionAvisos=async d=>{
  const correo=real?.user?.email||'';
  nodo('p','Recibe en tu correo lo que tienes pendiente, para no tener que entrar al panel a revisarlo. Tú decides si los quieres y cada cuánto; puedes apagarlos cuando quieras.','vv-tab-gris',d);
  // Quitar esta nota cuando el envío con Brevo esté activo.
  nodo('p','Puedes elegir desde ya. Los correos empezarán a llegar cuando coordinación active el envío.','vv-tab-gris',d);
  const {data,error}=await client.from('vv_avisos_correo').select('*').maybeSingle();
  if(error){nodo('p','Todavía no se pueden configurar los avisos. Pide a quien administra el panel que active esta opción.','vv-tab-gris',d);return}
  const v={activo:false,frecuencia:'semanal',dia_semana:1,hora:8,incluye_tareas:true,incluye_actividades:true,incluye_informe:false,...(data||{})};
  const f=nodo('form','','vv-tab-form vv-tab-avisos',d);
  const caja=(texto,val)=>{const l=nodo('label','','vv-tab-mio',f);const c=nodo('input','','',l);c.type='checkbox';c.checked=!!val;nodo('span',texto,null,l);return c};
  const activo=caja('Quiero recibir avisos por correo'+(correo?' en '+correo:''),v.activo);
  const opciones=nodo('fieldset','','vv-tab-avisos-opciones',f);nodo('legend','Cada cuánto',null,opciones);
  const frec=elegir(opciones,'Frecuencia',[['diario','Cada día'],['semanal','Una vez por semana']],v.frecuencia);
  const dia=elegir(opciones,'Qué día',[['1','Lunes'],['2','Martes'],['3','Miércoles'],['4','Jueves'],['5','Viernes'],['6','Sábado'],['7','Domingo']],String(v.dia_semana));
  const hora=elegir(opciones,'A qué hora',[6,7,8,9,10,12,14,16,18,20,21].map(h=>[String(h),(h<12?h+':00 a. m.':h===12?'12:00 p. m.':(h-12)+':00 p. m.')]),String(v.hora));
  const que=nodo('fieldset','','vv-tab-avisos-opciones',f);nodo('legend','Qué incluye',null,que);
  const cajaEn=(padre,texto,val)=>{const l=nodo('label','','vv-tab-mio',padre);const c=nodo('input','','',l);c.type='checkbox';c.checked=!!val;nodo('span',texto,null,l);return c};
  const tareas=cajaEn(que,'Mis tareas pendientes y sus fechas límite',v.incluye_tareas);
  const acts=cajaEn(que,'Actividades próximas de mis proyectos',v.incluye_actividades);
  const informe=cajaEn(que,'Informe de mis proyectos (avances, tareas hechas y bloqueadas)',v.incluye_informe);
  const ajustar=()=>{opciones.disabled=que.disabled=!activo.checked;dia.closest('label').hidden=frec.value!=='semanal'};
  activo.onchange=frec.onchange=ajustar;ajustar();
  nodo('p','Los avisos solo muestran lo que ya puedes ver en el panel. Nunca incluyen la disponibilidad ni los cuidados de otras personas.','vv-tab-gris',f);
  const estadoAvisos=nodo('p','','vv-tab-config-estado',f);estadoAvisos.setAttribute('role','status');
  const guardar=nodo('button','Guardar','vv-tab-primario',f);guardar.type='submit';
  // Correo de prueba: llega solo a tu propio correo, con tus tareas reales, para ver cómo se ve.
  const prueba=nodo('button','','vv-tab-link',f);vvRotularIcono(prueba,'Enviarme un correo de prueba','mail');prueba.type='button';
  prueba.onclick=async()=>{prueba.disabled=true;estadoAvisos.textContent='Enviando…';
   try{const r=await client.functions.invoke('avisos',{body:{prueba:true}});
    if(r.error){let m='';try{m=(await r.error.context?.json?.())?.error||''}catch{}estadoAvisos.textContent='No se pudo enviar la prueba'+(m?': '+m:'. Revisa que el envío esté instalado.')}
    else estadoAvisos.textContent='Listo: revisa '+(r.data?.correo||'tu correo')+' en un par de minutos (también en spam).';
   }catch{estadoAvisos.textContent='No se pudo enviar la prueba. Revisa tu conexión.'}
   setTimeout(()=>{prueba.disabled=false},120000);
  };
  f.onsubmit=async e=>{e.preventDefault();
   if(activo.checked&&!tareas.checked&&!acts.checked&&!informe.checked){estadoAvisos.textContent=('Elige al menos una cosa para incluir en el correo.');return}
   const fila={activo:activo.checked,frecuencia:frec.value,dia_semana:Number(dia.value),hora:Number(hora.value),incluye_tareas:tareas.checked,incluye_actividades:acts.checked,incluye_informe:informe.checked,actualizado:new Date().toISOString()};
   const r=await client.from('vv_avisos_correo').upsert(fila,{onConflict:'usuario'});
   if(r.error){estadoAvisos.textContent='No se pudo guardar: '+r.error.message;return}
   estadoAvisos.textContent=(activo.checked?'Listo: recibirás avisos '+(frec.value==='diario'?'cada día':'cada '+dia.selectedOptions[0].textContent.toLowerCase())+' a las '+hora.selectedOptions[0].textContent.replace(/\.$/,'')+'.':'Listo: no recibirás avisos por correo.');
  };
 };
 const soporteOrigen=()=>{
  const id=estado.vista==='equipo'?estado.proyectoEquipo:estado.vista==='misproyectos'?estado.proyectoAbierto:estado.proyectoLibre;
  const p=proyectos.find(k=>k.id===id)||(proyectos.length===1?proyectos[0]:null);
  return {vista:estado.vista,proyecto:p?.id||null,nombre:p?.nombre};
 };
 let soporteEntrada=opciones.ayudaSoporte;
 const seccionAyuda=box=>{const x=vvAyudaContexto();if(x)vvSoporteReportar(box,x,soporteOrigen())};
 const secciones=[...(vvAparienciaClave()?[['apariencia','Apariencia',vvAparienciaControles]]:[]),['vistas','Mis vistas',seccionVistas],['avisos','Avisos por correo',seccionAvisos],['ayuda','Reportar un problema',seccionAyuda]];
 const abrirConfiguracion=(inicial=secciones[0][0])=>{
  const d=ventana('Configuración');d.classList.add('vv-tab-config');
  const pestanas=nodo('div','','vv-tab-config-pestanas',d);pestanas.setAttribute('role','tablist');pestanas.setAttribute('aria-label','Secciones de configuración');
  const cuerpo=nodo('div','','vv-tab-config-cuerpo',d);cuerpo.setAttribute('role','tabpanel');
  const mostrar=id=>{
   pestanas.querySelectorAll('button').forEach(b=>{const si=b.dataset.id===id;b.setAttribute('aria-selected',String(si));b.tabIndex=si?0:-1});
   cuerpo.replaceChildren();secciones.find(s=>s[0]===id)[2](cuerpo);
  };
  for(const [id,texto] of secciones){const b=nodo('button',texto,'vv-tab-config-pestana',pestanas);b.type='button';b.dataset.id=id;vvRotularIcono(b,texto);b.setAttribute('role','tab');b.onclick=()=>mostrar(id)}
  pestanas.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key))return;const bs=[...pestanas.children],i=bs.indexOf(document.activeElement);if(i<0)return;const n=bs[(i+(e.key==='ArrowRight'?1:bs.length-1))%bs.length];n.focus();n.click()});
  mostrar(inicial);
 };
 const configBoton=boton(pie,'⚙ Configuración',()=>abrirConfiguracion(),'vv-tab-enlace');vvAyudaMarca(configBoton,'configuracion');vvSoloIcono017(configBoton,'Configuración','settings','Configuración: apariencia, vistas y avisos por correo');

 if(typeof vvAccesoSalir==='function')vvSoloIcono017(boton(pie,'⏻ Salir',()=>{cerrar();vvAccesoSalir()},'vv-tab-enlace'),'Salir','log-out','Cerrar sesión');
 const principal=nodo('div','','vv-tab-principal',app);
 const cabeza=nodo('div','','vv-tab-cabeza',principal);
 const titulo=nodo('h1','','',cabeza);
 if(vvAparienciaClave())pie.prepend(vvSoloIcono017(boton(pie,'Apariencia',vvAparienciaAbrir,'vv-tab-enlace vv-ap-abrir'),'Apariencia','palette'));
 const navFechas=nodo('div','','vv-tab-fechas',cabeza);
 const herramientas=nodo('div','','vv-tab-herramientas',cabeza);
 const buscar=nodo('input','','vv-tab-buscar',herramientas);buscar.type='search';buscar.placeholder=matchMedia('(max-width:600px)').matches?'Buscar…':'Título o proyecto…';buscar.setAttribute('aria-label','Buscar por título o proyecto');
 buscar.value=estado.buscar||'';buscar.oninput=()=>{estado.buscar=buscar.value.trim().toLowerCase();pintar()};
 const crearActividad=boton(herramientas,'＋ Actividad',()=>formularioActividad({proyecto_id:vvCal50Vistas.includes(estado.vista)&&estado.calendarioProyecto&&puedeGestionar(estado.calendarioProyecto)?estado.calendarioProyecto:estado.vista==="misproyectos"&&puedeGestionar(estado.proyectoAbierto)?estado.proyectoAbierto:undefined}),'vv-tab-primario');
 const crearTarea=boton(herramientas,'＋ Tarea',()=>estado.vista==='colectivo'?formCG31():formularioTarea({proyecto_id:estado.vista==="misproyectos"&&puedeGestionar(estado.proyectoAbierto)?estado.proyectoAbierto:undefined}),'vv-tab-primario');
 if(asignaciones.length&&asignaciones.every(a=>a.rol==='aliada')){crearActividad.style.display='none';crearTarea.style.display='none'}
 vvAyudaMarca(crearActividad,'reunion');vvAyudaMarca(crearTarea,'agregar');
 const subvistas=nodo('div','','vv-tab-subvistas',principal);subvistas.setAttribute('role','tablist');subvistas.setAttribute('aria-label','Vistas de esta sección');subvistas.hidden=true;
 const mensaje=nodo('p','','vv-tab-mensaje',principal);mensaje.setAttribute('role','status');
 const contenido=nodo('div','','vv-tab-contenido',principal);
 const aviso=t=>{const d=app.querySelector('dialog[open]');if(d){let msg=d.querySelector('.alerta28');if(!msg){msg=nodo('p','','alerta28',d);msg.setAttribute('role','alert');d.prepend(msg)}msg.textContent=t;msg.scrollIntoView({block:'nearest'})}mensaje.textContent=t;clearTimeout(aviso.t);aviso.t=setTimeout(()=>mensaje.textContent='',6000)};
 // Actualización automática: el tablero vuelve a leer los datos cada minuto y al regresar a la ventana,
 // para ver lo que cambió el resto del equipo. No lo hace si hay una ventana abierta o estás escribiendo o arrastrando.
 herramientas.append(mioEtiqueta);mioEtiqueta.classList.add('vv-tab-mio-filtro017');
 const refresco=nodo('span','','vv-tab-refresco',herramientas);
 const horaRefresco=nodo('small','','',refresco);
 const botonRefresco=vvRotularIcono(boton(refresco,'Actualizar',()=>refrescar(true)),'Actualizar','history',true);botonRefresco.title='Actualizar ahora con los cambios del equipo';botonRefresco.setAttribute('aria-label','Actualizar ahora con los cambios del equipo');
 let ultimoRefresco=Date.now(),ocupada=false,intervaloRefresco=0;
 app.addEventListener('pointerdown',()=>{ocupada=true});document.addEventListener('pointerup',()=>{setTimeout(()=>{ocupada=false},300)});
 const pintarHora=()=>{horaRefresco.textContent='Actualizado '+new Date(ultimoRefresco).toLocaleTimeString('es-MX',{hour:'numeric',minute:'2-digit'})};
 async function refrescar(manual){
  if(!document.body.contains(app))return;
  const escribiendo=document.activeElement&&app.contains(document.activeElement)&&/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)&&document.activeElement!==buscar;
  if(!manual&&(estado.vista==='ayuda'||vvAyudaActual||document.querySelector('dialog[open]')||ocupada||escribiendo||document.hidden))return;
  const y=principal.scrollTop,yc=contenido.scrollTop;
  if(manual)estado.mapa=null;
  agenda50.reiniciar();
  try{await cargar();ultimoRefresco=Date.now();pintarHora();principal.scrollTop=y;contenido.scrollTop=yc;if(manual)aviso('Listo: ves los cambios más recientes del equipo.')}
  catch(err){if(manual)aviso('No se pudo actualizar: '+(err.message||'revisa tu conexión'))}
 }
 const alVolver=()=>{if(!document.hidden&&Date.now()-ultimoRefresco>120000){ultimoRefresco=Date.now();refrescar(false)}};
 const cerrar=()=>{agenda50.detener();desconectar50();clearInterval(intervaloRefresco);document.removeEventListener('visibilitychange',alVolver);window.removeEventListener('focus',alVolver);app.remove();document.body.classList.remove('vv-tab-abierto')};
 app.cerrar30=cerrar

 // ── Datos ──
 let cargandoDatos=null
 async function cargar(){paginasWeb017.clear();
  if(cargandoDatos)return cargandoDatos
  cargandoDatos=cargarDatos().finally(()=>{cargandoDatos=null})
  return cargandoDatos
 }
 async function cargarDatos(){
  if(!contenido.hasChildNodes())contenido.replaceChildren(nodo('p','Cargando actividades y tareas…','vv-tab-vacio'));
  const mapa=new Map();
  // Coordinación general ve sus propios proyectos; la cuenta general de Volcán Vivo (admin) ve todos.
  if(auth?.rol==='admin')for(const p of auth.proyectos||[])mapa.set(p.id,{...p})
  for(const a of asignaciones)if(a.proyecto)mapa.set(a.proyecto_id,{...a.proyecto,id:a.proyecto_id});
  proyectos=[...mapa.values()].sort((a,b)=>a.nombre.localeCompare(b.nombre,'es'));
  porId=mapa
  const ids=proyectos.map(p=>p.id);
  if(!ids.length){actividades=[];tareas=[];personas=new Map();if(persona)personas.set(persona.id,persona.nombre);await cargar31(ids);pintarFiltros();pintar();return}
  const colA='id,proyecto_id,privada,titulo,descripcion,estado,fecha_inicio,fecha_fin,ubicacion,actualizado',colT='id,proyecto_id,privada,actividad_id,titulo,descripcion,estado,prioridad,asignado_a,responsables,fecha_limite,fecha_real,actualizado';
  const leer=async(tabla,col,extra,orden)=>{
   const data=[]
   for(let desde=0;;desde+=500){
    const pagina=await client.from(tabla).select(col+extra).in('proyecto_id',ids).order(orden,{ascending:true}).order('id').range(desde,desde+499)
    if(pagina.error)return pagina
    data.push(...(pagina.data||[]))
    if(!pagina.data||pagina.data.length<500)return {data}
   }
  }
  errorColores=errorConjuntas=errorTipos=''
  const [colores,ra,rt,rm,comunes,tipos]=await Promise.all([
   vvLeerColores(client,ids).catch(e=>{errorColores=e.message;return {}}),
   leer('vv_actividades_proyecto',colA,',energia,tipo,duracion_min,responsable_id','fecha_inicio'),
   leer('vv_tareas_proyecto',colT,',energia,tipo,duracion_min,pasos','fecha_limite'),
   client.from('vv_asignaciones_proyecto').select('id,detalle,persona_id,proyecto_id,rol,vence,permisos_aliada,organizacion_id,persona:vv_equipo(id,nombre,estado)').in('proyecto_id',ids).then(r=>r.error&&/vence|permisos_aliada|organizacion_id/.test(r.error.message||'')?client.from('vv_asignaciones_proyecto').select('id,detalle,persona_id,proyecto_id,rol,persona:vv_equipo(id,nombre,estado)').in('proyecto_id',ids):r)
   ,vvLeerConjuntas01100(client,ids).catch(e=>{errorConjuntas='No se pudieron leer las tareas conjuntas. '+errorPanel(e);return {disponible:false,filas:[]}})
   ,vvLeerTipos01100(client,ids).catch(e=>{errorTipos='No se pudo leer el tipo de proyecto. '+errorPanel(e);return {disponible:false,filas:[]}})
  ]);
  hayConjuntas=comunes.disponible;hayTipos=tipos.disponible
  const metadatos=new Map(tipos.filas.map(x=>[x.id,x]))
  for(const p of proyectos){
   if(vvTabColores.includes(colores[p.id]))p.color=colores[p.id]
   const meta=metadatos.get(p.id)
   if(meta){p.tipo_proyecto=meta.tipo_proyecto;p.descripcion_corta=meta.descripcion_corta}
  }
  for(const r of [ra,rt,rm])if(r.error)throw r.error;
  const recibidas=new Map((ra.data||[]).map(a=>[a.id,a]))
  actividades=(ra.data||[]).filter(a=>!a.privada||verPrivadas(a.proyecto_id))
  tareas=(rt.data||[]).filter(t=>{
   if(!porId.has(t.proyecto_id))return false
   const padre=recibidas.get(t.actividad_id)
   if(t.actividad_id&&padre?.proyecto_id!==t.proyecto_id)return false
   return !(t.privada||padre?.privada)||verPrivadas(t.proyecto_id)
  })
  tareas=vvCombinarTareas01100(tareas,comunes.filas.filter(t=>!t.privada||t.proyectos_ids.some(verPrivadas)))
  miembros=(rm.data||[]).map(vvAsignacionEquipo);
  personas=new Map(miembros.filter(m=>m.persona).map(m=>[m.persona_id,m.persona.nombre]));
  if(persona)personas.set(persona.id,persona.nombre);
  await cargar31(ids)
  if(['disponibilidad','equipo'].includes(estado.vista))await cargarDisponibilidad();
  pintarFiltros();pintar();
 }
 function pintarFiltros(){
  filtros.replaceChildren();
  for(const p of proyectos.filter(p=>!archivos31.has(p.id))){
   const l=nodo('label','','vv-tab-filtro',filtros);const c=nodo('input','','',l);c.type='checkbox';c.checked=!estado.proyectosOcultos.has(p.id);
   inicial(l,p.id);nodo('span',p.nombre,null,l);
   c.onchange=()=>{c.checked?estado.proyectosOcultos.delete(p.id):estado.proyectosOcultos.add(p.id);pintar()};

  }
 }
 const gestionables=()=>proyectos.filter(p=>puedeGestionar(p.id)&&!archivos31.has(p.id));
 // Persona de una organización aliada: solo ve lo compartido de su proyecto.
 const esAliada=auth?.rol!=='admin'&&asignaciones.length>0&&asignaciones.every(a=>a.rol==='aliada');
 const aliadaPuede=p=>esAliada&&asignaciones.some(a=>a.rol==='aliada'&&(a.permisos_aliada||[]).includes(p));
 const vistasAliada=new Set(['mio','resumen','semana','mes','dia','lista','gantt']);
 if(['enlaces','calendario','documentos','biblioteca'].some(aliadaPuede))vistasAliada.add('misproyectos');
 if(aliadaPuede('biblioteca'))vistasAliada.add('documentacion');
 if(aliadaPuede('disponibilidad'))vistasAliada.add('disponibilidad');
 // Solo coordinación (o administración) agrega enlaces y cambia el enlace del calendario; así lo exige también Supabase.
 const coordinaProyecto=id=>auth?.rol==='admin'||asignaciones.some(a=>a.proyecto_id===id&&a.rol==='coordinacion')
 const verPrivadas=id=>coordinaProyecto(id)||(!persona?.es_coordinacion_general&&real?.rol!=='general'&&asignaciones.some(a=>a.proyecto_id===id&&a.rol==='edicion'))
 const esPrivada=x=>!!(x.privada||x.actividad_id&&actividades.some(a=>a.id===x.actividad_id&&a.privada))
 const tituloInterno=x=>(esPrivada(x)?'Privada · ':'')+x.titulo
 function controlPrivado(f,p,x,actividad=false){
  const label=nodo('label','','vv-privada',f)
  const caja=nodo('input','','',label)
  caja.type='checkbox';caja.checked=!!x.privada
  nodo('span','Privada',null,label)
  const ayuda=nodo('small','',null,label)
  const ajustar=()=>{
   label.hidden=!coordinaProyecto(p.value)||!!(x.id&&!coordinaProyecto(x.proyecto_id))
   caja.disabled=label.hidden
   ayuda.textContent=caja.checked
    ?'Solo coordinación del proyecto, edición autorizada y Administración.'+(actividad?' También se ocultan sus tareas vinculadas y se excluye del calendario compartido.':'')
    :'Visible para el equipo del proyecto.'+(actividad?'':' Una actividad privada también protege sus tareas.')
  }
  caja.onchange=ajustar;p.addEventListener('change',ajustar);ajustar()
  return ()=>caja.disabled?{}:{privada:caja.checked}
 }
 const generalDocs=()=>auth?.rol==='admin'||!!persona?.es_coordinacion_general
 const esPlantilla=x=>['plantilla','formato'].includes(x.tipo)
 const archivoDrive=s=>{try{
  const u=new URL(s)
  if(u.protocol!=='https:'||!['docs.google.com','drive.google.com'].includes(u.hostname)||u.username||u.password)return ''
  return u.pathname.match(/[/](?:d|folders)[/]([A-Za-z0-9_-]+)/)?.[1]||u.searchParams.get('id')||''
 }catch{return ''}}
 const vvTabTiposEnlace={carpeta:['folder-open','Carpeta de Drive'],hoja:['chart-column','Hoja de cálculo'],documento:['file-text','Documento'],formulario:['notebook-pen','Formulario'],otro:['link','Otro enlace']};
 const vvTabSupabase=(client?.supabaseUrl||'https://ivbaydrnnjqrsljzjhkd.supabase.co').replace(/\/$/,'');
 // ── Gestión documental ──
 const puedeAprobar=()=>['admin','general'].includes(auth?.rol)||!!persona?.es_coordinacion_general||!!persona?.es_cofundador;
 const vvTabTiposDoc={plantilla:['layout-grid','Plantilla','PLA'],directriz:['map','Directriz','DIR'],politica:['files','Política','POL'],formato:['clipboard-list','Formato','FOR'],informe:['chart-column','Informe','INF'],acta:['notebook-pen','Acta','ACT'],convenio:['handshake','Convenio','CON'],otro:['file-text','Otro','DOC']};
 for(const [k,etiqueta] of vvTiposDocumento01500){if(!vvTabTiposDoc[k])vvTabTiposDoc[k]=['file-text',etiqueta,'DOC']}
 const ayudaTipoDoc={oficio:'Vincula el único Google Docs institucional ya aprobado; no se entrega como copia. Vigente lo habilita en Oficios.',presentacion:'Presentación se usa solo para diapositivas.',redes:'Diseño para redes es material digital para Instagram.',material_propio:'Solo lo creado por Volcán Vivo: cuadernillo, cuento, stickers, volante, cartel, librito o libro, en digital, impreso o ambos.'};
 function tipoDoc01500(padre,valor,porDefecto,proyecto=false){
  const tipos=vvTiposDocumento01500.filter(([k])=>k!=='oficio'||(!proyecto&&auth?.rol==='admin'));
  if(valor&&!tipos.some(([k])=>k===valor))tipos.unshift([valor,vvTabTiposDoc[valor]?.[1]||valor]);
  const sel=elegir(padre,'Tipo',tipos,valor||porDefecto);
  const ayuda=nodo('small','','vv-tab-gris',padre);
  const pintarAyuda=()=>{ayuda.textContent=ayudaTipoDoc[sel.value]||''};sel.onchange=pintarAyuda;pintarAyuda();
  return sel
 }
 const vvTabEstadosDoc={pendiente:['Pendiente de copiar','vv-doc-pendiente'],borrador:['Borrador','vv-doc-borrador'],revision:['En revisión','vv-doc-revision'],vigente:['Vigente','vv-doc-vigente'],obsoleto:['Obsoleto','vv-doc-obsoleto']};
 // Enlace de «Hacer una copia» de Google Docs, Hojas, Presentaciones y Dibujos: así nadie modifica la plantilla original.
 const enlaceCopia=url=>{const m=String(url||'').match(/^https:\/\/docs\.google\.com\/(document|spreadsheets|presentation|drawings)\/d\/([\w-]+)/);return m?'https://docs.google.com/'+m[1]+'/d/'+m[2]+'/copy':null};
 const abrir=(padre,texto,url,clase='vv-tab-cal-link')=>{const a=nodo('a',texto,clase,padre);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a};
 const faltaPaso=(r,tabla)=>r.error&&new RegExp(tabla).test(r.error.message||'');
 async function documentos(){
  titulo.textContent='Documentos del proyecto';
  estado.docTab=estado.docTab||'registro';
  if(estado.dentroProyecto)estado.docTab=estado.docTab==='biblioteca'&&!estado.soloBiblioteca?'registro':estado.docTab;
  const pest=estado.dentroProyecto?nodo('div'):nodo('div','','vv-tab-pestanas',contenido);pest.setAttribute('role','tablist');
  for(const [id,t] of (esAliada?[...(aliadaPuede('documentos')?[['registro','Documentos compartidos']]:[]),...(aliadaPuede('biblioteca')?[['biblioteca','Plantillas y directrices']]:[])]:[['registro','Documentos del proyecto'],['biblioteca','Biblioteca del colectivo']])){const b=boton(pest,t,()=>{estado.docTab=id;pintar()},'vv-tab-pestana');b.setAttribute('role','tab');b.setAttribute('aria-selected',String(estado.docTab===id))}
  if(esAliada)estado.docTab=aliadaPuede('documentos')&&(estado.docTab!=='biblioteca'||!aliadaPuede('biblioteca'))?'registro':'biblioteca';
  if(estado.docTab==='biblioteca')return biblioteca();
  const vista=nodo('section','','vv-doc-proyecto',contenido)
  const visibles=estado.dentroProyecto?proyectos.filter(p=>p.id===estado.dentroProyecto):proyectos.filter(p=>!estado.proyectosOcultos.has(p.id));
  if(!visibles.length){nodo('p','No tienes proyectos asignados todavía.','vv-tab-vacio',vista);return}
  if(!visibles.some(p=>p.id===estado.proyectoDocs))estado.proyectoDocs=visibles[0].id;
  if(estado.dentroProyecto)estado.proyectoDocs=estado.dentroProyecto;
  else{const sel=nodo('select','','vv-tab-selector',vista);sel.setAttribute('aria-label','Proyecto');for(const p of visibles){const o=nodo('option',p.nombre,null,sel);o.value=p.id}sel.value=estado.proyectoDocs;sel.onchange=()=>{estado.proyectoDocs=sel.value;pintar()}}
  const id=estado.proyectoDocs,coordina=coordinaProyecto(id)
  const propio=auth?.rol==='admin'||asignaciones.some(a=>a.proyecto_id===id&&(a.rol!=='aliada'||a.permisos_aliada?.includes('documentos')))
  if(!propio){nodo('p','Solo el equipo de este proyecto puede consultar sus documentos.',null,vista);return}
  const espera=nodo('p','Consultando documentos del proyecto…','vv-tab-gris',vista);espera.role='status'
  const r=await client.from('vv_documentos_proyecto').select('*').eq('proyecto_id',id).order('codigo');

  if(!vista.isConnected)return
  espera.remove()
  if(r.error){nodo('p','No se pudo leer el registro: '+r.error.message,'vv-tab-vacio',vista).role='alert';return}
  const hoy=vvDiaPanel(),pronto=vvTabSumar(hoy,30)
  const todosDocs=(r.data||[]).filter(d=>d.tipo!=='oficio'&&d.proyecto_id===id&&(d.confidencialidad!=='confidencial'||coordina))
  const nombreProyecto=proyectos.find(p=>p.id===id)?.nombre||'este proyecto'
  if(!coordina&&!esAliada&&estado.dentroProyecto)nodo('p','Si necesitas la plantilla de Oficios, pídela a la coordinación de este proyecto o a Administración.','vv-tab-gris',vista);
  if(coordina&&!esAliada&&!estado.soloRevision&&!estado.docsEnTrabajo){
   try{
    const plantilla=await client.rpc('vv_oficio_plantilla_01500',{p_proyecto:id});
    if(plantilla.error&&!['PGRST202','42883'].includes(plantilla.error.code))throw plantilla.error;
    const enlace=vvOficioDocs01500(plantilla.data?.url);
    if(enlace)todosDocs.unshift({codigo:'VV-OFI',titulo:'Plantilla institucional de oficios',tipo:'oficio',version:plantilla.data.version,estado:'vigente',url:enlace.base,unicaOficios:true,notas:'Un solo Docs; los oficios individuales se registran en Controles. Quien tenga acceso al archivo en Drive puede ver todas sus pestañas.'});
   }catch(e){nodo('p','No se pudo consultar la plantilla de Oficios: '+errorPanel(e),'err28',vista).role='alert'}
  }
  if(!vista.isConnected)return
  const enTrabajo=estado.docsEnTrabajo&&coordina,soloRevision=estado.soloRevision&&coordina
  const vigentes=todosDocs.filter(d=>d.estado==='vigente')
  const revisiones=todosDocs.filter(d=>vvDocumentoPorRevisar(d,vvTabIso(pronto)))
  const docs=soloRevision?revisiones:enTrabajo?todosDocs.filter(d=>d.estado!=='vigente'):vigentes
  const mostrarPreparacion=()=>{estado.docsEnTrabajo=!enTrabajo;pintar()}
  if(coordina&&!soloRevision&&(enTrabajo||todosDocs.some(d=>d.estado!=='vigente')))boton(vista,enTrabajo?'Ver lista maestra aprobada':'Ver documentos en preparación o archivados',mostrarPreparacion,'vv-tab-subvista')
  if(soloRevision)boton(vista,'Viendo documentos por revisar · Ver todos',()=>{estado.soloRevision=false;pintar()},'vv-tab-subvista')
  nodo('p','Cifras de '+nombreProyecto+'. Las revisiones incluyen documentos en revisión, vencidos o con fecha en los próximos 30 días.','vv-tab-gris',vista)
  const rb=await client.from('vv_biblioteca_documentos').select('*').eq('activo',true).in('tipo',['plantilla','formato']).order('orden').order('titulo');
  if(!vista.isConnected)return
  const plantillas=rb.error?[]:(rb.data||[]).filter(esPlantilla);
  for(const d of docs)d.origen=plantillas.find(x=>x.id===(d.plantilla_id||d.origen_id))
  // Un estado por plantilla enlazada; contador y tarjetas usan la misma copia válida.
  const usoPlantillas=new Map(plantillas.map(x=>{
   const usos=todosDocs.filter(d=>(d.plantilla_id||d.origen_id)===x.id&&d.estado!=='obsoleto')
   const copia=usos.find(d=>d.estado!=='pendiente'&&archivoDrive(d.url)&&archivoDrive(d.url)!==archivoDrive(x.url))
   return [x.id,{copia,uso:copia||usos[0]}]
  }))
  if(rb.error)nodo('p','No se pudieron consultar las plantillas. '+errorPanel(rb.error),null,vista).role='alert'
  const cifras=nodo('div','','vv-tab-cifras',vista);
  const pendientes=[...usoPlantillas.values()].filter(x=>x.uso&&!x.copia).length
  for(const [n,t,c] of [[vigentes.length,'vigentes','lima'],[todosDocs.filter(d=>['borrador','revision'].includes(d.estado)).length,'en trabajo','lavanda'],...(!rb.error?[[pendientes,pendientes===1?'plantilla por copiar':'plantillas por copiar','azul']]:[]),[revisiones.length,'por revisar','durazno']]){const k=nodo('div','','vv-tab-cifra vv-tab-'+c,cifras);nodo('strong',String(n),null,k);nodo('span',t,null,k)}
  if(!docs.length){
   const mensaje=nodo('div','','vv-tab-caja vv-doc-vacio',vista);mensaje.role='status'
   const hayPreparacion=todosDocs.some(d=>d.estado!=='vigente'&&d.estado!=='obsoleto')
   nodo('h3',soloRevision?'No hay documentos por revisar en este proyecto.':enTrabajo?'No hay documentos en preparación o archivados.':hayPreparacion?'Este proyecto todavía no tiene documentos aprobados.':'Este proyecto todavía no tiene documentos publicados.',null,mensaje)
   nodo('p',coordina?(soloRevision?'Usa «Ver todos» para consultar la lista aprobada.':enTrabajo?'Vuelve a la lista aprobada o agrega un documento.':hayPreparacion?'Puedes revisar los documentos en preparación o agregar uno nuevo.':'Agrega el enlace de un documento de Drive para empezar.'):'Si necesitas un documento, solicítalo a la coordinación de este proyecto.','vv-tab-gris',mensaje)
  }
  const barra=nodo('div','','vv-tab-acciones vv-doc-barra',vista);
  if(coordina&&!soloRevision)boton(barra,'Agregar documento',()=>formularioDocumento(id),'vv-tab-primario');
  if(docs.length)boton(barra,'⤓ Descargar registro (.csv)',()=>{
   const filas=[['Código','Título','Tipo','Versión','Estado','Responsable','Revisar el','Enlace','Notas']].concat(docs.map(d=>[d.codigo,d.titulo,vvTabTiposDoc[d.tipo]?.[1],d.version,vvTabEstadosDoc[d.estado]?.[0],personas.get(d.responsable_id)||'',d.revisar_el||'',d.url||'',d.notas||'']));
   const csv='﻿'+filas.map(f=>f.map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(',')).join('\r\n');
   const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));a.download='registro-maestro-'+(proyectos.find(p=>p.id===id)?.slug||'proyecto')+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)},'vv-tab-secundario');
  if(docs.length){
  const caja=nodo('div','','vv-tab-tabla-caja',vista);const t=nodo('table','','vv-tab-tabla',caja);
  const cab=nodo('tr','','',nodo('thead','','',t));for(const h of ['Código','Documento','Tipo','Versión','Estado','Responsable','Revisar',''])nodo('th',h,null,cab);
  const cuerpo=nodo('tbody','','',t);
  for(const d of docs){
   const tr=nodo('tr','','',cuerpo);if(d.estado==='obsoleto')tr.className='vv-doc-fila-obsoleta';
   nodo('td',d.codigo,'vv-doc-codigo',tr);
   const td=nodo('td','','',tr);if(d.url)abrir(td,d.titulo,d.url,'vv-doc-titulo');else nodo('span',d.titulo,'vv-doc-titulo',td);if(d.aliadas&&!esAliada)nodo('small','🤝 Compartido con aliadas','vv-doc-nota',td);if(d.confidencialidad)nodo('small',({colectivo:'General del colectivo',proyecto:'Solo equipo del proyecto',coordinacion_general:'Solo Coordinación General'})[d.confidencialidad]||'','vv-doc-nota',td);if(d.notas)nodo('small',d.notas,'vv-doc-nota',td);
   {const [i,l]=vvTabTiposDoc[d.tipo]||vvTabTiposDoc.otro;vvRotularIcono(nodo('td','',null,tr),l,i)}
   nodo('td',d.version,null,tr);
   nodo('td','','',tr).append(nodo('span',(vvTabEstadosDoc[d.estado]||['—'])[0],'vv-doc-estado '+((vvTabEstadosDoc[d.estado]||[])[1]||'')));
   nodo('td',personas.get(d.responsable_id)||'—',null,tr);
   const rv=nodo('td',d.revisar_el?vvTabCorta(vvTabFecha(d.revisar_el)):'—',null,tr);if(d.revisar_el&&vvTabFecha(d.revisar_el)<=pronto&&d.estado!=='obsoleto')rv.className='vv-tab-atrasada';
   const acc=nodo('td','','vv-doc-acciones',tr);
   abrirComentarios02100(acc,proyectos.find(p=>p.id===id),'documento',d.id);
   if(d.estado==='pendiente'){const c=enlaceCopia(d.origen?.url);if(c)abrir(acc,'⧉ Hacer mi copia',c,'vv-tab-chip');else if(d.origen?.url)abrir(acc,'Abrir plantilla',d.origen.url,'vv-tab-chip')}
   if(coordina&&!d.unicaOficios)boton(acc,d.estado==='pendiente'?'Pegar enlace':'Editar',()=>formularioDocumento(id,d),'vv-tab-chip');
  }
  }
  if(rb.error)return
  // Plantillas generales disponibles en este proyecto, con palomita si ya se usa.
  const sec=nodo('article','','vv-tab-caja',vista);sec.style.marginTop='16px';
  nodo('h2','Plantillas y directrices del colectivo',null,sec);
  nodo('p','Son las generales de Volcán Vivo. La palomita marca las que este proyecto ya está usando, con el enlace a su copia. Los documentos propios de este proyecto solo los ve su equipo.','vv-tab-gris',sec);
  const buscador=campo(sec,'Buscar plantilla','search','');buscador.placeholder='Escribe parte del nombre';
  const lista=nodo('div','','vv-tab-biblioteca',sec);
  const pintarPlantillas=()=>{
   lista.replaceChildren();
   const q=buscador.value.trim().toLowerCase();
   const visibles=plantillas.filter(x=>!q||x.titulo.toLowerCase().includes(q));
   if(!visibles.length){nodo('p','No hay plantillas con ese nombre.','vv-tab-vacio',lista);return}
   for(const x of visibles){
    const {uso,copia}=usoPlantillas.get(x.id)
    const c=nodo('article','','vv-tab-caja vv-doc-ficha',lista);
    {const [i,l]=vvTabTiposDoc[x.tipo]||vvTabTiposDoc.otro;vvRotularIcono(nodo('div','','vv-tab-gris',c),l+' · versión '+x.version,i)}
    nodo('h3',x.titulo,null,c);if(x.descripcion)nodo('p',x.descripcion,null,c);
    if(copia){nodo('p','✓ Ya la está usando este proyecto','vv-doc-estado vv-doc-vigente',c);abrir(c,'Abrir copia del proyecto ↗',uso.url)}
    else if(uso)nodo('p','○ Pendiente de copiar y guardar el enlace','vv-doc-estado vv-doc-pendiente',c);
    else nodo('p','○ Todavía no la usa este proyecto','vv-tab-gris',c);
    const acc=nodo('div','','vv-tab-acciones',c);
    const cp=enlaceCopia(x.url);
    if(cp&&['plantilla','formato'].includes(x.tipo))abrir(acc,'⧉ Hacer una copia',cp,'vv-tab-chip');else if(archivoDrive(x.url))abrir(acc,'Abrir original',x.url,'vv-tab-chip');else nodo('p','El enlace de la plantilla no está disponible.','vv-tab-gris',c);
    if(coordina)boton(acc,copia?'Cambiar enlace de la copia':'Usar plantilla y guardar enlace',()=>formularioUsoPlantilla(id,x,uso||{}),'vv-tab-chip');
   }
  };
  buscador.oninput=pintarPlantillas;pintarPlantillas();
 }
 function formularioUsoPlantilla(proyectoId,plantilla,doc={}){
  const d=ventana('Usar plantilla en este proyecto');
  const f=nodo('form','','vv-tab-form',d);
  nodo('p','«'+plantilla.titulo+'». Primero haz tu copia en Drive con «Hacer una copia», guárdala en la carpeta del proyecto y pega aquí el enlace de esa copia. Así queda la palomita y el control en el panel. El archivo sigue en Drive.','vv-tab-gris',f);
  const cp=enlaceCopia(plantilla.url);if(cp)abrir(f,'⧉ Hacer una copia en Drive ↗',cp);
  const u=campo(f,'Enlace de la copia del proyecto (https://…)','url',doc.url||'');u.required=true;u.placeholder='https://docs.google.com/…';
  const msg=nodo('p','','',f);msg.role='status';
  const acc=nodo('div','','vv-tab-acciones',f);boton(acc,'Cancelar',()=>d.close(),'vv-tab-subvista');
  const g=nodo('button','Guardar enlace y marcar en uso','vv-tab-primario',acc);g.type='submit';
  f.onsubmit=async e=>{e.preventDefault();const url=u.value.trim();
   if(!archivoDrive(url)||archivoDrive(url)===archivoDrive(plantilla.url)){
    msg.textContent='Pega el enlace de una copia distinta al original en Google Drive.';return
   }
   g.disabled=true;msg.textContent='Guardando…';
   const datos={estado:'vigente',url,plantilla_id:plantilla.id,...(doc.id?{}:{titulo:plantilla.titulo,tipo:plantilla.tipo,version:plantilla.version,confidencialidad:'interno'})}
   try{
    const tabla=client.from('vv_documentos_proyecto')
    const q=doc.id?tabla.update(datos).eq('id',doc.id).eq('proyecto_id',proyectoId):tabla.insert({...datos,proyecto_id:proyectoId})
    const r=await enviar33(q.select('id,proyecto_id,plantilla_id,url'))
    if(r.error)throw r.error
    if(r.data?.url!==url||r.data.plantilla_id!==plantilla.id||r.data.proyecto_id!==proyectoId)throw Error('No se confirmó el enlace de la copia.')
   }catch(e){msg.textContent=errorPanel(e);return}finally{g.disabled=false}










   d.close();aviso('✓ Plantilla en uso en este proyecto. Enlace guardado.');pintar()};
 }
 function formularioDocumento(proyectoId,doc={}){
  const d=ventana(doc.id?'Editar '+doc.codigo:'Nuevo documento');
  const f=nodo('form','','vv-tab-form',d);
  const t=campo(f,'Título','text',doc.titulo);t.required=true;t.maxLength=160;
  const dos=nodo('div','','vv-tab-dos',f);
  const tp=tipoDoc01500(dos,doc.tipo,'guia',true);
  const es=elegir(dos,'Estado',Object.entries(vvTabEstadosDoc).filter(([k])=>k!=='pendiente'||doc.estado==='pendiente').map(([k,v])=>[k,v[0]]),doc.estado==='pendiente'?'borrador':(doc.estado||'borrador'));
  const tres=nodo('div','','vv-tab-tres',f);
  const v=campo(tres,'Versión','text',doc.version||'1.0');v.maxLength=20;
  const rv=campo(tres,'Revisar el','date',doc.revisar_el||'');
  const gente=[...new Set(miembros.filter(m=>m.proyecto_id===proyectoId).map(m=>m.persona_id))];
  const rs=elegir(tres,'Responsable',[['','Sin asignar'],...gente.map(pid=>[pid,personas.get(pid)||'Persona'])],doc.responsable_id||'');
  const u=campo(f,'Enlace al documento en Drive (https://…)','url',doc.url||'');u.placeholder='https://docs.google.com/…';
  const n=campo(f,'Notas (opcional)','textarea',doc.notas||'');n.maxLength=400;
  const conf=elegir(f,'Quién puede verlo',[['interno','Equipo del proyecto'],['confidencial','Solo coordinación de este proyecto']],doc.confidencialidad==='confidencial'?'confidencial':'interno');
  const alL=nodo('label','','vv-tab-mio vv-tab-check',f);const al=nodo('input','','',alL);al.type='checkbox';al.checked=!!doc.aliadas;nodo('span','Compartir con organizaciones aliadas del proyecto',null,alL);
  const visibilidad=()=>{al.disabled=conf.value==='confidencial';if(al.disabled)al.checked=false};conf.onchange=visibilidad;visibilidad()
  if(doc.codigo){const c=campo(f,'Código','text',doc.codigo);c.maxLength=16;c.dataset.codigo='1'}
  const acc=nodo('div','','vv-tab-acciones',f);const g=nodo('button','Guardar','vv-tab-primario',acc);g.type='submit';
  if(doc.id)boton(acc,'Quitar del registro',async()=>{if(!await vvPreguntarEnPagina('¿Quitar «'+doc.titulo+'» del registro? El archivo en Drive no se borra. Si solo ya no aplica, mejor márcalo como Obsoleto.','Sí, quitar','Quitar del registro'))return;const r=await client.from('vv_documentos_proyecto').delete().eq('id',doc.id);if(r.error){aviso('No se pudo quitar: '+r.error.message);return}d.close();aviso('Documento quitado del registro.');pintar()},'vv-tab-link');
  f.onsubmit=async e=>{e.preventDefault();
   const url=u.value.trim();if(url&&!/^https:\/\/\S+$/.test(url)){aviso('El enlace debe empezar con https://');return}
   if(es.value==='vigente'&&(!url||!v.value.trim())){aviso('Para la lista maestra agrega el enlace y la versión aprobada.');return}
   const datos={titulo:t.value.trim(),tipo:tp.value,estado:es.value,version:v.value.trim()||'1.0',revisar_el:rv.value||null,responsable_id:rs.value||null,url:url||null,notas:n.value.trim()||null,confidencialidad:conf.value};if(al.checked||doc.aliadas)datos.aliadas=al.checked;
   const cod=f.querySelector('[data-codigo]');if(cod)datos.codigo=cod.value.trim().toUpperCase();
   let r;g.disabled=true
   try{
    const tabla=client.from('vv_documentos_proyecto')
    const q=doc.id?tabla.update(datos).eq('id',doc.id).eq('proyecto_id',proyectoId):tabla.insert({...datos,proyecto_id:proyectoId})
    r=await enviar33(q.select('id'))
   }catch(e){aviso(errorPanel(e));return}finally{g.disabled=false}

   if(r.error){aviso('No se pudo guardar: '+(/codigo/.test(r.error.message)?'el código ya existe o no tiene el formato PV-DIR-001.':r.error.message));return}
   d.close();aviso(doc.id?'Documento actualizado.':'Documento registrado con código automático.');pintar()};
 }
 async function biblioteca(){
  const admin=generalDocs();
  nodo('p',admin?'Documentos generales y plantillas. Las copias se gestionan dentro de cada proyecto.':'Plantillas y formatos. Guarda el enlace a tu copia desde Documentos de tu proyecto.',null,contenido)
  let consulta=client.from('vv_biblioteca_documentos').select('*');if(!admin)consulta=consulta.eq('activo',true).in('tipo',['plantilla','formato']);const r=await consulta.order('orden').order('titulo')

  if(r.error){nodo('p','No se pudo leer la biblioteca: '+r.error.message,'vv-tab-vacio',contenido);return}
  if(admin){
   const barra=nodo('div','','vv-tab-acciones',contenido);
   boton(barra,'＋ Documento general',()=>formularioBiblioteca(),'vv-tab-primario');
   boton(barra,'＋ Plantilla reutilizable',()=>formularioBiblioteca({tipo:'plantilla'}),'vv-tab-subvista');
  }
  const arch=admin&&estado.docsGeneralesArchivados;
  if(admin)boton(contenido,arch?'Ver lista maestra aprobada':'Ver documentos generales archivados',()=>{estado.docsGeneralesArchivados=!arch;pintar()},'vv-tab-subvista');
  const docs=(r.data||[]).filter(x=>admin?(arch?!x.activo:x.activo):x.activo&&esPlantilla(x));
  if(!docs.length){nodo('p',admin?'La biblioteca está vacía. Agrega las plantillas y directrices que todo proyecto debe tener.':'La biblioteca todavía está vacía.','vv-tab-vacio',contenido);return}
  const grid=nodo('div','','vv-tab-biblioteca',contenido);
  for(const x of docs){
   const c=nodo('article','','vv-tab-caja vv-doc-ficha'+(x.activo?'':' vv-doc-archivada'),grid);
   {const [i,l]=vvTabTiposDoc[x.tipo]||vvTabTiposDoc.otro;vvRotularIcono(nodo('div','','vv-tab-gris',c),l+' · versión '+x.version,i)}
   nodo('h3',x.titulo,null,c);if(x.descripcion)nodo('p',x.descripcion,null,c);
   const ins=nodo('div','','vv-tab-insignias',c);if(x.para_nuevos)nodo('span','Para proyectos nuevos','vv-tab-insignia',ins);nodo('span',esPlantilla(x)?'Plantilla para proyectos':'Coordinación General','vv-tab-insignia',ins);if(!x.activo)nodo('span','Archivada','vv-tab-insignia',ins);if(x.vigente_desde&&vvTabFecha(x.vigente_desde))nodo('span','Desde '+vvTabCorta(vvTabFecha(x.vigente_desde)),'vv-tab-insignia',ins);
   const acc=nodo('div','','vv-tab-acciones',c);abrir(acc,'Abrir',x.url);const cp=enlaceCopia(x.url);if(cp&&['plantilla','formato'].includes(x.tipo))abrir(acc,'⧉ Hacer una copia',cp);
   if(admin)boton(acc,'Editar',()=>formularioBiblioteca(x),'vv-tab-chip');
  }
 }
 function formularioBiblioteca(x={}){
  const d=ventana(x.id?'Editar documento del colectivo':'Agregar a la biblioteca');
  const f=nodo('form','','vv-tab-form',d);
  const t=campo(f,'Título','text',x.titulo);t.required=true;t.maxLength=120;
  const dos=nodo('div','','vv-tab-dos',f);
  const tp=tipoDoc01500(dos,x.tipo,'guia');
  const v=campo(dos,'Versión','text',x.version||'1.0');v.maxLength=20;
  const u=campo(f,'Enlace en Drive (https://…)','url',x.url||'');u.required=true;
  const de=campo(f,'Para qué sirve (opcional)','textarea',x.descripcion||'');de.maxLength=400;
  nodo('p','Las plantillas y formatos activos se comparten con los proyectos. Los demás documentos son de Coordinación General.',null,f)
  const pnL=nodo('label','','vv-tab-mio vv-tab-check',f);const pn=nodo('input','','',pnL);pn.type='checkbox';pn.checked=!!x.para_nuevos;nodo('span','Entregar a cada proyecto nuevo',null,pnL);
  const acL=nodo('label','','vv-tab-mio vv-tab-check',f);const ac=nodo('input','','',acL);ac.type='checkbox';ac.checked=x.activo!==false;nodo('span','Vigente (si la desmarcas, se archiva y deja de entregarse)',null,acL);
  const ayudaPlantilla=nodo('p','','vv-tab-cuidados',f);
  const ajustarOficio=()=>{const oficio=tp.value==='oficio';pn.disabled=oficio;if(oficio)pn.checked=false;
   ayudaPlantilla.textContent=oficio?'Vincula el Docs institucional existente. No se copia ni cambia el acceso de Drive; las pestañas no tienen permisos independientes.':'Comparte el original en Drive como «lector» con el equipo. Así cada proyecto usa «Hacer una copia» y el original no se modifica.'};
  tp.addEventListener('change',ajustarOficio);ajustarOficio();
  const acc=nodo('div','','vv-tab-acciones',f);const g=nodo('button','Guardar','vv-tab-primario',acc);g.type='submit';
  f.onsubmit=async e=>{e.preventDefault();let url=u.value.trim();if(!/^https:\/\/\S+$/.test(url)){aviso('El enlace debe empezar con https://');return}
   if(tp.value==='oficio'){
    const d=vvOficioDocs01500(url);if(!d){aviso('Usa el enlace al Docs institucional ya aprobado.');return}
    url=d.base;pn.checked=false;
   }
   const datos={titulo:t.value.trim(),tipo:tp.value,version:v.value.trim()||'1.0',url,descripcion:de.value.trim()||null,para_nuevos:pn.checked,activo:ac.checked,actualizado:new Date().toISOString()};
   if(datos.para_nuevos&&!['plantilla','formato'].includes(datos.tipo)){aviso('Para entregar automáticamente, usa Plantilla reutilizable.');return}
   if(x.id&&x.version!==datos.version)datos.vigente_desde=vvTabIso(new Date());
   let r=x.id?await client.from('vv_biblioteca_documentos').update(datos).eq('id',x.id):await client.from('vv_biblioteca_documentos').insert(datos);

   if(r.error){aviso('No se pudo guardar: '+(tp.value==='oficio'&&r.error.code==='23505'?'Ya hay un Docs institucional de Oficios vigente.':r.error.message));return}d.close();aviso('Biblioteca actualizada.');pintar()};
 }
 // ── Proyectos nuevos: solicitar, aprobar o crear directamente ──
 async function proyectosNuevos(){
  titulo.textContent='Proyectos nuevos';
  const aprobador=puedeAprobar();
  const r=await client.from('vv_solicitudes_proyecto').select('id,nombre,objetivo,fecha_inicio,fecha_fin,estado,respuesta,solicitante_id,proyecto_id,creado,solicitante:vv_equipo!vv_solicitudes_proyecto_solicitante_id_fkey(nombre)').order('creado',{ascending:false});
  if(faltaPaso(r,'vv_solicitudes_proyecto')){nodo('p','Para solicitar proyectos falta aplicar en Supabase el paso «Documentos y proyectos nuevos».','vv-tab-vacio',contenido);return}
  const sols=r.data||[];
  const fila=nodo('div','','vv-tab-fila vv-tab-fila-enlaces',contenido);
  const izq=nodo('article','','vv-tab-caja',fila);
  if(aprobador){
   nodo('h2','Crear un proyecto',null,izq);nodo('p','Como coordinación general o cofundadora, puedes crearlo directamente. Quedarás como coordinación y recibirá las plantillas y directrices del colectivo.','vv-tab-gris',izq);
   const f=nodo('form','','vv-tab-form',izq);const n=campo(f,'Nombre del proyecto','text','');n.required=true;n.maxLength=80;
   let b
   const selector=selectorColor(f,null,()=>n.value,color=>{if(b)b.disabled=!color})
   n.addEventListener('input',()=>selector.vista())
   nodo('p','El color queda fijo al crear el proyecto.','vv-tab-gris',f)
   b=vvRotularIcono(nodo('button','','vv-tab-primario',f),'Crear proyecto','plus');b.type='submit';b.disabled=true
   const nota=nodo('p','','vv-tab-gris',f);nota.setAttribute('role','status')
   const confirma=nodo('div','','vv-tab-caja',f);confirma.hidden=true
   const texto=nodo('p','',null,confirma)
   const fila30=nodo('div','','vv-tab-acciones',confirma)
   const cancelar=nodo('button','Cambiar nombre o color','vv-tab-subvista',fila30);cancelar.type='button'
   const crear=nodo('button','Confirmar creación','vv-tab-primario',fila30);crear.type='button'
   const error30=nodo('p','','err28',f);error30.setAttribute('role','alert')
   n.minLength=3
   function editarAlta(){confirma.hidden=true;b.hidden=false;n.readOnly=false;selector.bloquear(false);n.focus();nota.textContent=''}
   cancelar.onclick=()=>{editarAlta();error30.textContent=''}
   selector.cargar()
   f.onsubmit=e=>{
    e.preventDefault()
    if(n.readOnly||!selector.color)return
    const nombre=n.value.trim()
    if(nombre.length<3){nota.textContent='Escribe al menos tres caracteres.';n.focus();return}
    if(proyectos.some(p=>p.nombre.trim().localeCompare(nombre,'es',{sensitivity:'base'})===0)){nota.textContent='Ya tienes un proyecto con ese nombre. Revisa Mis proyectos.';n.focus();return}
    n.readOnly=true;selector.bloquear(true);b.hidden=true;nota.textContent='';error30.textContent=''
    texto.textContent='¿Crear «'+nombre+'» con el color '+vvNombresColor[vvTabColores.indexOf(selector.color)]+'? Quedarás en la coordinación del proyecto. No se publicará una página web.'
    confirma.hidden=false;crear.focus()
   }
   crear.onclick=async()=>{
    if(crear.disabled||confirma.hidden||!selector.color)return
    crear.disabled=cancelar.disabled=true;error30.textContent='';nota.textContent='Creando el proyecto…'
    let id
    try{
     const x=await client.rpc('vv_crear_proyecto_con_color',{p_nombre:n.value.trim(),p_coordina:null,p_color:selector.color})
     if(x.error||!x.data)throw x.error||new Error()
     id=x.data
    }catch(err){
     nota.textContent='';crear.disabled=cancelar.disabled=false
     error30.textContent='No se pudo confirmar la creación. '+errorPanel(err)
     if(colorOcupado(err)){editarAlta();await selector.cargar()}
     error30.scrollIntoView({block:'nearest'})
     return
    }
    nota.textContent='Proyecto creado. Actualizando tus accesos…'
    if(!app.isConnected||real!==window.__vvAccesoReal)return
    try{
     await vvAccesoEntrar(real.user)
     vvNav30.abrir('proyecto',()=>vvTablero('misproyectos',{proyecto:id}))
    }catch{
     el('heading').textContent='Proyectos nuevos'
     nota.textContent='El proyecto se creó. Recarga el panel para ver tus permisos actualizados. No lo crees otra vez.'
     aviso(nota.textContent)
    }
   }

  }else{
   nodo('h2','Solicitar un proyecto',null,izq);nodo('p','Cuéntanos la idea. Co-coordinación o una cofundadora la revisa; si se aprueba, quedas como coordinación y recibes las plantillas y directrices.','vv-tab-gris',izq);
  }
  if(!aprobador)formularioSolicitud(izq,false);
  const der=nodo('article','','vv-tab-caja',fila);
  const pendientes=sols.filter(x=>['pendiente','cambios'].includes(x.estado));
  if(aprobador){
   nodo('h2','Solicitudes por revisar',null,der);
   if(!pendientes.length)nodo('p','No hay solicitudes pendientes.','vv-tab-gris',der);
   for(const x of pendientes)tarjetaSolicitud(der,x,true);
  }
  const mias=sols.filter(x=>x.solicitante_id===persona?.id);
  nodo('h2',aprobador?'Historial':'Mis solicitudes',null,der);
  const lista=aprobador?sols.filter(x=>!['pendiente','cambios'].includes(x.estado)):mias;
  if(!lista.length)nodo('p',aprobador?'Todavía no hay solicitudes resueltas.':'Todavía no has hecho solicitudes.','vv-tab-gris',der);
  for(const x of lista)tarjetaSolicitud(der,x,false);
 }
 const vvTabEstadosSol={pendiente:['⏳ En revisión','vv-doc-revision'],cambios:['✎ Piden cambios','vv-doc-pendiente'],aprobada:['✓ Aprobada','vv-doc-vigente'],rechazada:['No aprobada','vv-doc-obsoleto']};
 function tarjetaSolicitud(padre,x,revisar){
  const c=nodo('div','','vv-tab-solicitud',padre);
  const cab=nodo('div','','vv-tab-solicitud-cab',c);nodo('strong',x.nombre,null,cab);nodo('span',vvTabEstadosSol[x.estado][0],'vv-doc-estado '+vvTabEstadosSol[x.estado][1],cab);
  nodo('small',(x.solicitante?.nombre?'De '+x.solicitante.nombre+' · ':'')+new Date(x.creado).toLocaleDateString('es-MX',{day:'2-digit',month:'2-digit',year:'numeric'})+(x.fecha_inicio?' · inicia '+vvTabCorta(vvTabFecha(x.fecha_inicio)):''),'vv-tab-gris',c);
  nodo('p',x.objetivo,null,c);
  if(x.respuesta)nodo('p','💬 '+x.respuesta,'vv-tab-cuidados',c);
  const acc=nodo('div','','vv-tab-acciones',c);
  if(revisar){
   boton(acc,'✓ Aprobar',()=>aprobarConColor(x),'vv-tab-primario');
   for(const [dec,txt] of [['cambios','Pedir cambios'],['rechazar','No aprobar']])boton(acc,txt,()=>{
    const d=ventana(txt+': '+x.nombre);const f=nodo('form','','vv-tab-form',d);const m=campo(f,'Comentario para quien lo solicitó','textarea','');m.required=true;m.minLength=5;m.maxLength=800;
    const b=nodo('button','Enviar','vv-tab-primario',f);b.type='submit';
    f.onsubmit=async e=>{e.preventDefault();const r=await client.rpc('vv_resolver_solicitud',{p_id:x.id,p_decision:dec,p_respuesta:m.value.trim()});if(r.error){aviso('No se pudo guardar: '+r.error.message);return}d.close();aviso('Listo: quien lo solicitó verá tu comentario.');pintar()}},'vv-tab-secundario');
  }else if(x.estado==='cambios'&&x.solicitante_id===persona?.id){
   const det=nodo('details','','vv-tab-solicitar-otra',c);formularioSolicitud(det,false,x);
  }
 }
 function aprobarConColor(x){
  const d=ventana('Aprobar «'+x.nombre+'»')
  nodo('p','Al aprobar se crea el proyecto con un color fijo y la persona solicitante queda como coordinación. No se publica una página.','vv-tab-gris',d)
  let aprobar
  const selector=selectorColor(d,null,x.nombre,color=>{if(aprobar)aprobar.disabled=!color})
  const error=nodo('p','','err28',d);error.setAttribute('role','alert')
  aprobar=boton(d,'Confirmar aprobación',async()=>{
   if(!selector.color||aprobar.disabled)return
   aprobar.disabled=true;selector.bloquear(true);error.textContent='Aprobando…'
   try{
    const r=await client.rpc('vv_aprobar_solicitud_con_color',{p_id:x.id,p_color:selector.color,p_respuesta:null})
    if(r.error||!r.data)throw r.error||Error('La base no confirmó el proyecto.')
    d.close();aviso('Proyecto aprobado y creado.');pintar()
   }catch(e){
    error.textContent='No se pudo confirmar la aprobación. '+errorPanel(e)
    selector.bloquear(false);aprobar.disabled=false
    if(colorOcupado(e))await selector.cargar()
    error.scrollIntoView({block:'nearest'})
   }
  },'vv-tab-primario');aprobar.disabled=true;selector.cargar()
 }
 function formularioSolicitud(padre,plegado,x={}){
  if(plegado)nodo('summary','O registrar una solicitud para otra persona del equipo',null,padre);
  if(x.id&&padre.tagName==='DETAILS')nodo('summary','Editar y volver a enviar',null,padre);
  const f=nodo('form','','vv-tab-form',padre);
  const n=campo(f,'Nombre del proyecto','text',x.nombre||'');n.required=true;n.minLength=3;n.maxLength=80;
  const o=campo(f,'¿Qué quieren lograr, con quién y dónde?','textarea',x.objetivo||'');o.required=true;o.minLength=10;o.maxLength=1500;
  const dos=nodo('div','','vv-tab-dos',f);const i=campo(dos,'Inicio aproximado','date',x.fecha_inicio||''),fn=campo(dos,'Fin aproximado','date',x.fecha_fin||'');
  const b=nodo('button',x.id?'Volver a enviar':'Enviar solicitud','vv-tab-primario',f);b.type='submit';
  if(plegado){nodo('p','La solicitud queda a tu nombre; al aprobarla quedarás como coordinación. Luego puedes asignar a otra persona.','vv-tab-gris',f)}
  f.onsubmit=async e=>{e.preventDefault();const r=await client.rpc('vv_solicitar_proyecto',{p_nombre:n.value.trim(),p_objetivo:o.value.trim(),p_inicio:i.value||null,p_fin:fn.value||null,p_id:x.id||null});
   if(r.error){aviso('No se pudo enviar: '+r.error.message);return}aviso(x.id?'Solicitud enviada de nuevo.':'Solicitud enviada. Te avisaremos aquí cuando la revisen.');pintar()};
 }
 // Después de crear un proyecto se vuelven a leer los accesos para que aparezca en la lista.
 async function recargarAcceso(mensaje){
  try{if(typeof vvAccesoEntrar==='function'&&real?.user){cerrar();await vvAccesoEntrar(real.user);vvNav30.abrir('proyectos',()=>vvTablero('misproyectos'));setTimeout(()=>{const m=document.querySelector('#vv-tablero .vv-tab-mensaje');if(m)m.textContent=mensaje},400);return}}catch{}
  aviso(mensaje+' Si no lo ves, recarga el panel.');pintar();
 }
 // ── Organizaciones aliadas del proyecto ──
 async function logoComprimido(archivo){
  const img=await new Promise((ok,mal)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>mal(Error('No se pudo leer la imagen.'));i.src=URL.createObjectURL(archivo)});
  const lado=256,esc=Math.min(lado/img.naturalWidth,lado/img.naturalHeight,1),c=document.createElement('canvas');c.width=Math.round(img.naturalWidth*esc);c.height=Math.round(img.naturalHeight*esc);
  c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(img.src);
  const d=c.toDataURL('image/webp',.85);if(d.startsWith('data:image/webp')&&d.length<=290000)return d;
  const p=c.toDataURL('image/png');if(p.length<=290000)return p;throw Error('El logo es muy pesado. Prueba con uno más sencillo.');
 }
 const fichaOrganizacion=(padre,o)=>{const f=nodo('div','','vv-tab-org',padre);
  if(/^data:image\/(webp|png|jpeg);base64,/.test(o.logo||'')){const i=nodo('img','','',f);i.src=o.logo;i.alt='Logo de '+o.nombre}else nodo('span',(o.nombre||'?').charAt(0).toUpperCase(),'vv-tab-org-inicial',f);
  const t=nodo('span','','',f);nodo('strong',o.nombre,null,t);if(/^https:\/\//.test(o.sitio||'')){const a=nodo('a','Sitio web ↗','',t);a.href=o.sitio;a.target='_blank';a.rel='noopener noreferrer'}return f};
 const vvPermisosAliada=[
  ['equipo','Ver los nombres del equipo del proyecto',true],
  ['calendario','Ver y suscribirse al calendario del proyecto',true],
  ['enlaces','Ver las carpetas y enlaces marcados para aliadas',true],
  ['documentos','Ver los documentos marcados para aliadas',true],
  ['tareas','Recibir tareas y reportar su avance',false],
  ['disponibilidad','Marcar su disponibilidad para reuniones (coordinación la ve)',false],
  ['biblioteca','Consultar plantillas y directrices del colectivo',false]];
 const casillasPermisos=(f,marcados)=>{const fs=nodo('fieldset','','vv-tab-permisos',f);nodo('legend','Qué puede ver y hacer',null,fs);
  nodo('p','Las actividades del proyecto siempre las ve. Marca o desmarca lo demás.','vv-tab-gris',fs);
  const cajas=vvPermisosAliada.map(([id,t,def])=>{const l=nodo('label','','vv-tab-check',fs);const c=nodo('input','','',l);c.type='checkbox';c.value=id;c.checked=marcados?marcados.includes(id):def;nodo('span',t,null,l);return c});
  return ()=>cajas.filter(c=>c.checked).map(c=>c.value)};
 const resumenPermisos=ps=>{const n=(ps||[]).length;return n?n+(n===1?' permiso':' permisos'):'Solo actividades'};
 async function pintarOrganizaciones(proyectoId,gestiona){
  const caja=nodo('article','','vv-tab-caja vv-tab-orgs',contenido);nodo('h2','Organizaciones aliadas',null,caja);
  const r=await client.from('vv_proyecto_organizaciones').select('organizacion:vv_organizaciones(id,nombre,logo,sitio)').eq('proyecto_id',proyectoId);
  if(faltaPaso(r,'vv_proyecto_organizaciones')){caja.remove();return}
  const orgs=(r.data||[]).map(x=>x.organizacion).filter(Boolean);
  if(!orgs.length)nodo('p',gestiona?'Este proyecto todavía no tiene organizaciones aliadas. Agrega una para darle acceso temporal a su equipo.':'Este proyecto no tiene organizaciones aliadas.','vv-tab-gris',caja);
  const lista=nodo('div','','vv-tab-orgs-lista',caja);for(const o of orgs)fichaOrganizacion(lista,o);
  if(!gestiona||esAliada)return;
  const aliadas=miembros.filter(m=>m.proyecto_id===proyectoId&&m.rol==='aliada');
  nodo('h3','Personas con acceso de colaboración',null,caja);
  if(!aliadas.length)nodo('p','Nadie de una organización aliada tiene acceso todavía.','vv-tab-gris',caja);
  const hoy=vvHoyPanel();
  for(const m of aliadas){const f=nodo('div','','vv-tab-recurso',caja);const o=orgs.find(x=>x.id===m.organizacion_id);
   const t=nodo('span','','',f);nodo('strong',m.persona?.nombre||'Persona',null,t);nodo('small',(o?o.nombre+' · ':'')+resumenPermisos(m.permisos_aliada)+' · hasta el '+(m.vence?vvTabCorta(vvTabFecha(m.vence)):'—'),null,t);
   if(m.vence&&m.vence<hoy)nodo('em','Acceso vencido','vv-tab-insignia',f);
   boton(f,'Cambiar acceso',()=>{const d=ventana('Acceso de '+(m.persona?.nombre||'la persona'));const fm=nodo('form','','vv-tab-form',d);
    const leer=casillasPermisos(fm,m.permisos_aliada||[]);const v=campo(fm,'Acceso hasta','date',m.vence||vvTabIso(vvTabSumar(new Date(),90)));v.required=true;
    const b=nodo('button','Guardar','vv-tab-primario',fm);b.type='submit';
    fm.onsubmit=async e=>{e.preventDefault();const x=await client.rpc('vv_actualizar_aliada',{p_proyecto:proyectoId,p_persona:m.persona_id,p_permisos:leer(),p_vence:v.value});if(x.error){aviso('No se pudo guardar: '+x.error.message);return}d.close();aviso('Acceso actualizado.');await cargar()}},'vv-tab-chip');
   boton(f,'Quitar acceso',async()=>{if(!await vvPreguntarEnPagina('¿Quitar el acceso de '+(m.persona?.nombre||'esta persona')+' a este proyecto?','Sí, quitar acceso','Quitar acceso'))return;const x=await client.rpc('vv_quitar_aliada',{p_proyecto:proyectoId,p_persona:m.persona_id});if(x.error){aviso('No se pudo quitar: '+x.error.message);return}aviso('Acceso quitado.');await cargar()},'vv-tab-chip')}
  const acc=nodo('div','','vv-tab-acciones',caja);
  boton(acc,'＋ Organización',()=>{
   const d=ventana('Agregar organización aliada');const f=nodo('form','','vv-tab-form',d);
   const n=campo(f,'Nombre de la organización','text','');n.required=true;n.maxLength=120;
   const w=campo(f,'Sitio web (opcional, https://…)','url','');
   const lL=nodo('label','Logo (opcional)','vv-tab-campo',f);const l=nodo('input','','',lL);l.type='file';l.accept='image/*';
   nodo('p','El logo se reduce a 256 píxeles. Solo se ve dentro del panel, en este proyecto.','vv-tab-gris',f);
   const b=nodo('button','Guardar','vv-tab-primario',f);b.type='submit';
   f.onsubmit=async e=>{e.preventDefault();try{
    const sitio=w.value.trim();if(sitio&&!/^https:\/\/\S+$/.test(sitio)){aviso('El sitio debe empezar con https://');return}
    const logo=l.files?.[0]?await logoComprimido(l.files[0]):null;
    const r1=await client.from('vv_organizaciones').insert({nombre:n.value.trim(),sitio:sitio||null,logo}).select('id').single();if(r1.error)throw r1.error;
    const r2=await client.from('vv_proyecto_organizaciones').insert({proyecto_id:proyectoId,organizacion_id:r1.data.id});if(r2.error)throw r2.error;
    d.close();aviso('Organización agregada al proyecto.');pintar()}catch(err){aviso('No se pudo guardar: '+(err.message||'intenta de nuevo'))}};
  },'vv-tab-secundario');
  if(orgs.length)boton(acc,'＋ Dar acceso a una persona',()=>{
   const d=ventana('Acceso de colaboración');const f=nodo('form','','vv-tab-form',d);
   const og=elegir(f,'Organización',orgs.map(o=>[o.id,o.nombre]),orgs[0].id);
   const n=campo(f,'Nombre','text','');n.required=true;const c=campo(f,'Correo','email','');c.required=true;
   const leer=casillasPermisos(f,null);
   const v=campo(f,'Acceso hasta','date',vvTabIso(vvTabSumar(new Date(),90)));v.required=true;v.min=vvTabIso(new Date());
   nodo('p','Nunca verá la disponibilidad ni los cuidados del equipo, lo de coordinación ni otros proyectos. Después, quien administra el panel le crea la cuenta con este correo.','vv-tab-cuidados',f);
   const b=nodo('button','Dar acceso','vv-tab-primario',f);b.type='submit';
   f.onsubmit=async e=>{e.preventDefault();const r=await client.rpc('vv_registrar_aliada',{p_proyecto:proyectoId,p_organizacion:og.value,p_nombre:n.value.trim(),p_correo:c.value.trim(),p_permisos:leer(),p_vence:v.value});
    if(r.error){aviso('No se pudo dar acceso: '+r.error.message);return}d.close();aviso('Listo. Pide a quien administra el panel que cree la cuenta con ese correo y corra «Vincular cuentas».');await cargar()};
  },'vv-tab-secundario');
 }
 // ── Carpetas y calendario de cada proyecto ──
 // ── Mis proyectos: una tarjeta por proyecto; al abrir uno, todo lo suyo queda junto en pestañas ──
 const misIds=()=>new Set(asignaciones.map(a=>a.proyecto_id));
 const fechaCorta=f=>f?new Date(f+'T12:00:00').toLocaleDateString('es-MX',{day:'2-digit',month:'2-digit',year:'numeric'}):'';
 async function documentacion(){
  estado.dentroProyecto=null;estado.proyectoAbierto=null;estado.soloBiblioteca=true;
  if(estado.docVista!=='documentacion'){estado.docTab=estado.soloRevision?'registro':'biblioteca';estado.docVista='documentacion'}
  await documentos();titulo.textContent=estado.docTab==='biblioteca'?'Documentación · Biblioteca del colectivo':'Documentación';
 }
 async function misproyectos(){
  estado.dentroProyecto=null;estado.soloBiblioteca=false;
  const abierto=estado.proyectoAbierto;
  if(abierto==='__biblioteca'){volver('Biblioteca del colectivo');estado.docTab='biblioteca';estado.soloBiblioteca=true;await documentos();titulo.textContent='Biblioteca del colectivo';return}
  if(abierto==='__nuevos'){volver('Proyectos nuevos');await proyectosNuevos();return}
  const p=abierto&&proyectos.find(x=>x.id===abierto);
  if(p)return abrirProyecto(p);
  estado.proyectoAbierto=null;titulo.textContent='Mis proyectos';
  nodo('p','Abre la tarjeta de un proyecto para consultar sus tareas, próximas actividades y documentos.','vv-tab-gris',contenido)
  const mios=misIds(),propios=auth?.rol==='admin'?proyectos:proyectos.filter(x=>mios.has(x.id));
  const tarjetas=(lista,padre)=>{const g=nodo('div','','vv-tab-proyectos',padre);for(const x of lista){
   const ab=tareas.filter(t=>vvEnProyecto01100(t,x.id)&&['pendiente','aceptada','en_curso'].includes(t.estado)).length,bl=tareas.filter(t=>vvEnProyecto01100(t,x.id)&&t.estado==='bloqueada').length;
   const prox=vvProximas(actividades.filter(a=>a.proyecto_id===x.id))[0];
   const b=vvAyudaMarca(nodo('button','','vv-tab-proyecto-tarjeta',g),'proyecto');b.type='button';b.onclick=()=>{estado.proyectoAbierto=x.id;estado.pestanaProyecto=archivos31.has(x.id)?'memoria':'avance';pintar()};
   const cab=nodo('span','','vv-tab-proyecto-cab',b);inicial(cab,x.id);nodo('strong',x.nombre,null,cab);
   if(x.descripcion_corta)nodo('span',x.descripcion_corta,'vv-descripcion-proceso',b)
   nodo('span','Avance · '+vvAvancePanel(tareas.filter(t=>vvEnProyecto01100(t,x.id))),null,b).title=vvCalculoAvance
   if(coordinaProyecto(x.id))nodo('span','Coordinas','vv-tab-etiqueta',b);
   nodo('span',(ab===1?'1 tarea abierta':ab+' tareas abiertas')+(bl?' · '+bl+(bl===1?' bloqueada':' bloqueadas'):''),'vv-tab-gris',b);
   nodo('span',prox?'Próxima: '+tituloInterno(prox)+' · '+fechaCorta(prox.fecha_inicio):'Sin actividades próximas','vv-tab-gris',b);
  }};
  let activos=propios.filter(p=>p.activo!==false&&!archivos31.has(p.id));const cerrados=propios.filter(p=>archivos31.has(p.id))
  if(estado.soloSinEquipo&&auth?.rol==='admin'){
   const vigentes=new Set(miembros.filter(a=>a.persona?.estado==='activo'&&(!a.vence||a.vence>=vvHoyPanel())).map(a=>a.proyecto_id))
   activos=activos.filter(p=>!vigentes.has(p.id))
   boton(contenido,'Viendo proyectos sin equipo · Ver todos',()=>{estado.soloSinEquipo=false;pintar()},'vv-tab-subvista')
  }
  if(activos.length)tarjetas(activos,contenido);else nodo('p','No tienes proyectos abiertos.','vv-tab-vacio',contenido)
  if(cerrados.length){const caja=nodo('details','','archivo31',contenido);caja.open=!!opciones.archivo;nodo('summary','Proyectos cerrados · '+cerrados.length,null,caja);tarjetas(cerrados,caja)}
  if(!esAliada||aliadaPuede('biblioteca')){
   const extra=nodo('div','','vv-tab-proyectos vv-tab-proyectos-extra',contenido);
   const acceso=(texto,ayuda,id,cont,icono)=>{const b=nodo('button','','vv-tab-proyecto-tarjeta vv-tab-proyecto-acceso',extra);b.type='button';const c=nodo('span','','vv-tab-proyecto-cab',b);vvRotularIcono(nodo('strong',texto,null,c),texto,icono);if(cont){const n=nodo('span',String(cont),'vv-tab-contador',c);n.setAttribute('aria-label',cont+' solicitudes por revisar')}nodo('span',ayuda,'vv-tab-gris',b);b.onclick=()=>{estado.proyectoAbierto=id;pintar()}};
   acceso('Biblioteca del colectivo','Plantillas y directrices para todos los proyectos.','__biblioteca',0,'files');
   if(!esAliada)acceso('Proyectos nuevos',puedeAprobar()?'Crea un proyecto o revisa las solicitudes.':'Propón un proyecto nuevo al colectivo.','__nuevos',estado.solicitudesPendientes,'plus');
  }
 }
 function volver(texto){

 }
 function webApi(p,accion,params={}){
  return client.rpc('vv_web_proyecto',{p_proyecto:p.id,p_accion:accion,...params}).then(({data,error})=>{
   if(error)throw Error(errorPanel(error));
   return data
  })
 }
 async function textosProyecto(p,pag){
  const {fecha,datos}=await webApi(p,'leer',{p_pagina:pag.id})
  if(estado.proyectoAbierto!==p.id)return
  const d=ventana('Editar página web · '+p.nombre),ediciones=[]
  nodo('p','Solo puedes cambiar los textos de este borrador. La coordinación revisará los cambios antes de publicar.','vv-tab-gris',d)
  function recorrer(c,ruta){
   if(!c||typeof c!=='object')return
   if(c.type==='textnode'&&typeof c.content==='string'&&c.content.trim()){
    const original=c.content.replaceAll('&amp;','&'),control=campo(d,'Texto '+(ediciones.length+1),'textarea',original)
    control.maxLength=8000;ediciones.push({original,control,ruta:[...ruta,'content']})
   }
   if(Array.isArray(c.components))c.components.forEach((h,i)=>recorrer(h,[...ruta,'components',i]))
  }
  datos.pages?.forEach((q,i)=>q.frames?.forEach((f,j)=>recorrer(f.component,['pages',i,'frames',j,'component'])))
  const mensaje=nodo('p','','vv-tab-gris',d);mensaje.setAttribute('role','status')
  if(!ediciones.length){mensaje.textContent='Esta página todavía no tiene bloques de texto editables.';return}
  boton(d,'Guardar borrador',async()=>{
   const cambios=ediciones.filter(e=>e.original!==e.control.value).map(e=>({ruta:e.ruta,texto:e.control.value}))
   if(!cambios.length){mensaje.textContent='No hay cambios.';return}
   if(cambios.some(c=>/[<>]/.test(c.texto))){mensaje.textContent='Escribe texto sin los signos < y >.';return}
   try{await webApi(p,'guardar',{p_pagina:pag.id,p_fecha:fecha,p_cambios:cambios});d.close();aviso('Borrador guardado. Pendiente de revisión.');pintar()}catch(e){mensaje.textContent=e.message}
  },'vv-tab-primario')
 }
 function entrarWeb(p,pag){
  if(!coordinaProyecto(p.id))return textosProyecto(p,pag)
  vvNav30.abrir('editor-proyecto',()=>vvAccesoAbrir('Página web · '+p.nombre,()=>editorVisual({proyecto:p,pagina:pag?.id||null})))
 }
 // Botones de página web fáciles de encontrar: Editar mi página e Ir a mi página web, con su ayuda en globito.
 const paginasWeb017=new Map()
 async function botonesWeb017(p,padre){
  const jefe=coordinaProyecto(p.id)
  if(!jefe&&!asignaciones.some(a=>a.proyecto_id===p.id&&['voluntariado','colaboracion','edicion'].includes(a.rol)))return
  const fila=nodo('div','','vv-web-botones017',padre);fila.setAttribute('aria-label','Página web de '+p.nombre);fila.setAttribute('role','group')
  const antes=paginasWeb017.get(p.id);let paginas=null
  try{paginas=await webApi(p,'listar')||[];paginasWeb017.set(p.id,paginas)}catch{paginas=antes||null}
  // Si cambió si hay página, se repinta una vez para que Primeros pasos marque Ya hiciste tu página web.
  if(paginas&&(antes===undefined?paginas.length>0:(antes.length>0)!==(paginas.length>0))&&fila.isConnected){pintar();return}
  if(!fila.isConnected)return
  if(paginas&&!paginas.length&&!jefe){fila.remove();return}
  const pag=paginas?.[0]||null
  const ed=boton(fila,'Editar mi página',()=>entrarWeb(p,pag),'vv-tab-primario vv-web-editar017');vvRotularIcono(ed,'Editar mi página','pencil')
  vvGloboSiempre017(ed,pag?'Abre el borrador de la página del proyecto. Los cambios se guardan como borrador hasta publicar.':'Crea la página del proyecto desde una plantilla. Se guarda como borrador.')
  const ir=boton(fila,'Ir a mi página web',()=>{},'vv-tab-subvista vv-web-ir017');vvRotularIcono(ir,'Ir a mi página web','external-link')
  ir.setAttribute('aria-disabled','true');ir.onclick=e=>e.preventDefault()
  vvGloboSiempre017(ir,pag?'Se abre aquí cuando la página esté publicada en el sitio de Volcán Vivo.':'Primero crea la página con Editar mi página.')
 }
 async function accionesWeb(p,padre,admin=false){
  const jefe=coordinaProyecto(p.id)
  if(!jefe&&!asignaciones.some(a=>a.proyecto_id===p.id&&['voluntariado','colaboracion','edicion'].includes(a.rol)))return
  const box=nodo('div','','vv-web27',padre)
  let paginas
  try{paginas=await webApi(p,'listar');paginasWeb017.set(p.id,paginas||[])}catch(e){if(jefe){nodo('span',e.message,null,box);boton(box,'Reintentar',pintar)}return}
  if(!box.isConnected||estado.proyectoAbierto!==p.id)return
  if(!paginas.length&&!jefe){box.remove();return}
  if(admin)nodo('h2','Página web de '+p.nombre,null,box)
  if(!paginas.length){
   boton(box,'Editar mi página',()=>entrarWeb(p,null),'vv-web27-btn')
   nodo('span','Empieza con una plantilla. Se guarda como borrador.','vv-tab-gris',box)
  }
  for(const pag of paginas){
   const linea=nodo('div','','vv-web27-row',box)
   const editar=boton(linea,'Editar mi página'+(paginas.length>1?' · '+pag.titulo:''),()=>entrarWeb(p,pag),'vv-web27-btn')
   vvAyudaMarca(editar,'editar-web')
   const estadoWeb=nodo('span',jefe?'Borrador del proyecto':'Edición de textos · sin publicación','vv-tab-gris',linea)
   if(jefe)client.rpc('vv_web_revision_01300',{p_proyecto:p.id,p_pagina:pag.id,p_accion:'estado'}).then(({data,error})=>{
    if(!linea.isConnected||error||!data)return
    if(data.pendiente){estadoWeb.textContent='Publicación solicitada';if(auth?.rol==='admin')editar.textContent='Revisar borrador'}
    else if(data.publicada)estadoWeb.textContent='Versión publicada · edita un borrador aparte'
   }).catch(()=>{})
   if(!admin||!jefe)continue
   nodo('h3','Permisos de edición de textos',null,box)
   nodo('p','El permiso se limita a los textos de esta página. No permite publicar, administrar integrantes ni asignar tareas.','vv-tab-gris',box)
   const lista=miembros.filter(m=>m.proyecto_id===p.id&&['voluntariado','colaboracion','edicion'].includes(m.rol)&&(!m.vence||m.vence>=vvHoyPanel()))
   if(!lista.length)nodo('p','No hay personas elegibles en este proyecto.','vv-tab-gris',box)
   for(const m of lista){
    const nombre=personas.get(m.persona_id)||m.persona?.nombre
    if(!nombre)continue
    const row=nodo('div','','vv-web27-row',box);nodo('strong',nombre,null,row)
    const tiene=pag.accesos?.includes(m.persona_id)
    boton(row,tiene?'Retirar edición':'Dar edición de textos',async()=>{
     if(!await vvPreguntarEnPagina((tiene?'¿Retirar a ':'¿Conceder a ')+nombre+' la edición de textos de «'+pag.titulo+'» en '+p.nombre+'?',tiene?'Sí, retirar':'Sí, conceder','Edición de textos'))return
     try{await webApi(p,tiene?'retirar':'dar',{p_pagina:pag.id,p_persona:m.persona_id});aviso(tiene?'Permiso retirado.':'Edición de textos autorizada.');pintar()}catch(e){nodo('p',e.message,'err28',row).role='alert'}
    },'vv-tab-subvista')
   }
  }
 }
 function administrarProyecto(p){
  if(!coordinaProyecto(p.id))return
  // Tablero compacto: cada bloque dice el estado en una línea y ofrece su acción. Nada cambia de permisos.
  const tablero=nodo('div','','vv-admin017',contenido);tablero.setAttribute('aria-label','Administración de '+p.nombre);tablero.setAttribute('role','region')
  // Arriba la acción principal de la página web. Debajo, categorías que se desglosan: un renglón corto con el
  // estado actual y una flechita. La explicación vive en el iconito de ayuda (cursor, foco o toque).
  const web=nodo('div','','vv-admin-web017',tablero);botonesWeb017(p,web)
  const lista=nodo('div','','vv-admin-cats017',tablero)
  let nAyuda017=0
  const bloque=(titulo2,icono,clase='',ayuda='',resumen='')=>{
   const w=nodo('div','','vv-admin-cat017 '+clase,lista),d=nodo('details','','vv-admin-cat-det017',w);const sm=nodo('summary','','vv-admin-cat-sum017',d)
   const h=nodo('span',titulo2,'vv-admin-cat-tit017',sm);vvRotularIcono(h,titulo2,icono)
   const r=nodo('span',resumen,'vv-admin-cat-res017',sm)
   if(ayuda){const id='vv-ayuda017-'+(++nAyuda017);const a=nodo('button','','vv-admin-ayuda017',w);a.type='button';vvSoloIcono017(a,'Ayuda sobre '+titulo2,'circle-help');delete a.dataset.globo017;a.setAttribute('aria-expanded','false');a.setAttribute('aria-describedby',id)
    const g=nodo('span',ayuda,'vv-ayuda-globo017',w);g.id=id;g.setAttribute('role','tooltip')
    a.onclick=()=>a.setAttribute('aria-expanded',String(a.getAttribute('aria-expanded')!=='true'));a.onblur=()=>a.setAttribute('aria-expanded','false');a.onkeydown=e=>{if(e.key==='Escape')a.setAttribute('aria-expanded','false')}}
   const cuerpo=nodo('div','','vv-admin-cat-cuerpo017',d);cuerpo.resumen017=r;return cuerpo}
  const linea=(padre,texto,cls='vv-admin-dato017')=>nodo('p',texto,cls,padre)
  const integrantes=miembros.filter(x=>x.proyecto_id===p.id)
  const ts=tareas.filter(t=>vvEnProyecto01100(t,p.id)),abiertas=ts.filter(t=>['pendiente','aceptada','en_curso'].includes(t.estado))
  const pasoPendiente=pasosEstado017(p).find(x=>!x.hecho)
  const sig=bloque('Siguiente','arrow-right','vv-admin-siguiente017','Lo primero que mueve al proyecto: un paso de la guía o las tareas abiertas.',pasoPendiente?pasoPendiente.texto:abiertas.length?abiertas.length+(abiertas.length===1?' tarea abierta':' tareas abiertas'):'Sin tareas abiertas')
  const accSig=nodo('div','','vv-admin-acciones017',sig)
  if(pasoPendiente)boton(accSig,pasoPendiente.boton,pasoPendiente.fn,'vv-tab-primario')
  boton(accSig,'Crear actividad',()=>formularioActividad({proyecto_id:p.id}),'vv-tab-subvista');boton(accSig,'Asignar tarea',()=>formularioTarea({proyecto_id:p.id}),'vv-tab-subvista')
  const tipo=vvTipoProyecto01100(p)
  const est=bloque('Estado del proyecto','info','','Activo, pausado o cerrado, y si cuenta en el avance del colectivo. Solo los proyectos propios cuentan.'+(p.descripcion_corta?' Descripción: '+p.descripcion_corta:''),(archivos31.has(p.id)?'Cerrado':p.pausado?'Pausado':'Activo')+' · '+(tipo==='propio'?'cuenta en el avance':'no cuenta en el avance'))
  boton(nodo('div','','vv-admin-acciones017',est),'Cambiar tipo',()=>formularioTipoProyecto(p),'vv-tab-subvista')
  const eq=bloque('Equipo','users-round','','Integrantes y roles. Revisa la disponibilidad y los cuidados antes de repartir trabajo.',integrantes.length+(integrantes.length===1?' integrante':' integrantes'))
  const roles={coordina:'Coordinación',coordinacion:'Coordinación',voluntariado:'Voluntariado',edicion:'Edición de contenidos',colabora:'Colaboración',colaboracion:'Colaboración',aliada:'Organización aliada'}
  for(const m of integrantes){
   const row=nodo('div','','vv-web27-row vv-admin-fila017',eq)
   nodo('strong',personas.get(m.persona_id)||'Integrante',null,row);nodo('span',roles[m.rol]||m.rol,'vv-tab-gris',row)
   if(vvDetalleRol(m.detalle))nodo('span',vvDetalleRol(m.detalle),null,row)
   if(vvPuedeEditarRol(p.id,m))boton(row,'Editar rol',()=>vvEditarRol(p,m,cargar),'vv-tab-subvista')
  }
  const accEq=nodo('div','','vv-admin-acciones017',eq)
  boton(accEq,'Agregar integrante',()=>vvEditarRol(p,null,cargar),'vv-tab-subvista');boton(accEq,'Ver equipo y cuidados',()=>{estado.pestanaProyecto='cuidados';pintar()},'vv-tab-subvista')
  const lg=bloque('Logo','camera','vv-admin-logo017','Se ve en la franja del proyecto. Cualquier coordinación vigente puede cambiarlo y cada cambio queda registrado.','Consultando…');adminLogo017(lg,p,linea)
  const col=bloque('Color y permisos','droplet','vv-admin-color-cat017','El color identifica al proyecto en todo el panel. Privacidad por lote cambia quién ve varias actividades o tareas a la vez. La edición de textos de la página no permite publicar.','')
  {const r=col.resumen017;const m=document.createElement('span');m.className='vv-admin-muestra017';m.style.background=colorDe(p.id);m.setAttribute('aria-hidden','true');r.append(m,document.createTextNode('Color del proyecto'))}
  const accCol=nodo('div','','vv-admin-acciones017',col)
  if(puedeCambiarColor(p.id))vvRotularIcono(boton(accCol,'Elegir color',()=>elegirColor(p),'vv-tab-subvista'),'Elegir color','droplet')
  boton(accCol,'Privacidad por lote',()=>privacidadLote01400(p),'vv-tab-subvista')
  boton(accCol,'Carpetas y calendario',()=>{estado.pestanaProyecto='enlaces';pintar()},'vv-tab-subvista')
  accionesWeb(p,col,true)
  const ps=pasosEstado017(p),hechos=ps.filter(x=>x.hecho).length
  const pp=bloque('Primeros pasos','list-checks','vv-admin-pasos017','Guía opcional. El recordatorio desaparece al completarla; puedes retomarla aquí o desde el botón flotante.',guiaCompleta017(p.id)?'Completada':hechos+' de '+ps.length)
  pasos(p,pp,true)
 }


 function formularioTipoProyecto(p){
  if(!coordinaProyecto(p.id))return
  const d=ventana('Tipo y descripción · '+p.nombre),f=nodo('form','','vv-tab-form',d)
  const tipo=elegir(f,'Tipo de proyecto',Object.entries(vvTiposProyecto01100),vvTipoProyecto01100(p))
  const desc=campo(f,'Descripción corta (opcional)','textarea',p.descripcion_corta||'');desc.maxLength=280
  nodo('p','Solo los proyectos propios cuentan en el avance colectivo.','vv-tab-gris',f)
  const info=nodo('p',hayTipos?'':'La clasificación requiere la actualización 01100.','err28',f);info.role='alert'
  const enviar=nodo('button','Guardar clasificación','vv-tab-primario',f);enviar.type='submit';enviar.disabled=!hayTipos
  f.onsubmit=async e=>{
   e.preventDefault();if(enviar.disabled)return;enviar.disabled=true;info.textContent='Guardando…'
   try{
    const r=await client.rpc('vv_guardar_tipo_proyecto_01100',{p_proyecto:p.id,p_tipo:tipo.value,p_descripcion:desc.value.trim()})
    if(r.error||r.data!==p.id)throw r.error||Error('No se confirmó el cambio.')
    await cargar();d.close();aviso('Clasificación del proyecto guardada.')
   }catch(e){info.textContent='No se guardó la clasificación. '+errorPanel(e)}
   finally{enviar.disabled=false}
  }
 }

 async function privacidadLote01400(p){
  const d=ventana('Privacidad por lote · '+p.nombre)
  const error=nodo('p','Consultando tareas y actividades…','vv-tab-gris',d);error.role='alert'
  const rpc=async(p_op,p_filas=[],p_privada=null)=>{
   const r=await client.rpc('vv_privacidad_lote_01400',{p_proyecto:p.id,p_op,p_filas,p_privada})
   if(r.error)throw r.error
   return r.data
  }
  let rows
  try{rows=await rpc('listar');if(!Array.isArray(rows))throw Error('No se confirmó la lista.')}
  catch(e){error.textContent=e.code==='PGRST202'?'Privacidad por lote necesita la actualización 01400.':errorPanel(e);return}
  if(!d.isConnected)return
  error.textContent=''
  const editar=nodo('section','','vv-lote-privacidad',d), revisar=nodo('section','','vv-lote-privacidad',d);revisar.hidden=true
  const accion=elegir(editar,'Cambio',[['marcar','Marcar como privadas'],['quitar','Quitar marca privada']],'marcar')
  const buscar=campo(editar,'Buscar tarea o actividad','search','')
  const elegidas=new Set()
  boton(editar,'Seleccionar resultados visibles',()=>{
   const filas=visibles();for(const r of filas){if(elegidas.size>=200)break;elegidas.add(clave(r))}
   error.textContent=filas.some(r=>!elegidas.has(clave(r)))?'Se alcanzó el límite de 200 registros.':''
   pintarLista()
  },'vv-tab-subvista')
  boton(editar,'Limpiar selección',()=>{elegidas.clear();error.textContent='';pintarLista()},'vv-tab-subvista')
  const listado=nodo('div','','vv-lote-opciones',editar)
  const estado=nodo('p','','vv-tab-gris',editar);estado.role='status'
  const revisarBoton=boton(editar,'Revisar selección',previsualizar,'vv-tab-primario')
  const clave=r=>r.tipo+':'+r.id
  const esPrivada=()=>accion.value==='marcar'
  const rotulo=r=>r.tipo==='actividad'?'Actividad':'Tarea'
  const estadoFila=r=>r.privada?'Privada':r.privada_heredada?'Privada por la actividad':'Visible al equipo'
  const visibles=()=>rows.filter(r=>r.privada!==esPrivada()&&r.titulo.toLowerCase().includes(buscar.value.trim().toLowerCase()))
  const resumen=()=>{estado.textContent=elegidas.size+' seleccionadas de hasta 200';revisarBoton.disabled=elegidas.size===0}
  function pintarLista(){
   listado.replaceChildren()
   const filas=visibles()
   if(!filas.length)nodo('p','No hay registros con este filtro.',null,listado)
   for(const r of filas){
    const l=nodo('label','','',listado), c=nodo('input','','',l);c.type='checkbox';c.checked=elegidas.has(clave(r));
    nodo('span',rotulo(r)+' · '+r.titulo+' · '+estadoFila(r),null,l)
    c.onchange=()=>{
     if(c.checked&&elegidas.size>=200){c.checked=false;error.textContent='Selecciona hasta 200 registros por lote.';return}
     if(c.checked)elegidas.add(clave(r));else elegidas.delete(clave(r));error.textContent='';resumen()
    }
   }
   resumen()
  }
  async function previsualizar(){
   const privada=esPrivada(), seleccion=rows.filter(r=>elegidas.has(clave(r)))
   editar.hidden=true;revisar.hidden=false;revisar.replaceChildren();error.textContent=''
   const h=nodo('h3',(privada?'Se harán privadas: ':'Se quitará la marca privada a: ')+seleccion.length,null,revisar)
   h.tabIndex=-1;h.focus()
   const ul=nodo('ul','','vv-lote-opciones',revisar)
   for(const r of seleccion){
    let extra=''
    if(r.tipo==='actividad'&&r.tareas_sin_marca)extra=' · Puede cambiar la visibilidad de '+r.tareas_sin_marca+' tareas sin marca propia.'
    if(!privada&&r.privada_heredada)extra=' · Seguirá restringida si su actividad queda privada.'
    nodo('li',rotulo(r)+' · '+r.titulo+extra,null,ul)
   }
   const atras=boton(revisar,'Volver a la lista',()=>{revisar.hidden=true;editar.hidden=false;error.textContent='';revisarBoton.focus()},'vv-tab-subvista')
   const guardar=boton(revisar,'Guardar cambios de privacidad',async()=>{
    guardar.disabled=atras.disabled=true;error.textContent='Guardando…'
    try{
     const dato=await rpc('guardar',seleccion.map(({tipo,id,actualizado})=>({tipo,id,actualizado})),privada)
     if(dato?.cambiados!==seleccion.length)throw Error('No se confirmó el lote. Recarga antes de volver a intentarlo.')
    }catch(e){error.textContent='No se pudo guardar. '+errorPanel(e);guardar.disabled=atras.disabled=false;return}
    d.close();aviso('Privacidad actualizada en '+seleccion.length+' registros.')
    try{await cargar()}catch(e){aviso('Los cambios se guardaron, pero no se pudo recargar. '+errorPanel(e))}
   },'vv-tab-primario')
  }
  accion.onchange=()=>{elegidas.clear();pintarLista()};buscar.oninput=pintarLista;pintarLista()
 }

 async function inventario01400(p_op,p_datos={}){
  const r=await client.rpc('vv_inventario_01400',{p_op,p_datos});if(r.error)throw r.error;return r.data
 }
 async function recursos(op,d={}){
  const r=await client.rpc('vv_recursos28',{op,d});if(r.error)throw r.error;return r.data
 }
 // Primeros pasos como lista con círculos: se marcan solos cuando el panel ya puede saberlo.
 function pasosEstado017(p){
  const ir=id=>{estado.pestanaProyecto=id;pintar()}
  const integrantes=miembros.filter(x=>x.proyecto_id===p.id).length
  const conTareas=tareas.some(t=>vvEnProyecto01100(t,p.id)),conActividades=actividades.some(a=>a.proyecto_id===p.id)
  return [
   {texto:'Confirma cómo se llama el proyecto.',boton:'Cambiar nombre',hecho:null,fn:()=>{
    const d=ventana('Nombre del proyecto'),f=nodo('form','','vv-tab-form',d),n=campo(f,'Nombre','text',p.nombre);n.required=true;n.minLength=2;n.maxLength=90
    nodo('p','Se conserva la dirección web. Revisa también el título de la página pública.','vv-tab-gris',f)
    nodo('button','Guardar nombre','vv-tab-primario',f).type='submit'
    f.onsubmit=async e=>{e.preventDefault();try{await recursos('nombre',{proyecto:p.id,nombre:n.value.trim()});for(const x of [p,...asignaciones.map(a=>a.proyecto),...(auth.proyectos||[])])if(x?.id===p.id)x.nombre=n.value.trim();d.close();aviso('Nombre actualizado.');await cargar()}catch(err){aviso(err.message)}}
   }},
   {texto:'Acuerda qué hará cada persona.',boton:'Asignar personas',hecho:integrantes>1,fn:()=>vvEditarRol(p,null,cargar)},
   {texto:'Revisa la disponibilidad antes de repartir trabajo.',boton:'Equipo y cuidados',hecho:null,fn:()=>ir('cuidados')},
   {texto:'Ya hiciste tu página web',boton:'Editar mi página',hecho:paginasWeb017.has(p.id)?paginasWeb017.get(p.id).length>0:null,fn:()=>entrarWeb(p,paginasWeb017.get(p.id)?.[0]||null)},
   {texto:'Define el siguiente paso y su fecha.',boton:'Crear tarea',hecho:conTareas,fn:()=>formularioTarea({proyecto_id:p.id})},
   {texto:'Planea un encuentro o una salida.',boton:'Crear actividad',hecho:conActividades,fn:()=>formularioActividad({proyecto_id:p.id})}
  ]
 }
 function pasos(p,box,compacto=false){
  if(!compacto)nodo('h2','Primeros pasos en '+p.nombre,null,box)
  nodo('p','Una guía opcional: puedes trabajar sin terminarla.','vv-tab-gris',box)
  const ol=nodo('ol','','vv-pasos017',box)
  for(const x of pasosEstado017(p)){
   const li=nodo('li','','',ol);li.dataset.hecho=x.hecho?'si':'no'
   const marca=nodo('span','','vv-paso-marca017',li);marca.setAttribute('aria-hidden','true');if(x.hecho)marca.append(vvIconoPanel('check'))
   nodo('span',x.texto+(x.hecho?' Hecho.':''),'vv-paso-texto017',li)
   boton(li,x.boton,x.fn,'vv-tab-subvista')
  }
 }
 // Recordatorio flotante lila mientras la guía siga abierta: anillo de progreso, se puede contraer y
 // la primera vez muestra un globito. No bloquea el trabajo del proyecto.
 function bienvenida(p){
  app.querySelector('.vv-pasos-flotante017')?.remove()
  recursos('guia',{proyecto:p.id}).then(si=>{
   if(!si||estado.proyectoAbierto!==p.id||!app.isConnected)return
   const lista=pasosEstado017(p),hechos=lista.filter(x=>x.hecho).length,total=lista.length
   const clave='vv-pasos-017:'+(real?.user?.id||'')+':'+p.id
   let pref={};try{pref=JSON.parse(localStorage.getItem(clave)||'{}')}catch{}
   const guardarPref=()=>{try{localStorage.setItem(clave,JSON.stringify(pref))}catch{}}
   principal.querySelector('.vv-estrella017')?.remove();contenido.classList.add('vv-con-flotante017');const caja=nodo('div','','vv-pasos-flotante017',matchMedia('(max-width:640px)').matches?contenido:app);caja.setAttribute('role','region');caja.setAttribute('aria-label','Primeros pasos de '+p.nombre)
   caja.dataset.contraido=pref.contraido?'si':'no'
   const texto='Primeros pasos · '+hechos+' de '+total
   const abrir=boton(caja,'',()=>{
    const d=ventana('Primeros pasos en '+p.nombre);pasos(p,d,true)
    boton(d,'Cerrar guía y continuar',async()=>{try{await recursos('cerrar',{proyecto:p.id});marcarGuia017(p.id);d.close();caja.remove();estrella017(p)}catch(e){aviso(errorPanel(e))}},'vv-tab-primario')
   },'vv-pasos-abrir017')
   abrir.setAttribute('aria-label',texto+'. Abrir la guía')
   const anillo=nodo('span','','vv-pasos-anillo017',abrir);anillo.style.setProperty('--avance017',Math.round(hechos/total*100)+'%');anillo.setAttribute('aria-hidden','true')
   nodo('span',hechos+'/'+total,'vv-pasos-cifra017',anillo)
   nodo('span',texto,'vv-pasos-texto017',abrir)
   const plegar=boton(caja,'',()=>{pref.contraido=!pref.contraido;guardarPref();caja.dataset.contraido=pref.contraido?'si':'no';ajustar()},'vv-pasos-plegar017')
   const ajustar=()=>{const c=caja.dataset.contraido==='si';vvSoloIcono017(plegar,c?'Mostrar primeros pasos':'Contraer primeros pasos',c?'chevron-left':'chevron-right');abrir.dataset.globo017=texto;abrir.dataset.globoSiempre017=c?'1':''}
   ajustar()
   if(!pref.visto){
    const globo=nodo('p',matchMedia('(max-width:640px)').matches?'Tu guía, cuando quieras.':'Tu guía de primeros pasos. Ábrela cuando quieras; no es obligatoria.','vv-pasos-globo017',caja);globo.setAttribute('role','status');{const x=nodo('button','','vv-pasos-globo-cerrar017',globo);x.type='button';vvSoloIcono017(x,'Cerrar aviso de primeros pasos','x');x.onclick=e=>{e.stopPropagation();globo.remove()};const esc=e=>{if(e.key==='Escape'){globo.remove();document.removeEventListener('keydown',esc)}};document.addEventListener('keydown',esc)}
    pref.visto=true;guardarPref();setTimeout(()=>globo.remove(),8000);caja.addEventListener('click',()=>globo.remove(),{once:true})
   }
  }).catch(()=>{})
 }
 async function inventario(p){
  if(esAliada)return
  crearActividad.hidden=crearTarea.hidden=true
  if(!p)titulo.textContent='Inventario'
  const box=nodo('section','','vv-inv',contenido)
  const estados={disponible:'Disponible',prestado:'Prestado',en_uso:'En uso',reparacion:'En mantenimiento',perdido:'Perdido',baja:'Dado de baja'}
  const acciones={alta:'Registrar pieza',editar:'Editar pieza',traslado:'Cambiar resguardo o lugar',prestar:'Prestar',devuelto:'Registrar devolución',solicitar:'Solicitar',aprobado:'Aprobar',prestado:'Registrar entrega',cancelado:'Cancelar reserva'}
  const movs={clasificacion:'Clasificación',alta:'Alta',editar:'Edición',traslado:'Resguardo o lugar',prestar:'Préstamo',devuelto:'Devolución',solicitar:'Solicitud',aprobado:'Aprobación',prestado:'Entrega',cancelado:'Cancelación'}
  const espera=nodo('p','Consultando materiales…',null,box)
  let info
  try{
   if(auth?.rol!=='admin'){
    const disponible=await client.rpc('vv_inventario_disponible_01000')
    if(disponible.error)throw disponible.error
    if(disponible.data!==true)throw Error('El acceso al inventario requiere las actualizaciones 00800 y 01000.')
   }
   try{info=await inventario01400('lista')}catch(e){
    if(!['PGRST202','42883'].includes(e?.code))throw e
   }
   if(!info||!Array.isArray(info.bienes))info=await recursos('lista')
   if(info?.version!==8)throw Error('El inventario necesita la actualización 00800. Consulta a Administración.')
  }catch(e){espera.textContent=errorPanel(e);boton(box,'Intentar de nuevo',pintar,'vv-tab-secundario');return}
  if(!box.isConnected)return
  espera.remove()
  const ambitos=new Map(info.ambitos.map(x=>[x.id,x.nombre]))
  const personasInv=info.personas.map(x=>[x.id,x.nombre])
  const propios=info.ambitos.filter(x=>info.proyectos.includes(x.id))
  const inventarioPermitido=new Set(proyectos.map(x=>x.id))
  const bienes=info.bienes.filter(m=>(!m.propietario||auth?.rol==='admin'||inventarioPermitido.has(m.propietario))&&(!p||!m.propietario||m.propietario===p.id))
  const prestamoVencido=m=>m.reservas.some(x=>x.estado==='prestado'&&x.hasta&&x.hasta<info.hoy)
  const proyecto=m=>m.propietario?ambitos.get(m.propietario)||'Proyecto':'Común del colectivo'
  const estadoPieza=m=>Object.hasOwn(estados,m.estado)?estados[m.estado]:'Estado sin registrar'
  const unidades=m=>{const n=Number(m.cantidad);return Number.isSafeInteger(n)&&n>0?n:0}
  const hayDatosResguardo=info.admin||bienes.some(m=>m.gestion||m.sensible===false)
  const fecha=v=>v?vvDM28(v):'Sin fecha acordada'
  const normal=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()
  const inv=estado.inventarioFiltros??={}
  const filtros=inv[p?.id||'todos']??={}
  const encabezado=nodo('div','','vv-inv-cab',box)
  nodo('h2',p?'Materiales de '+p.nombre:'Materiales del colectivo y proyectos',null,encabezado)
  if(info.admin)boton(encabezado,'Registrar pieza',()=>formulario('alta'),'vv-tab-primario')
  const barra=nodo('div','','vv-inv-filtros',box)
  const q=campo(barra,'Buscar materiales','search',filtros.q)
  q.placeholder='Buscar material'
  q.setAttribute('aria-label','Buscar materiales');q.parentElement.classList.add('vv-inv-buscar')
  const ayudaBusca=nodo('small','Por material, persona, lugar, proyecto o estado.','vv-tab-gris',q.parentElement)
  ayudaBusca.id='vv-inv-ayuda-busqueda';q.setAttribute('aria-describedby',ayudaBusca.id)
  function filtro(clave,nombre,items){
   const opciones=[...new Map(items)].sort((a,b)=>a[1].localeCompare(b[1],'es'))
   const s=elegir(barra,nombre,[['','Todos'],...opciones],filtros[clave]||'')
   if(s.selectedIndex<0)s.value=''
   s.onchange=()=>{filtros[clave]=s.value;mostrar()}
   return s
  }
  const pr=filtro('proyecto','Proyecto',bienes.map(m=>[m.propietario||'comun',proyecto(m)]))
  const est=filtro('estado','Estado',Object.entries(estados))
  const etiquetaDisponibles=nodo('label','','vv-inv-disponibles',barra)
  const soloDisponibles=nodo('input','','',etiquetaDisponibles);soloDisponibles.type='checkbox';soloDisponibles.checked=est.value==='disponible'
  nodo('span','Solo disponibles',null,etiquetaDisponibles)
  soloDisponibles.onchange=()=>{est.value=soloDisponibles.checked?'disponible':'';est.onchange()}
  const estadoCambia=est.onchange;est.onchange=()=>{soloDisponibles.checked=est.value==='disponible';estadoCambia()}
  const quien=hayDatosResguardo&&filtro('persona','Resguardo',bienes.filter(m=>m.resguardo).map(m=>[m.resguardo,m.custodio]))
  const lugar=hayDatosResguardo&&filtro('lugar','Lugar',bienes.filter(m=>m.lugar).map(m=>[m.lugar,m.lugar]))
  if(estado.inventarioVencidos)boton(barra,'Viendo préstamos vencidos · Ver todos',()=>{estado.inventarioVencidos=false;pintar()},'vv-tab-subvista')
  q.oninput=()=>{filtros.q=q.value;mostrar()}
  const resumen=nodo('div','','vv-inv-cab',box)
  const total=nodo('strong','','',resumen);total.role='status'
  boton(resumen,'Limpiar filtros',()=>{
   for(const input of [q,pr,est,quien,lugar])if(input)input.value=''
   soloDisponibles.checked=false;
   for(const k in filtros)delete filtros[k]
   mostrar()
  },'vv-tab-subvista')
  const lista=nodo('div','','vv-inv-lista',box)
  function mostrar(){
   const term=normal(q.value)
   const visibles=bienes.filter(m=>(!estado.inventarioVencidos||prestamoVencido(m))&&(!pr.value||pr.value===(m.propietario||'comun'))&&(!est.value||est.value===m.estado)
    &&(!quien?.value||quien.value===m.resguardo)&&(!lugar?.value||lugar.value===m.lugar)
    &&(!term||normal([m.nombre,m.codigo,m.categoria,proyecto(m),m.custodio,m.lugar,estadoPieza(m)].join(' ')).includes(term)))
   const vencidos=visibles.filter(prestamoVencido).length
   // Las dos cifras cuentan unidades de los mismos registros visibles, no nombres ni filas.
   // Total: todos los estados. Disponibles: solo el subconjunto con estado explícito «disponible».
   const {piezas,disponibles}=visibles.reduce((a,m)=>{
    const n=unidades(m);a.piezas+=n
    if(m.estado==='disponible')a.disponibles+=n
    return a
   },{piezas:0,disponibles:0})
   total.textContent=piezas+(piezas===1?' pieza total':' piezas totales')+' · '+disponibles+(disponibles===1?' pieza disponible':' piezas disponibles')+(vencidos?' · '+vencidos+(vencidos===1?' registro por revisar':' registros por revisar'):'')
   lista.replaceChildren()
   if(!visibles.length)nodo('p',bienes.length?'No hay coincidencias. Prueba otros filtros.':'Aún no hay materiales en este inventario.',null,lista)
   let pos=0
   function pagina(){
    for(const m of visibles.slice(pos,pos+24))tarjeta(m)
    pos+=24
    if(pos<visibles.length){const mas=boton(lista,'Ver más piezas',()=>{mas.remove();pagina()},'vv-tab-secundario')}
   }
   pagina()
  }
  function tarjeta(m){
   const c=nodo('article','','vv-tab-caja vv-inv-pieza',lista)
   const linea=nodo('div','','vv-inv-identidad',c)
   const fichaProyecto=nodo('strong',m.propietario?proyecto(m):'Común del colectivo','vv-inv-proyecto'+(m.propietario?'':' vv-inv-comun'),linea)
   if(m.propietario)vvInicialProyecto(fichaProyecto,proyecto(m),vvColorProyecto(porId.get(m.propietario)||{id:m.propietario,nombre:proyecto(m)}))
   nodo('span',estadoPieza(m),'vv-inv-estado'+(m.estado==='disponible'?' disponible':''),linea)
   nodo('h3',m.nombre,null,c)
   nodo('p',[m.codigo,m.categoria,'Cantidad · '+unidades(m),m.condicion].filter(Boolean).join(' · '),null,c)
   if(m.gestion||m.sensible===false){
    const ficha=nodo('dl','','',c)
    for(const [k,v] of [['Resguarda',m.custodio],['Lugar',m.lugar]]){
     nodo('dt',k,null,ficha);nodo('dd',v||'Por registrar',null,ficha)
    }
   }
   if(m.gestion){
    if(m.notas)nodo('p',m.notas,null,c)
    if(/^https:\/\/(drive|docs)\.google\.com\//.test(m.enlace)){
     const a=nodo('a','Abrir foto o ficha en Drive ↗',null,c);a.href=m.enlace;a.target='_blank';a.rel='noopener noreferrer'
    }
   }
   for(const x of m.reservas){
    const r=nodo('div','','vv-inv-reserva',c)
    const fuera=x.estado==='prestado'&&x.hasta&&x.hasta<info.hoy
    const datos=[{solicitado:'Solicitud',aprobado:'Reserva aprobada',prestado:'Préstamo'}[x.estado],x.nombre,x.proyecto]
    nodo('strong',datos.filter(Boolean).join(' · '),null,r)
    nodo('p',fecha(x.desde)+' · Devolución prevista: '+fecha(x.hasta),null,r)
    if(fuera)nodo('p','La fecha de devolución ya pasó. Podemos acordar la entrega.','vv-inv-aviso',r)
    const cambio=op=>boton(r,acciones[op],()=>formulario(op,m,x),'vv-tab-subvista')
    if(m.gestion&&x.estado==='solicitado'&&x.hasta>=info.hoy)cambio('aprobado')
    if(m.gestion&&x.estado==='aprobado'&&x.desde<=info.hoy&&x.hasta>=info.hoy&&m.estado==='disponible')cambio('prestado')
    if(m.gestion&&x.estado==='prestado')cambio('devuelto')
    if((m.gestion||x.mia)&&x.estado!=='prestado')cambio('cancelado')
   }
   const opciones=nodo('div','','vv-inv-acciones',c)
   const accion=op=>boton(opciones,acciones[op],()=>formulario(op,m),'vv-tab-subvista')
   if(m.gestion&&m.estado==='disponible')accion('prestar')
   if(['disponible','prestado'].includes(m.estado)&&propios.some(x=>!m.propietario||x.id===m.propietario))vvAyudaMarca(accion('solicitar'),'solicitar')
   if(m.clasifica)boton(opciones,'Clasificar y proteger',()=>clasificarPieza(m),'vv-tab-subvista')
   if(m.gestion){
    accion('traslado')
    if(info.admin)accion('editar')
    boton(opciones,'Historial',()=>historial(m),'vv-tab-subvista')
   }
  }
  function clasificarPieza(m){
   const d=ventana('Clasificación · '+m.nombre),f=nodo('form','','vv-inv-form',d)
   const destinos=info.admin?[['','Común del colectivo'],...[...ambitos]]:[...ambitos].filter(([id])=>coordinaProyecto(id))
   const elProyecto=elegir(f,'Pertenece a',destinos,m.propietario||'')
   const elEstado=elegir(f,'Estado',Object.entries(estados).filter(([k])=>m.estado==='prestado'?k==='prestado':k!=='prestado'),m.estado)
   const etiqueta=nodo('label','','vv-lote-marca',f), sensibilidad=nodo('input','','',etiqueta);sensibilidad.type='checkbox';sensibilidad.checked=m.sensible!==false
   nodo('span','Lugar exacto y persona de resguardo sensibles',null,etiqueta)
   nodo('p','Si quitas la marca, el equipo con acceso a la pieza verá dónde está y quién la resguarda.', 'vv-tab-gris',f)
   const error=nodo('p','','vv-inv-error',f);error.role='alert'
   const guardar=nodo('button','Guardar clasificación','vv-tab-primario',f);guardar.type='submit'
   let ultima='',clave=''
   f.onsubmit=async ev=>{
    ev.preventDefault();if(guardar.disabled)return
    const datos={articulo:m.id,proyecto:elProyecto.value||null,estado:elEstado.value,sensible:sensibilidad.checked,revision:m.revision}
    const firma=JSON.stringify(datos);if(ultima!==firma){ultima=firma;clave=crypto.randomUUID()}
    guardar.disabled=true;error.textContent='Guardando…'
    try{
     if(await inventario01400('clasificar',{...datos,clave})!==m.id)throw Error('No se confirmó la clasificación.')
    }catch(e){error.textContent=errorPanel(e);guardar.disabled=false;return}
    d.close();pintar();aviso('Clasificación guardada.')
   }
  }
  async function historial(m){
   const d=ventana('Historial · '+m.nombre)
   const cuerpo=nodo('div','','vv-inv-historial',d)
   const error=nodo('p','','vv-inv-error',d);error.role='alert'
   let antes=null
   const mas=boton(d,'Ver anteriores',cargarPagina,'vv-tab-subvista')
   async function cargarPagina(){
    mas.hidden=true;error.textContent='Consultando…'
    try{
     const filas=await recursos('historial',{articulo:m.id,antes})
     error.textContent=''
     if(!filas.length)nodo('p',antes?'Fin del historial.':'Sin movimientos registrados desde la actualización.',null,cuerpo)
     for(const h of filas){
      const li=nodo('article','','',cuerpo)
      nodo('strong',movs[h.tipo]+' · '+h.firma,null,li)
      nodo('p',new Date(h.fecha).toLocaleString('es-MX',{timeZone:'America/Mexico_City',dateStyle:'short',timeStyle:'short'})+' · '+estados[h.estado],null,li)
      if(h.antes!==h.despues)nodo('p','Resguardo · '+(h.antes||'—')+' → '+(h.despues||'—'),null,li)
      if(h.origen!==h.destino)nodo('p','Lugar · '+(h.origen||'—')+' → '+(h.destino||'—'),null,li)
      if(h.recibe)nodo('p',[h.recibe,h.hasta&&fecha(h.hasta)].filter(Boolean).join(' · '),null,li)
      if(h.nota)nodo('p',h.nota,null,li)
      antes=h.revision
     }
     mas.hidden=filas.length<30
    }catch(e){error.textContent=errorPanel(e);mas.textContent='Reintentar';mas.hidden=false}
   }
   await cargarPagina()
  }

  function formulario(op,m={},x={}){
   const d=ventana(acciones[op]+(m.nombre?' · '+m.nombre:''))
   const f=nodo('form','','vv-inv-form',d)
   const inputs={}
   function dato(k,label,max,tipo='text',v=m[k]){
    const i=inputs[k]=campo(f,label,tipo,v)
    if(max)i.maxLength=max
    return i
   }
   const ficha=op==='alta'||op==='editar'
   if(ficha){
    dato('nombre','Nombre (obligatorio)',100).required=true
    inputs.nombre.minLength=2
    dato('codigo','Código (opcional)',60)
    dato('categoria','Categoría (obligatoria)',60,'text',m.categoria||'General').required=true
    const cantidad=dato('cantidad','Cantidad (obligatoria)',0,'number',m.cantidad??1)
    cantidad.min='1';cantidad.required=true
    nodo('p','El préstamo incluye el lote completo. Registra por separado las piezas que puedan salir por su cuenta.',null,f)
    inputs.proyecto=elegir(f,'Pertenece a',[['','Común del colectivo'],...[...ambitos]],m.id?m.propietario:p?.id)
    inputs.estado=elegir(f,'Estado',Object.entries(estados).filter(([k])=>m.estado==='prestado'?k==='prestado':k!=='prestado'),m.estado||'disponible')
    dato('condicion','Condición física',120)
    dato('notas','Notas internas',1200,'textarea')
    const link=dato('enlace','Foto o ficha en Drive',1500,'url')
    link.placeholder='https://drive.google.com/…'
    link.pattern='https://(drive|docs)\\.google\\.com/.+'
   }
   if(ficha||op==='traslado'){
    const opciones=[['','Por registrar'],...personasInv]
    if(m.resguardo&&!opciones.some(([id])=>id===m.resguardo))opciones.push([m.resguardo,m.custodio||'Resguardo anterior'])
    inputs.resguardo=elegir(f,'Persona que resguarda',opciones,m.resguardo)
    dato('lugar','Lugar',180)
   }
   if(op==='prestar'){
    inputs.persona=elegir(f,'Quién recibe (obligatorio)',[['','Elige a una persona'],...personasInv])
    inputs.persona.required=true
    dato('hasta','Devolución esperada (opcional)',0,'date').min=info.hoy
   }else if(op==='solicitar'){
    const destinos=propios.filter(j=>!m.propietario||m.propietario===j.id)
    inputs.proyecto=elegir(f,'Proyecto (obligatorio)',destinos.map(j=>[j.id,j.nombre]),p?.id||destinos[0]?.id)
    inputs.proyecto.required=true
    for(const [k,t] of [['desde','Desde'],['hasta','Hasta']]){
     const dia=dato(k,t+' (obligatorio)',0,'date')
     dia.required=true;dia.min=info.hoy
    }
   }else if(x.id)nodo('p',[x.nombre,x.proyecto,fecha(x.desde),fecha(x.hasta)].filter(Boolean).join(' · '),null,f)
   dato('nota','Nota del movimiento (opcional)',360,'textarea')
   const error=nodo('p','','vv-inv-error',f);error.role='alert'
   const pie=nodo('div','','vv-inv-acciones',f)
   const ok=nodo('button',acciones[op],'vv-tab-primario',pie);ok.type='submit'
   boton(pie,'Volver sin guardar',()=>d.close(),'vv-tab-subvista')
   let clave,ultimo
   f.onsubmit=async e=>{
    e.preventDefault()
    if(ok.disabled)return
    const datos={articulo:m.id,revision:m.revision,id:x.id}
    for(const [k,i] of Object.entries(inputs))datos[k]=k==='cantidad'?i.valueAsNumber:i.value.trim()||null
    const carga=JSON.stringify(datos)
    if(ultimo!==carga){clave=crypto.randomUUID();ultimo=carga}
    ok.disabled=true;f.inert=true;error.textContent='Guardando…'
    try{
     await recursos(op,{...datos,clave})
    }catch(err){
     error.textContent='No se pudo confirmar el cambio. '+errorPanel(err)
     ok.disabled=false;f.inert=false;error.scrollIntoView({block:'nearest'})
     return
    }
    d.close()
    if(box.isConnected){
     if(op==='alta')for(const k in filtros)delete filtros[k]
     pintar();aviso('Movimiento guardado.')
    }
   }
  }
  mostrar()
 }
 // El catálogo nuevo sólo está disponible después del paso 00900.
 function selectorColor(padre,proyecto,nombre,alElegir){
  const actual=proyecto?.color?.toUpperCase(),name=typeof nombre==='function'?nombre:()=>nombre
  const grupo=nodo('fieldset','','vv-selector-color',padre)
  nodo('legend','Color del proyecto',null,grupo)
  const estadoColor=nodo('p','Cargando colores…','vv-tab-gris',grupo);estadoColor.setAttribute('role','status')
  const opciones=nodo('div','','vv-paleta',grupo)
  let valor=null,guardando=false
  const vista=()=>{for(const radio of opciones.querySelectorAll('input')){const marca=radio.parentElement.querySelector('.vv-inicial');const titulo=name().trim()||'Proyecto';marca.textContent=(titulo.match(/[\p{L}\p{N}]/u)?.[0]||'•').toLocaleUpperCase('es-MX');marca.title=titulo}}
  async function cargar(){
   valor=null;alElegir(null);opciones.replaceChildren();estadoColor.textContent='Cargando colores…'
   try{
    const r=await client.rpc('vv_colores_elegibles',{p_proyecto:proyecto?.id??null})
    if(r.error)throw r.error
    if(!Array.isArray(r.data))throw Error('Tu cuenta no puede elegir un color para este proyecto.')
    const libres=new Set(r.data)
    for(const [i,color] of vvTabColores.entries()){
     const vigente=color===actual,ocupado=!libres.has(color)
     const label=nodo('label','','',opciones)
     const radio=nodo('input','','',label);radio.type='radio';radio.name='color-proyecto';radio.value=color
     radio.disabled=ocupado;radio.checked=vigente&&!ocupado
     const muestra=nodo('span','','',label);muestra.title=color
     vvInicialProyecto(muestra,name().trim()||'Proyecto',color)
     muestra.append(vvNombresColor[i]+(ocupado?' · ocupado':vigente?' · actual':''))
     radio.onchange=()=>{if(guardando||radio.disabled)return;valor=vigente?null:color;alElegir(valor)}
    }
    estadoColor.textContent=libres.size?'Elige un color disponible.':'No quedan colores disponibles para proyectos activos.'
   }catch(e){
    const necesitaPaso=['PGRST202','42883'].includes(e?.code)
    estadoColor.textContent=(necesitaPaso?'El catálogo nuevo requiere la migración 00900 aprobada. ':'No se pudo cargar el catálogo. ')+errorPanel(e)
    boton(opciones,'Volver a consultar',()=>cargar(),'vv-tab-subvista')
   }
  }
  function bloquear(si){guardando=si;grupo.disabled=si}
  return {grupo,cargar,vista,bloquear,get color(){return valor}}
 }
 const colorOcupado=e=>e?.code==='23505'&&/color.*ocupad|ocupad.*color/i.test(e.message||'')
 const puedeCambiarColor=id=>!esAliada&&(auth?.rol==='admin'||asignaciones.some(a=>a.proyecto_id===id&&a.rol==='coordinacion'&&(!a.vence||a.vence>=vvHoyPanel())))
 async function elegirColor(p){
  if(!puedeCambiarColor(p.id))return
  const d=ventana('Color de '+p.nombre)
  nodo('p','El color queda fijo hasta que coordinación del proyecto o Administración confirme un cambio. Los tonos de proyectos activos no se repiten.',null,d)
  const escoger=nodo('div','','',d),confirmacion=nodo('div','','vv-tab-caja',d);confirmacion.hidden=true
  let revisa
  const selector=selectorColor(escoger,p,p.nombre,color=>{if(revisa)revisa.disabled=!color})
  revisa=boton(escoger,'Revisar cambio',()=>{},'vv-tab-primario');revisa.disabled=true
  const avisoCambio=nodo('p','','',confirmacion),preview=nodo('div','','vv-color-equipo',confirmacion)
  const acciones=nodo('div','','vv-tab-acciones',confirmacion)
  const volverColor=boton(acciones,'Volver a elegir',volverSelector,'vv-tab-subvista')
  const guardar=boton(acciones,'Confirmar cambio',guardarColor,'vv-tab-primario')
  const msg=nodo('p','','err28',d);msg.setAttribute('role','alert')
  let ocupado=false
  function volverSelector(){
   confirmacion.hidden=true;escoger.hidden=false;revisa.focus()
  }
  revisa.onclick=()=>{
   if(!selector.color)return
   avisoCambio.textContent='El color de «'+p.nombre+'» cambiará en Inicio, calendario, Gantt, Lista, leyenda y tarjetas (incluidas Tareas por asignar e Inventario). El nombre y las tareas no cambian.'
   preview.replaceChildren();vvInicialProyecto(preview,p.nombre,selector.color);preview.append(vvNombresColor[vvTabColores.indexOf(selector.color)])
   msg.textContent='';escoger.hidden=true;confirmacion.hidden=false;volverColor.focus()
  }
  async function guardarColor(){
   const color=selector.color
   if(ocupado||!color||confirmacion.hidden||!puedeCambiarColor(p.id))return
   ocupado=true;guardar.disabled=volverColor.disabled=true
   msg.textContent='Guardando…'
   try{
    const r=await client.rpc('vv_guardar_color_proyecto',{p_proyecto:p.id,p_color:color})
    if(r.error)throw r.error
    if(r.data!==color)throw Error('No se confirmó el color. Vuelve a consultar el proyecto.')
    p.color=color
    d.close();pintarFiltros();pintar();aviso('Color guardado para '+p.nombre)
   }catch(e){
    msg.textContent='No se guardó. '+errorPanel(e)
    if(colorOcupado(e)){volverSelector();await selector.cargar()}
    msg.scrollIntoView({block:'nearest'})
   }finally{ocupado=false;guardar.disabled=volverColor.disabled=false}
  }
  await selector.cargar()
 }
 // Logo del proyecto: el mismo de su tarjeta de Inicio, solo si existe. Sin logo no se muestra nada.
 const logos017=new Map()
 function estrella017(p){
  principal.querySelector('.vv-estrella017')?.remove()
  if(!guiaCompleta017(p.id)||estado.proyectoAbierto!==p.id||app.querySelector('.vv-pasos-flotante017'))return
  const e=document.createElement('span');e.className='vv-estrella017';e.setAttribute('role','img');e.setAttribute('aria-label','Primeros pasos completados');e.dataset.globo017='Primeros pasos completados';e.dataset.globoSiempre017='1';e.tabIndex=0;e.textContent='★'
  ;titulo.after(e)
 }
 const logosPanel017=new Map(),ultimosLogo017=new Map()
 const coordinaLogo017=id=>asignaciones.some(a=>a.proyecto_id===id&&['coordinacion','coordina'].includes(a.rol))
 async function logoProyecto017(p){
  principal.querySelectorAll('.vv-logo-proyecto017,.vv-logo-vacio017').forEach(x=>x.remove());principal.querySelector('.vv-estrella017')?.remove()
  let imagen=logosPanel017.get(p.id)
  if(imagen===undefined){try{const d=(await vvLogoLeer017(client,[p.id])).get(p.id);imagen=d?.imagen||'';ultimosLogo017.set(p.id,d?.ultimo||null)}catch{imagen=''}logosPanel017.set(p.id,imagen)}
  let drive=''
  if(!imagen){try{if(!logos017.has(p.id)){const r=await client.rpc('vv_inicio_proyectos_01700',{p_proyectos:[p.id]});logos017.set(p.id,Array.isArray(r.data)?r.data.find(x=>x.id===p.id)?.logo||'':'')}drive=logos017.get(p.id)||''}catch{}}
  if(estado.proyectoAbierto!==p.id||!titulo.isConnected)return
  const fila=titulo.parentNode;estrella017(p)
  if(imagen||/^[A-Za-z0-9_-]{10,100}$/.test(drive)){
   const m=document.createElement('img');m.className='vv-logo-proyecto017';m.alt='Logo de '+p.nombre;m.width=48;m.height=48;m.decoding='async';m.referrerPolicy='no-referrer'
   m.onerror=()=>{m.remove();logoVacio017(p,fila)};m.src=imagen||'https://drive.google.com/thumbnail?sz=w96&id='+encodeURIComponent(drive);fila.append(m);return
  }
  logoVacio017(p,fila)
 }
 // Sin logo: circulito con volcancito. Solo la coordinación lo puede presionar para subir el logo.
 function logoVacio017(p,fila){
  if(coordinaLogo017(p.id)){const b=nodo('button','','vv-logo-vacio017',fila);b.type='button';b.innerHTML='<span class="vv-logo-circulo017">'+vvLogoVolcan017+'</span><span class="vv-logo-globo017" aria-hidden="true">Pon tu logo</span>';b.setAttribute('aria-label','Pon tu logo de '+p.nombre);b.onclick=()=>{if(matchMedia('(hover:none)').matches&&b.dataset.tocado!=='si'){b.dataset.tocado='si';setTimeout(()=>{b.dataset.tocado=''},2600);return}logoDialogo017(p)}}
  else{const s2=nodo('span','','vv-logo-vacio017 vv-logo-solo017',fila);s2.innerHTML='<span class="vv-logo-circulo017">'+vvLogoVolcan017+'</span>';s2.setAttribute('aria-hidden','true')}
 }
 // Bloque de Administración: lee el logo y su último cambio antes de mostrar acciones.
 async function adminLogo017(lg,p,linea){
  if(!logosPanel017.has(p.id)){try{const d=(await vvLogoLeer017(client,[p.id])).get(p.id);logosPanel017.set(p.id,d?.imagen||'');ultimosLogo017.set(p.id,d?.ultimo||null)}catch{logosPanel017.set(p.id,'')}}
  if(!lg.isConnected)return
  const tiene=!!logosPanel017.get(p.id),u=vvLogoUltimo017(ultimosLogo017.get(p.id))
  lg.resumen017.textContent=tiene?'Logo: sí':'Logo: no'
  lg.replaceChildren()
  if(u)linea(lg,u,'vv-admin-nota017')
  if(!coordinaLogo017(p.id))return
  const acc=nodo('div','','vv-admin-acciones017',lg)
  vvRotularIcono(boton(acc,tiene?'Cambiar logo':'Subir logo',()=>logoDialogo017(p),'vv-tab-subvista'),tiene?'Cambiar logo':'Subir logo','upload')
  if(tiene)vvRotularIcono(boton(acc,'Quitar logo',()=>logoDialogo017(p,'quitar'),'vv-tab-subvista'),'Quitar logo','trash-2')
 }

 // Subir, cambiar o quitar logo con vista previa en circulito antes de guardar.
 function logoDialogo017(p,modo='cambiar'){
  if(!coordinaLogo017(p.id))return
  const actual=logosPanel017.get(p.id)||''
  const d=nodo('dialog','','vv-tab-dialogo vv-logo-dialogo017',app);d.setAttribute('aria-labelledby','vv-logo-titulo017')
  const cab=nodo('header','','vv-logo-cab017',d);const h=nodo('h2',modo==='quitar'?'Quitar logo':(actual?'Cambiar logo':'Subir logo'),null,cab);h.id='vv-logo-titulo017'
  const x=nodo('button','','vv-logo-x017',cab);x.type='button';vvSoloIcono017(x,'Cerrar sin guardar','x');x.onclick=()=>d.close()
  const vista=nodo('div','','vv-logo-vista017',d);const pinta=src=>{vista.replaceChildren();if(src){const i=document.createElement('img');i.src=src;i.alt=modo==='quitar'?'Logo actual':'Vista previa del logo';vista.append(i)}else vista.innerHTML='<span class="vv-logo-circulo017">'+vvLogoVolcan017+'</span>'};pinta(modo==='quitar'?actual:actual)
  const err=nodo('p','','vv-logo-error017',d);err.setAttribute('role','alert')
  const ok=nodo('p','','vv-logo-ayuda017',d);ok.setAttribute('role','status')
  const pie=nodo('footer','','vv-logo-pie017',d)
  if(modo==='quitar'){
   ok.textContent='La franja volverá a mostrar el volcancito. El cambio queda registrado.'
   boton(pie,'Cancelar',()=>d.close(),'vv-tab-subvista')
   const q=boton(pie,'Quitar logo',async()=>{err.textContent='';q.disabled=true;try{await vvLogoGuardar017(client,p.id,null);logosPanel017.delete(p.id);d.close();pintar()}catch(e){err.textContent=e.message;q.disabled=false}},'vv-tab-primario')
  }else{
   ok.textContent='PNG, JPG, WebP o SVG simple, hasta 1 MB. Se recorta en cuadrado al centro y se guarda a 256 px como máximo.'
   const input=nodo('input','','',d);input.type='file';input.accept='image/png,image/jpeg,image/webp,image/svg+xml,.svg';input.hidden=true
   const elegir=boton(pie,'Elegir archivo',()=>input.click(),'vv-tab-subvista vv-logo-elegir017');vvRotularIcono(elegir,'Elegir archivo','upload')
   boton(pie,'Cancelar',()=>d.close(),'vv-tab-subvista')
   let nuevo=null
   const guardar=boton(pie,'Guardar',async()=>{if(!nuevo)return;err.textContent='';guardar.disabled=true;try{await vvLogoGuardar017(client,p.id,nuevo);logosPanel017.delete(p.id);d.close();pintar()}catch(e){err.textContent=e.message;guardar.disabled=false}},'vv-tab-primario');guardar.disabled=true;guardar.setAttribute('aria-label','Guardar logo')
   input.onchange=async()=>{err.textContent='';try{const r=await vvLogoProcesar017(input.files[0]);nuevo=r.dato;pinta(nuevo);guardar.disabled=false;ok.textContent='Vista previa lista ('+r.lado+' px). Revisa el circulito y guarda.'}catch(e){nuevo=null;guardar.disabled=true;err.textContent=e.logo017?e.message:'Este archivo no sirve como logo.'}input.value=''}
  }
  d.addEventListener('close',()=>d.remove(),{once:true});d.showModal()
 }

 async function abrirProyecto(p){
  volver();
  crearActividad.hidden=crearTarea.hidden=archivos31.has(p.id)||!puedeGestionar(p.id);titulo.textContent=p.nombre;
  // Identidad discreta: el color del proyecto en el borde superior y su logo junto al título si existe.
  // El tipo de proyecto se consulta en Administración.
  principal.classList.add('vv-proyecto-abierto017');principal.style.setProperty('--proyecto017',colorDe(p.id))
  if(p.descripcion_corta)nodo('p',p.descripcion_corta,'vv-descripcion-proceso vv-descripcion017',contenido)
  const pestanas=[['avance','Avance'],...(puedeGestionar(p.id)?[['cuidados','Equipo y cuidados']]:[]),['notas','Notas y minutas'],['enlaces','Carpetas y calendario'],['documentos','Documentos del proyecto'],...(!archivos31.has(p.id)?[['inventario','Inventario']]:[]),...(coordinaProyecto(p.id)?[['controles','Controles']]:[]),['memoria','Cierre y memoria'],...(coordinaProyecto(p.id)?[['adminweb','Administración']]:[])]
   .filter(([id])=>!esAliada||id==='avance'||(id==='enlaces'&&(aliadaPuede('enlaces')||aliadaPuede('calendario')))||(id==='documentos'&&aliadaPuede('documentos')));
  if(!pestanas.some(x=>x[0]===estado.pestanaProyecto))estado.pestanaProyecto='avance';
  // Encabezado del proyecto como barra propia (tipo franja de Hola): título, estrella, logo y secciones.
  const barra017=document.createElement('section');barra017.className='vv-proyecto-barra017';for(const [k,v] of Object.entries(vvTonosBarra017(colorDe(p.id))))barra017.style.setProperty(k,v);barra017.setAttribute('aria-label','Proyecto '+p.nombre);cabeza.before(barra017)
  const tfila017=nodo('div','','vv-proyecto-titulo017',barra017);tfila017.append(titulo)
  const fila=nodo('div','','vv-tab-subvistas vv-tab-secciones017',principal);cabeza.before(fila);logoProyecto017(p);fila.setAttribute('role','tablist');fila.setAttribute('aria-label','Secciones de '+p.nombre);
  const cortas017={cuidados:'Equipo',notas:'Notas',enlaces:'Carpetas',documentos:'Documentos',memoria:'Cierre'}
  for(const [id,t0] of pestanas){const t=cortas017[id]||t0;const b=nodo('button',t,'vv-tab-subvista',fila);if(t!==t0){b.setAttribute('aria-label',t0);b.dataset.globo017=t0;b.dataset.globoSiempre017='1'}if(id==='avance')vvAyudaMarca(b,'proyecto');if(id==='notas')vvAyudaMarca(b,'notas');if(id==='cuidados')vvAyudaMarca(b,'equipo');b.type='button';if(['controles','memoria','adminweb'].includes(id)){vvSoloIcono017(b,t0,vvIconosRuta[id]);b.classList.add('vv-tab-simbolo017')}else vvRotularIcono(b,t,vvIconosRuta[id]);b.setAttribute('role','tab');b.setAttribute('aria-selected',String(id===estado.pestanaProyecto));b.onclick=()=>{estado.pestanaProyecto=id;pintar()}}
  requestAnimationFrame(()=>{const a=fila.querySelector('[aria-selected=true]');if(a&&fila.scrollWidth>fila.clientWidth)fila.scrollLeft=Math.max(0,a.offsetLeft-fila.offsetLeft-24)})
  if(archivos31.has(p.id))nodo('p','Proyecto cerrado · Consulta su historia en Cierre y memoria.','vv-tab-gris',contenido)
  estado.dentroProyecto=p.id;
  try{
   if(estado.pestanaProyecto==='cuidados'&&puedeGestionar(p.id))equipo(p.id);
   else if(estado.pestanaProyecto==='adminweb'&&coordinaProyecto(p.id))administrarProyecto(p);
   else if(estado.pestanaProyecto==='memoria')memoria31(p)
   else if(estado.pestanaProyecto==='inventario')await inventario(p)
   else if(estado.pestanaProyecto==='notas')await notasPanel(p);
   else if(estado.pestanaProyecto==='enlaces')await enlaces();
   else if(estado.pestanaProyecto==='documentos'){estado.docTab='registro';await documentos()}
   else if(estado.pestanaProyecto==='controles')await controles(p.id);
   else avance(p);
  }finally{estado.dentroProyecto=null}
  titulo.textContent=p.nombre;
 }
 // Siguiente acción del proyecto: una sola, destacada con borde mamey y su botón.
 function siguienteAccion017(p,ts,padre){
  const abiertas=ts.filter(t=>['pendiente','aceptada','en_curso'].includes(t.estado)&&!t.conjunta)
  const hoy=vvHoyPanel(),vencida=abiertas.filter(t=>t.fecha_limite&&t.fecha_limite<hoy).sort((a,b)=>a.fecha_limite.localeCompare(b.fecha_limite))[0]
  const proxima=abiertas.filter(t=>t.fecha_limite).sort((a,b)=>a.fecha_limite.localeCompare(b.fecha_limite))[0]||abiertas[0]
  const t=vencida||proxima
  const caja=nodo('div','','vv-siguiente017',padre);caja.setAttribute('role','region');caja.setAttribute('aria-label','Siguiente acción del proyecto')
  const et=nodo('span','Siguiente','vv-siguiente-etiqueta017',caja)
  if(t){nodo('strong',t.titulo,null,caja);nodo('span',vencida?'Venció '+fechaCorta(t.fecha_limite):t.fecha_limite?'Para '+fechaCorta(t.fecha_limite):'Sin fecha','vv-tab-gris',caja);vvRotularIcono(boton(caja,'Abrir tarea',()=>detalle(t,'tarea'),'vv-tab-primario'),'Abrir tarea','arrow-right')}
  else if(puedeGestionar(p.id)){nodo('strong','Define la siguiente tarea del proyecto.',null,caja);vvRotularIcono(boton(caja,'Crear tarea',()=>formularioTarea({proyecto_id:p.id}),'vv-tab-primario'),'Crear tarea','plus')}
  else{nodo('strong','No hay tareas abiertas por ahora.',null,caja);et.textContent='Al día'}
 }
 // Estrellita discreta cuando la persona cerró la guía en este navegador; sin rachas ni castigo.
 const guiaCompleta017=id=>{try{return localStorage.getItem('vv-guia-completa-017:'+(real?.user?.id||'')+':'+id)==='1'}catch{return false}}
 const marcarGuia017=id=>{try{localStorage.setItem('vv-guia-completa-017:'+(real?.user?.id||'')+':'+id,'1')}catch{}}
 function avance(p){
  origen32(p)
  if(!archivos31.has(p.id)&&coordinaProyecto(p.id))bienvenida(p)
  // Editar la página web se hace en Administración.
  const hoy=vvHoyPanel(),lunes=vvTabIso(vvTabLunes(vvTabFecha(hoy))),en14=vvTabIso(vvTabSumar(vvTabFecha(hoy),14));
  const ts=tareas.filter(t=>vvEnProyecto01100(t,p.id));
  const abiertas=ts.filter(t=>['pendiente','aceptada','en_curso'].includes(t.estado)),bloq=ts.filter(t=>t.estado==='bloqueada');
  const hechas=ts.filter(t=>t.estado==='completada'&&t.fecha_real>=lunes&&t.fecha_real<=hoy);
  const pct=vvAvancePanel(ts);const h=nodo('h2','Avance '+pct,'vv-avance-titulo017',contenido);h.setAttribute('aria-label','Avance '+String(pct).replace('%',' por ciento'));h.title=vvCalculoAvance;{const n=parseInt(pct,10)||0;const bar=nodo('div','','vv-avance-barra017',contenido);bar.setAttribute('role','progressbar');bar.setAttribute('aria-valuemin','0');bar.setAttribute('aria-valuemax','100');bar.setAttribute('aria-valuenow',String(n));bar.setAttribute('aria-label','Avance del proyecto');bar.style.setProperty('--pct017',n+'%')}
  siguienteAccion017(p,ts,contenido);botonesWeb017(p,contenido)
  const vencidas=abiertas.filter(t=>t.fecha_limite&&t.fecha_limite<hoy);
  const cifras=nodo('div','','vv-tab-cifras',contenido);
  for(const [n,t,tono] of [[hechas.length,'hechas esta semana','hechas'],[abiertas.length,'abiertas','abiertas'],[bloq.length,'bloqueadas','bloqueadas'],[vencidas.length,'con fecha vencida','vencidas']]){const c=nodo('div','','vv-tab-cifra vv-cifra017',cifras);c.dataset.tono=tono;if(!n&&tono!=='abiertas')c.dataset.cero='si';nodo('strong',String(n),null,c);nodo('span',t,null,c)}
  const fila=nodo('div','','vv-tab-fila vv-tab-fila-enlaces',contenido);
  const lista=(titulo2,items,vacio,linea,tipo)=>{const c=nodo('article','','vv-tab-caja',fila);nodo('h2',titulo2,null,c);if(!items.length){nodo('p',vacio,'vv-tab-gris',c);return c}const ul=nodo('ul','','vv-tab-lista-simple',c);for(const x of items){const li=nodo('li','','',ul);const b=nodo('button',tituloInterno(x),'vv-tab-link',li);b.type='button';b.onclick=()=>detalle(x,tipo);if(x.conjunta)marcasTarea(li,x);nodo('span',linea(x),'vv-tab-gris',li)}return c};
  // Los paneles vacíos se fusionan en una sola línea tranquila.
  const listaBV=[...bloq,...vencidas.filter(t=>!bloq.includes(t))].filter(t=>!t.conjunta)
  const listaAct=actividades.filter(a=>a.proyecto_id===p.id&&a.fecha_inicio&&a.fecha_inicio>=hoy&&a.fecha_inicio<=en14&&!['cancelada','completada'].includes(a.estado)).sort((a,b)=>a.fecha_inicio.localeCompare(b.fecha_inicio))
  const listaH=hechas.filter(t=>!t.conjunta)
  const vacios=[]
  if(listaBV.length)lista('Bloqueadas y vencidas',listaBV,'Nada bloqueado ni vencido.',t=>(t.estado==='bloqueada'?'Bloqueada':'Venció '+fechaCorta(t.fecha_limite))+(nombres33(t)?' · '+nombres33(t):''),'tarea');
  if(listaAct.length)lista('Actividades próximas',listaAct,'No hay actividades en las próximas dos semanas.',a=>fechaCorta(a.fecha_inicio)+(a.ubicacion?' · '+a.ubicacion:''),'actividad');
  if(listaH.length)lista('Hechas esta semana',listaH,'Todavía no hay tareas completadas esta semana.',t=>nombres33(t)||'','tarea');
  if(!listaBV.length)vacios.push('Nada bloqueado ni vencido.');if(!listaAct.length)vacios.push('No hay actividades en las próximas dos semanas.');if(!listaH.length)vacios.push('Todavía no hay tareas completadas esta semana.')
  if(vacios.length){const c=nodo('article','','vv-tab-caja vv-vacios017',fila);nodo('h2','Sin novedades',null,c);const ul=nodo('ul','','vv-vacios-lista017',c);for(const v of vacios)nodo('li',v,'vv-tab-gris',ul)}
  const conjuntas=ts.filter(t=>t.conjunta&&t.estado!=='cancelada')
  if(conjuntas.length)lista('Tareas conjuntas',conjuntas,'',t=>vvTabEstadosTarea[t.estado],'tarea');
  // Quién participa vive en la pestaña Equipo y cuidados; no se repite en Avance.
 }
 async function enlaces(){
  titulo.textContent='Carpetas y calendario';
  const visibles=estado.dentroProyecto?proyectos.filter(p=>p.id===estado.dentroProyecto):proyectos.filter(p=>!estado.proyectosOcultos.has(p.id));
  if(!visibles.length){nodo('p','No tienes proyectos asignados todavía.','vv-tab-vacio',contenido);return}
  if(!visibles.some(p=>p.id===estado.proyectoEnlaces))estado.proyectoEnlaces=visibles[0].id;
  if(estado.dentroProyecto)estado.proyectoEnlaces=estado.dentroProyecto;
  else{const sel=nodo('select','','vv-tab-selector',contenido);sel.setAttribute('aria-label','Proyecto');for(const p of visibles){const o=nodo('option',p.nombre,null,sel);o.value=p.id}sel.value=estado.proyectoEnlaces;sel.onchange=()=>{estado.proyectoEnlaces=sel.value;pintar()}}
  const id=estado.proyectoEnlaces,coordina=coordinaProyecto(id);
  const fila=nodo('div','','vv-tab-fila vv-tab-fila-enlaces',contenido);
  const caja=nodo('article','','vv-tab-caja',fila);nodo('h2','Carpetas y enlaces de trabajo',null,caja);
  nodo('p','Quién puede abrir cada carpeta lo sigue decidiendo Drive con sus permisos. Aquí solo se guarda el enlace.','vv-tab-gris',caja);
  const lista=nodo('div','','vv-tab-enlaces',caja);const cargando=nodo('p','Cargando…','vv-tab-gris',lista);
  if(esAliada&&!aliadaPuede('enlaces'))caja.style.display='none';
  if(!esAliada)void vvAyudaProtocolos(caja,id);
  const calCaja=nodo('article','','vv-tab-caja',fila);nodo('h2','Calendario del proyecto',null,calCaja);
  if(esAliada&&!aliadaPuede('calendario'))calCaja.style.display='none';
  if(!esAliada||aliadaPuede('calendario'))boton(calCaja,'Abrir calendario del proyecto',()=>{estado.calendarioProyecto=id;estado.vista='semana';estado.ancla=vvDiaPanel();estado.buscar='';buscar.value='';estado.proyectosOcultos.delete(id);pintar()},'vv-tab-subvista');
  const calCuerpo=nodo('div','','',calCaja);nodo('p','Cargando…','vv-tab-gris',calCuerpo);
  const [re,rc]=await Promise.all([
   client.from('vv_proyecto_enlaces').select('*').eq('proyecto_id',id).order('orden').order('creado'),
   client.from('vv_proyecto_calendario').select('clave').eq('proyecto_id',id).maybeSingle()
  ]);
  if(re.error&&/vv_proyecto_enlaces/.test(re.error.message||'')){lista.replaceChildren(nodo('p','Para usar carpetas y calendario falta aplicar en Supabase el paso «Enlaces y calendario».','vv-tab-vacio'));calCuerpo.replaceChildren();return}
  cargando.remove();
  const datos=re.data||[];
  if(!datos.length)nodo('p',coordina?'Todavía no hay enlaces. Agrega la carpeta de Drive del proyecto para que el equipo la encuentre aquí.':'Todavía no hay enlaces en este proyecto.','vv-tab-gris',lista);
  for(const e of datos){
   const it=nodo('div','','vv-tab-recurso',lista);
   const a=nodo('a','','',it);a.href=/^https:\/\//.test(e.url)?e.url:'#';a.target='_blank';a.rel='noopener noreferrer';
   nodo('span','','vv-tab-recurso-icono',a).append(vvIconoPanel((vvTabTiposEnlace[e.tipo]||vvTabTiposEnlace.otro)[0]));
   const tx=nodo('span','','',a);nodo('strong',e.titulo,null,tx);nodo('small',(vvTabTiposEnlace[e.tipo]||vvTabTiposEnlace.otro)[1]+' · abre en otra pestaña',null,tx);
   if(e.visible==='coordinacion')nodo('em','Solo coordinación','vv-tab-insignia',it);
   if(e.aliadas&&!esAliada)nodo('em','🤝 Aliadas','vv-tab-insignia',it);
   if(coordina){const q=boton(it,'Quitar',async()=>{if(!await vvPreguntarEnPagina('¿Quitar «'+e.titulo+'» de la lista? La carpeta en Drive no se borra.','Sí, quitar','Quitar enlace'))return;const r=await client.from('vv_proyecto_enlaces').delete().eq('id',e.id);if(r.error){aviso('No se pudo quitar: '+r.error.message);return}aviso('Enlace quitado.');pintar()},'vv-tab-chip');q.setAttribute('aria-label','Quitar '+e.titulo)}
  }
  if(coordina){
   const f=nodo('form','','vv-tab-form-enlace',caja);nodo('h3','Agregar enlace',null,f);
   const t=campo(f,'Nombre','text','');t.placeholder='Carpeta de Parques Vivos';t.maxLength=80;t.required=true;
   const u=campo(f,'Dirección (https://…)','url','');u.placeholder='https://drive.google.com/…';u.required=true;
   const dos=nodo('div','','vv-tab-dos',f);
   const ti=elegir(dos,'Tipo',Object.entries(vvTabTiposEnlace).map(([k,v])=>[k,v[1]]),'carpeta');
   const vi=elegir(dos,'Quién lo ve',[['equipo','Todo el equipo del proyecto'],['coordinacion','Solo coordinación']],'equipo');
   const alL=nodo('label','','vv-tab-mio vv-tab-check',f);const al=nodo('input','','',alL);al.type='checkbox';nodo('span','Compartir también con organizaciones aliadas',null,alL);
   const b=nodo('button','＋ Agregar','vv-tab-primario',f);b.type='submit';
   f.onsubmit=async ev=>{ev.preventDefault();const url=u.value.trim();
    if(!/^https:\/\/\S+$/.test(url)){aviso('La dirección debe empezar con https://');return}
    const fila={proyecto_id:id,titulo:t.value.trim(),url,tipo:ti.value,visible:vi.value};if(al.checked&&vi.value==='equipo')fila.aliadas=true;const r=await client.from('vv_proyecto_enlaces').insert(fila);
    if(r.error){aviso('No se pudo agregar: '+r.error.message);return}aviso('Enlace agregado.');pintar()};
  }
  // Calendario para suscribirse
  calCuerpo.replaceChildren();
  const clave=rc.data?.clave;
  if(!clave){nodo('p','El calendario de este proyecto todavía no está listo.','vv-tab-gris',calCuerpo);return}
  const feed=vvTabSupabase+'/functions/v1/calendario?p='+clave;
  nodo('p','Suscríbete una vez y las actividades del proyecto aparecerán solas en tu calendario. Se actualiza cada pocas horas. Las actividades se crean y se cambian aquí, en el panel.','vv-tab-gris',calCuerpo);
  const acc=nodo('div','','vv-tab-acciones vv-tab-acciones-cal',calCuerpo);
  const g=nodo('a','📅 Suscribirme en Google Calendar','vv-tab-cal-link vv-tab-cal-principal',acc);vvRotularIcono(g,g.textContent,'calendar-days');g.href='https://calendar.google.com/calendar/render?cid='+encodeURIComponent(feed.replace(/^https:/,'webcal:'));g.target='_blank';g.rel='noopener noreferrer';
  boton(acc,'⧉ Copiar enlace (Outlook, Apple)',async()=>{try{await navigator.clipboard.writeText(feed);aviso('Enlace copiado. En tu calendario busca «Agregar calendario desde URL» y pégalo.')}catch{prompt('Copia este enlace:',feed)}},'vv-tab-secundario');
  nodo('p','🔒 El calendario solo muestra título, fechas, lugar y estado de cada actividad; nunca nombres de personas ni notas. No compartas el enlace fuera del equipo.','vv-tab-cuidados',calCuerpo);
  pintarOrganizaciones(id,coordina||puedeAprobar());
  if(coordina)boton(calCuerpo,'↻ Cambiar enlace del calendario',async()=>{
   if(!await vvPreguntarEnPagina('El enlace actual dejará de funcionar y cada persona tendrá que volver a suscribirse. Úsalo si el enlace se compartió fuera del equipo. ¿Continuar?','Sí, cambiar enlace','Cambiar enlace'))return;
   const r=await client.rpc('vv_cambiar_clave_calendario',{p_proyecto:id});if(r.error){aviso('No se pudo cambiar: '+r.error.message);return}aviso('Listo: el calendario tiene un enlace nuevo. Avisa al equipo que vuelva a suscribirse.');pintar()},'vv-tab-link');
 }

 async function controles(id=null){
  titulo.textContent='Controles';crearActividad.hidden=crearTarea.hidden=true;
  return vvControles01500(contenido,{client,idProyecto:id,proyectos,opciones:{general:auth?.rol==='admin'||general31,puede:p=>coordinaProyecto(p.id),puedeEnlazarOficios:auth?.rol==='admin',hoy:vvHoyPanel},estado,pintar,nodo,boton,campo,elegir,ventana,errorPanel})
 }
 // ── Pintar ──
 function disponible(id){return id==='ayuda'||(id!=='controles'||auth?.rol==='admin'||general31||proyectos.some(p=>coordinaProyecto(p.id)))&&(id!=='colectivo'||general31)&&!(id==='equipo'&&!gestionables().length)&&!(id==='mio'&&!persona)&&!(esAliada&&!vistasAliada.has(id))}
 function pintar(){
  desconectar50();desconectar50=()=>{};
  const esCal50=vvCal50Vistas.includes(estado.vista);app.classList.toggle('vv-cal50-activo',esCal50||estado.vista==='gantt');app.classList.toggle('vv-gantt-activo',estado.vista==='gantt');
  vvNav30.tablero(estado,app)
  try{sessionStorage.setItem('vv-tablero-vista',JSON.stringify({usuario:real?.user?.id,vista:estado.vista,proyecto:estado.proyectoAbierto,pestana:estado.pestanaProyecto,calendarioProyecto:estado.calendarioProyecto,calendarioFecha:esCal50?vvTabIso(estado.ancla):undefined,notaTipo:estado.notaTipo,foroTemaProyecto:estado.foroTemaProyecto,foroTemaId:estado.foroTemaId,soloMio:estado.soloMio,proyectoLibre:estado.proyectoLibre,soloSinEquipo:estado.soloSinEquipo,soloRevision:estado.soloRevision,inventarioVencidos:estado.inventarioVencidos,controlProyecto:estado.controlProyecto,controlTipo:estado.controlTipo,verCanceladas:!!estado.verCanceladas,ocultos:[...estado.proyectosOcultos],buscar:estado.buscar,area31:estado.area31,etapa32:estado.etapa32,filtro31:estado.filtro31,ruta:location.hash.replace(/^#\//,'')}))}catch{}
  if(['disponibilidad','equipo'].includes(estado.vista)&&!dispo.listo&&!dispo.cargando&&(miembros.length||persona)){dispo.cargando=true;cargarDisponibilidad().then(()=>{dispo.cargando=false;if(app.isConnected)pintar()}).catch(()=>{dispo.cargando=false})}
  app.querySelector('.vv-pasos-flotante017')?.remove();  {const b=principal.querySelector('.vv-proyecto-barra017');if(b){cabeza.prepend(titulo);b.remove()}principal.querySelectorAll(':scope>.vv-tab-secciones017').forEach(x=>x.remove())}principal.classList.remove('vv-proyecto-abierto017');contenido.classList.remove('vv-con-flotante017');principal.querySelector('.vv-logo-proyecto017')?.remove();principal.querySelector('.vv-estrella017')?.remove()
  menu.replaceChildren();
  // Un solo menú: con la barra principal presente, las vistas propias del tablero entran en ella
  // y se omiten las que la barra ya ofrece (Mis tareas, Calendario, Proyectos, Documentación, Inventario y Ayuda).
  const unido=lateral.querySelector(':scope > .vv-inicio-nav017 .vv-inicio-vistas017');
  const enBarra=new Set(unido?[...lateral.querySelectorAll(':scope > .vv-inicio-nav017 [data-vista]')].map(x=>x.dataset.vista):[]);
  const yaEnBarra=g=>g[0]==='mio'?enBarra.has('mis-tareas'):g[0]==='g-cal'?enBarra.has('calendario'):enBarra.has(g[0]);
  const destino=unido||menu;
  if(unido){unido.replaceChildren();unido.hidden=false;menu.hidden=true}
  else menu.hidden=['mio','ayuda'].includes(estado.vista);
  const datosVista=id=>vvTabVistas.find(v=>v[0]===id);
  const visibles=ids=>ids.filter(id=>disponible(id)&&(!estado.vistasOcultas?.has(id)||id==='mio'||id===estado.vista));
  estado.ultimaEnGrupo=estado.ultimaEnGrupo||{};
  let grupoActual=null;
  for(const g of vvTabGrupos){
   const ids=visibles(g.length===1?[g[0]]:g[3]);if(!ids.length)continue;
   const unico=ids.length===1&&g.length===1, [icono,texto]=g.length===1?datosVista(g[0]).slice(1):[g[1],g[2]];
   if(unido&&yaEnBarra(g)){if(!unico&&g.length>1&&ids.includes(estado.vista))grupoActual=ids;continue}
   const b=nodo('button','',unido?'vv-tab-vista vv-inicio-vista017':'vv-tab-vista',destino);b.type='button';vvRotularIcono(b,texto,icono);
   if(unido){const t=b.lastChild;const e=document.createElement('span');e.textContent=t.textContent;t.replaceWith(e);vvInicioEtiquetar017(b,texto,g[0])}
   if(ids.includes('misproyectos')&&estado.solicitudesPendientes){const n=nodo('span',String(estado.solicitudesPendientes),'vv-tab-contador',b);n.setAttribute('aria-label',estado.solicitudesPendientes+' solicitudes por revisar')}
   if(ids.includes(estado.vista)){b.setAttribute('aria-current','page');if(!unico&&g.length>1){grupoActual=ids;estado.ultimaEnGrupo[g[0]]=estado.vista}}
   b.onclick=()=>{if(ids.includes('ayuda')&&estado.vista!=='ayuda')soporteEntrada={origen:soporteOrigen()};const u=estado.ultimaEnGrupo[g[0]];estado.vista=ids.includes(u)?u:ids[0];pintar()};
  }
  if(unido){if(estado.vista==='porAsignar'&&grupoActual)unido.querySelector('[aria-current]')?.removeAttribute('aria-current');vvInicioMenu017(estado.vista==='mio'?'mis-tareas':estado.vista);vvInicioAplicarContraido017()}
  // Pestañas del grupo abierto (por ejemplo Tablero · Lista · Gantt).
  if(esCal50||estado.vista==='gantt')grupoActual=[...vvCal50Vistas,'gantt'];
  subvistas.replaceChildren();subvistas.hidden=!(grupoActual&&grupoActual.length>1);
  if(!subvistas.hidden)for(const id of grupoActual){const s=nodo('button',vvTabSubNombre[id]||datosVista(id)[2],'vv-tab-subvista',subvistas);s.type='button';vvRotularIcono(s,s.textContent,vvIconosRuta[id]);s.setAttribute('role','tab');s.setAttribute('aria-selected',String(id===estado.vista));if(id==='gantt'&&grupoActual.includes('semana'))vvGloboSiempre017(s,'Gantt muestra la duración completa de las actividades con rango. El Calendario solo marca inicio y fin.');s.onclick=()=>{estado.vista=id;pintar();subvistas.querySelector('[aria-selected=true]')?.focus({preventScroll:true})}}
  crearActividad.hidden=crearTarea.hidden=!gestionables().length;
  if(estado.vista==='gantt'){crearTarea.hidden=true;mioEtiqueta.hidden=true}
  if(esCal50){crearTarea.hidden=true;crearActividad.hidden=!gestionables().some(p=>!estado.calendarioProyecto||p.id===estado.calendarioProyecto)}
  if(estado.vista==='colectivo'){crearActividad.hidden=crearTarea.hidden=true}
  const esAyuda=estado.vista==='ayuda'
  if(esAyuda)vvInicioMenu017('ayuda')
  if(esAyuda)crearActividad.hidden=crearTarea.hidden=true
  const enLibres=estado.vista==='porAsignar'
  if(mioEtiqueta.parentNode!==herramientas)herramientas.insertBefore(mioEtiqueta,refresco);
  mioEtiqueta.querySelector('span').textContent=esCal50?'Solo mis actividades':'Ver solo mis tareas';
  filtros.hidden=filtros.previousElementSibling.hidden=enLibres||esAyuda;mioEtiqueta.hidden=enLibres||esAyuda||!persona||['mio','misproyectos','colectivo','controles','documentacion','inventario','mapa'].includes(estado.vista)
  buscar.hidden=estado.vista==='ayuda'||estado.vista==='inventario'||estado.vista==='misproyectos'&&!!estado.proyectoAbierto&&estado.pestanaProyecto==='inventario'
  mioCaja.checked=estado.soloMio
  navFechas.replaceChildren();
  const conFechas=esCal50||['gantt','disponibilidad'].includes(estado.vista);
  if(conFechas){
   const paso=estado.vista==='mes'?'mes':estado.vista==='gantt'?14:estado.vista==='dia'||estado.vista==='semana'&&matchMedia('(max-width:640px)').matches?1:7;
   const mover=n=>{
    if(paso==='mes'){
     const a=estado.ancla,y=a.getFullYear(),m=a.getMonth()+n;
     estado.ancla=new Date(y,m,Math.min(a.getDate(),new Date(y,m+1,0).getDate()));
    }else estado.ancla=vvTabSumar(estado.ancla,n*paso);
   };
   const accion=(nombre,fn,icono)=>{
    const b=boton(navFechas,nombre,()=>{fn();pintar();[...navFechas.querySelectorAll('button')].find(x=>x.dataset.calAccion===nombre)?.focus({preventScroll:true})});
    b.dataset.calAccion=nombre;
    if(icono)vvSoloIcono017(b,nombre,icono);
    return b;
   };
   accion('Anterior',()=>mover(-1),'chevron-left');
   const hoy=vvAyudaMarca(accion('Hoy',()=>{estado.ancla=vvDiaPanel()}),'calendario');
   if(esCal50){hoy.dataset.calHoy='true';vvGloboSiempre017(hoy,'Volver a la fecha de hoy')}
   accion('Siguiente',()=>mover(1),'chevron-right');
  }
  if(estado.vista!=='documentacion')estado.docVista=null;
  contenido.replaceChildren();contenido.dataset.vista=estado.vista;vvAyudaMarca(titulo,'vista-'+estado.vista);
  if(errorColores)nodo('p',errorColores,'vv-tab-gris',contenido)
  for(const e of [errorConjuntas,errorTipos])if(e)nodo('p',e,'err28',contenido).role='alert'
  if(['gantt','tablero','lista','resumen'].includes(estado.vista))leyenda()
  if(['tablero'].includes(estado.vista)&&!errorConjuntas&&!errorTipos){
   const todas=tareasVisibles();
   nodo('p','Avance · '+vvAvancePanel(todas.filter(t=>delTipo01100(t,'propio')))+' · '+vvCalculoAvance,'vv-tab-gris',contenido)
   avancesSeparados01100(contenido,todas)
  }
  ;({porAsignar,colectivo,mio,resumen,semana:calendario50,mes:calendario50,dia:calendario50,tablero,lista,gantt,disponibilidad,misproyectos,documentacion,controles:()=>controles(),equipo,notas_general:()=>notasPanel(null),inventario:()=>inventario(),ayuda:()=>{titulo.textContent='Ayuda';void vvAyudaPanel(contenido,soporteEntrada)},mapa:()=>{titulo.textContent='Cartografía';return vvTabMapa({client,nodo,boton,ventana,campo,elegir,aviso,contenido,estado,pintar,yo:real?.user?.id})}})[estado.vista]();
 }
 const chip=(padre,item,tipo,marca="")=>{
  const c=nodo('button','','vv-tab-chip vv-tab-chip-'+tipo,padre);c.type='button';c.style.setProperty('--c',colorDe(item.proyecto_id));
  nodo('span',tipo==='tarea'?(item.estado==='completada'?'✓ ':'○ ')+tituloInterno(item):marca+tituloInterno(item),null,c);
  if(item.conjunta)marcasTarea(c,item);else nodo('small',nombreProyecto(item.proyecto_id),'vv-chip-proyecto',c)
  c.title=nombreProyecto(item.proyecto_id)+' · '+marca+item.titulo+(vvTabEnergia[item.energia]?' · '+vvTabEnergia[item.energia][1]:'');if(vvTabTipos[item.tipo])c.prepend(vvIconoPanel(vvTabTipos[item.tipo][0]));if(!item.conjunta)inicial(c,item.proyecto_id);c.onclick=()=>detalle(item,tipo);return c;
 };

 function resumen(){
  titulo.textContent='Resumen';
  if(errorConjuntas||errorTipos)return
  const hoy=vvDiaPanel(),lunes=vvTabLunes(hoy),domingo=vvTabSumar(lunes,6);
  const todas=tareasVisibles(),ts=todas.filter(t=>delTipo01100(t,'propio')),as=actividadesVisibles();
  const enSemana=as.filter(a=>[a.fecha_inicio,a.fecha_fin].some(fecha=>fecha&&fecha>=vvTabIso(lunes)&&fecha<=vvTabIso(domingo)));
  const porHacer=ts.filter(t=>['pendiente','aceptada','en_curso'].includes(t.estado)),bloq=ts.filter(t=>t.estado==='bloqueada'),hechas=ts.filter(t=>t.estado==='completada');
  const tarjetas=nodo('div','','vv-tab-cifras',contenido);
  for(const [n,t,cls] of [[enSemana.length,'actividades esta semana','lavanda'],[porHacer.length,'tareas por hacer','azul'],[bloq.length,'tareas bloqueadas','durazno'],[hechas.length,'tareas completadas','lima']]){
   const link=!!persona&&cls==='azul',c=nodo(link?'button':'div','','vv-tab-cifra vv-tab-'+cls,tarjetas)
   nodo('strong',String(n),null,c);nodo('span',n===1?({'lavanda':'actividad esta semana','azul':'tarea por hacer','durazno':'tarea bloqueada','lima':'tarea completada'})[cls]:t,null,c)
   if(link){c.type='button';nodo('small','Ver mis tareas →',null,c);c.onclick=ir33}
  }
  const fila=nodo('div','','vv-tab-fila',contenido);
  const avance=nodo('article','','vv-tab-caja vv-tab-avance',fila);nodo('h2','Avance del colectivo',null,avance);
  const total=ts.length,pct=vvPorcentaje(hechas.length,total),r=54,circ=2*Math.PI*r;
  avance.insertAdjacentHTML('beforeend','<svg viewBox="0 0 140 140" class="vv-tab-dona" role="img" aria-label="'+pct+' por ciento de tareas completadas"><circle cx="70" cy="70" r="'+r+'" fill="none" stroke="#ece6f8" stroke-width="18"/><circle cx="70" cy="70" r="'+r+'" fill="none" stroke="#8d7bd0" stroke-width="18" stroke-linecap="round" stroke-dasharray="'+(circ*pct/100)+' '+circ+'" transform="rotate(-90 70 70)"/><text x="70" y="78" text-anchor="middle" font-size="28" font-weight="700" fill="#2b2552">'+pct+'%</text></svg>');
  nodo('p',total?vvCalculoAvance:'Todavía no hay tareas.','vv-tab-gris',avance);
  avancesSeparados01100(avance,todas);
  const barras=nodo('div','','vv-tab-barras',avance);
  for(const p of proyectos.filter(p=>!estado.proyectosOcultos.has(p.id))){
   const tp=todas.filter(t=>vvEnProyecto01100(t,p.id));if(!tp.length)continue;
   const h=tp.filter(t=>t.estado==='completada').length,b=nodo('div','','vv-tab-barra',barras);
   nodo('span',p.nombre,null,b);const pista=nodo('span','','vv-tab-pista',b);const lleno=nodo('span','','',pista);lleno.style.width=vvPorcentaje(h,tp.length)+'%';lleno.style.background=colorDe(p.id);
   nodo('small',vvAvancePanel(tp),null,b);
  }
  const prox=nodo('article','','vv-tab-caja',fila);nodo('h2','Próximas actividades',null,prox);
  const futuras=vvProximas(as).slice(0,6);
  if(!futuras.length)nodo('p','No hay actividades próximas.','vv-tab-gris',prox);
  for(const a of futuras){const li=nodo('button','','vv-tab-item',prox);li.type='button';li.onclick=()=>detalle(a,'actividad');const f=vvTabFecha(a.fecha_inicio);
   const cal=nodo('span','','vv-tab-cal',li);inicial(li,a.proyecto_id);fondoProyecto(cal,a.proyecto_id);nodo('b',f?String(f.getDate()):'—',null,cal);nodo('small',f?f.toLocaleDateString('es-MX',{month:'short'}):'',null,cal);
   const tx=nodo('span','','',li);nodo('strong',tituloInterno(a),null,tx);nodo('small',nombreProyecto(a.proyecto_id)+(a.ubicacion?' · '+a.ubicacion:''),null,tx)}
  const mias=nodo('article','','vv-tab-caja',fila);nodo('h2',persona?'Tareas asignadas a mí':'Tareas que vencen pronto',null,mias);
  if(persona){
   const h=mias.querySelector('h2');h.replaceChildren()
   const pendientes=tareas.filter(t=>esDe33(t,persona.id)&&!['completada','cancelada'].includes(t.estado)).length
   boton(h,'Tareas asignadas a mí · '+pendientes+' →',()=>{estado.vista='mio';pintar()},'atajo30')
  }
  const lista=(persona?ts.filter(t=>esDe33(t,persona.id)):ts.filter(t=>t.fecha_limite&&vvTabFecha(t.fecha_limite)>=hoy&&vvTabFecha(t.fecha_limite)<=vvTabSumar(hoy,7)).sort(ordenEnfoque)).filter(t=>t.estado!=='completada').slice(0,7);
  if(!lista.length)nodo('p',persona?'No tienes tareas pendientes. 🌱':'No hay vencimientos en los próximos siete días.','vv-tab-gris',mias);
  for(const t of lista){const li=nodo('button','','vv-tab-item',mias);li.type='button';li.onclick=()=>detalle(t,'tarea');
   inicial(li,t.proyecto_id);
   const tx=nodo('span','','',li);nodo('strong',tituloInterno(t),null,tx);nodo('small',vvTabEstadosTarea[t.estado]+(t.fecha_limite?' · vence '+vvTabCorta(vvTabFecha(t.fecha_limite)):''),null,tx);
   if(t.fecha_limite&&vvTabFecha(t.fecha_limite)<hoy)nodo('em','Atrasada','vv-tab-atrasada',li)}
 }

 function calendario50(){
  titulo.textContent='Calendario';
  const id=estado.calendarioProyecto;
  const disponibles=proyectos.filter(p=>!archivos31.has(p.id)&&calProyectoVisible50(p.id));
  if(id&&!disponibles.some(p=>p.id===id)){
   nodo('p','Este proyecto no está disponible en tu calendario.','vv-tab-vacio',contenido);
   boton(contenido,'Ver calendario general',()=>{estado.calendarioProyecto=null;pintar()},'vv-tab-subvista');return;
  }
  const franja=nodo('div','','vv-cal50-cambios',contenido);
  nodo('p','Tarea: trabajo asignado, aparece el día que vence. Actividad: encuentro con fecha u hora.','vv-cal50-explica',contenido);
  if(id){
   nodo('strong',nombreProyecto(id),null,franja);
   boton(franja,'Ver calendario general',()=>{estado.calendarioProyecto=null;pintar()},'vv-tab-subvista');
  }else if(disponibles.length){
   const label=nodo('label','Proyecto: ','',franja), sel=nodo('select','','vv-tab-selector',label);
   sel.setAttribute('aria-label','Proyecto del calendario');nodo('option','Todos mis proyectos',null,sel).value='';
   for(const p of disponibles)nodo('option',p.nombre,null,sel).value=p.id;
   sel.onchange=()=>{estado.calendarioProyecto=sel.value||null;estado.proyectosOcultos.delete(sel.value);pintar()};
  }
  if(!mioEtiqueta.hidden)franja.append(mioEtiqueta);
  const lista=actividadesVisibles().filter(a=>!archivos31.has(a.proyecto_id)&&(!id||a.proyecto_id===id)&&calProyectoVisible50(a.proyecto_id));
  // Tareas: aparecen solo el día que vencen (sin horario no ocupan otros días).
  const tareas50=tareasVisibles().filter(t=>t.fecha_limite&&!archivos31.has(t.proyecto_id)&&(!id||t.proyecto_id===id)&&calProyectoVisible50(t.proyecto_id)&&t.estado!=='cancelada').map(t=>({...t,fecha_inicio:t.fecha_limite,fecha_fin:t.fecha_limite,responsable_id:t.asignado_a,__tarea50:t}));
  desconectar50=vvCal50Vista(contenido,{nodo,estado,actividades:lista.concat(tareas50),nombreProyecto,colorDe,tituloInterno,agenda:agenda50,
   responsable:(id,a)=>calInterno50(a.proyecto_id)?personas.get(id):undefined,respetaAlianza:a=>calInterno50(a.proyecto_id),
   abrir:a=>a.__tarea50?detalle(a.__tarea50,'tarea'):detalle(a,'actividad',{calendario:true}),
   cambiar:(dia,vista,foco)=>{estado.ancla=dia;estado.vista=vista;pintar();if(foco)foco()?.focus({preventScroll:true})}
  });
 }
 function calProyectoVisible50(id){
  if(!porId.has(id))return false;
  if(real.rol==='admin')return true;
  return asignaciones.some(a=>a.proyecto_id===id&&(a.rol!=='aliada'||(a.permisos_aliada||[]).includes('calendario')));
 }
 function calInterno50(id){return real.rol==='admin'||asignaciones.some(a=>a.proyecto_id===id&&a.rol!=='aliada')}
 // Un evento de calendario no conecta Granola. El enlace de una nota existente se muestra solo tras abrir su sección.
 function detalleReunion50(d,x){
  if(!vvEsReunion02200(x)||!calInterno50(x.proyecto_id))return;
  const cont=nodo('section','','vv-cal50-reunion',d);
  const info=nodo('p','Consultando horario confirmado…','vv-tab-gris',cont);info.role='status';
  const bloques=new Map();
  for(const nombre of ['Minuta','Granola','Enlace de reunión']){
   const details=nodo('details','','',cont);nodo('summary',nombre,null,details);
   bloques.set(nombre,nodo('div','Consultando…','vv-cal50-reserva',details));
  }
  const link50=(destino,texto,href)=>{
   const a=nodo('a',texto,'vv-tab-cal-link',destino);
   a.href=href;a.target='_blank';a.rel='noopener noreferrer';a.referrerPolicy='no-referrer';
  };
  void agenda50.leer(x.id).then(m=>{
   if(!cont.isConnected)return;
   info.textContent=m.error?(m.error.code==='42501'?'El horario detallado no está disponible para tu cuenta.':'No fue posible consultar el horario de la reunión.'):m.hora?'Hora confirmada: '+m.hora+' · centro de México':'No hay una hora confirmada visible para tu cuenta.';
   if(m.nombres?.length)nodo('p','Personas invitadas: '+m.nombres.join(', '),'vv-tab-gris',cont);
   for(const e of bloques.values())e.replaceChildren();
   const minuto=bloques.get('Minuta');
   if(m.minuta?.length)for(const [etiqueta,texto] of m.minuta){nodo('h4',etiqueta,null,minuto);nodo('p',texto,null,minuto)}
   else nodo('p','No hay una minuta visible para tu cuenta.',null,minuto);
   void reunionOrdenDelDia(minuto,x);
   const granola=bloques.get('Granola');
   nodo('p','El calendario no abre Granola ni inicia transcripciones.',null,granola);
   if(vvNotaGranolaUrl02200(m.nota))link50(granola,'Abrir nota de Granola guardada',m.nota);
   const llamada=bloques.get('Enlace de reunión');
   if(vvReunionUrl02200(m.enlace))link50(llamada,'Abrir videollamada',m.enlace);
   else nodo('p','No hay un enlace confirmado visible para tu cuenta.',null,llamada);
   if(m.gestiona){
    const b=boton(llamada,'Gestionar enlace o minuta',()=>{
     b.remove();return vvReunionMontar02200(llamada,{client,actividad:x,coordina:true})
    },'vv-tab-subvista');
   }
  });
 }
 // Cambiar el estado de una tarea: gestión lo cambia directo; quien la tiene asignada reporta su avance.
 async function cambiarEstado(t,nuevo,comentario=''){
  if(t.estado===nuevo)return;
  if(t.conjunta){
   if(!t.puede_editar)throw Error('Solo la coordinación de todos los proyectos vinculados o Administración puede cambiar este estado.')
   await guardarConjunta(t,t.proyectos_ids,{estado:nuevo})
   await cargar()
   aviso('Estado compartido actualizado · '+vvTabEstadosTarea[nuevo])
   return
  }
  if(t.etapa&&(t.proyecto_destino||t.etapa==='no_seleccionada'||nuevo==='completada'))throw Error('Abre la convocatoria para revisar su etapa y resultado.')
  if(t.colectivo){
   if(!general31&&nuevo==='pendiente')nuevo='aceptada'
   const r=await client.from('vv_tareas_colectivo').update({estado:nuevo}).eq('id',t.id).eq('actualizado',t.actualizado).select('estado,actualizado').single()
   if(r.error||!r.data)throw Error('No se pudo actualizar la tarea. Recarga el tablero y revisa el estado.')
   Object.assign(t,r.data)
   if(t.estado==='completada')celebrar(t);else aviso('Estado actualizado · '+vvTabEstadosTarea[t.estado]);return
  }
  if(puedeGestionar(t.proyecto_id)){
   let q=client.from('vv_tareas_proyecto').update({estado:nuevo}).eq('id',t.id).eq('proyecto_id',t.proyecto_id)
   if(t.actualizado)q=q.eq('actualizado',t.actualizado)
   const r=await enviar33(q.select('estado,fecha_real,actualizado'));if(r.error)throw Error(errorPanel(r.error));Object.assign(t,r.data)
  }else if(persona&&esDe33(t,persona.id)){
   const reportado=nuevo==='pendiente'?'aceptada':nuevo;
   if(!['aceptada','en_curso','bloqueada','completada'].includes(reportado))throw Error('ese estado lo cambia coordinación');
   const {error}=await client.from('vv_avances_tarea').insert({tarea_id:t.id,persona_id:persona.id,estado_reportado:reportado,comentario,horas:0,reportado_por:real?.user?.id});
   if(error)throw error
   const guardada=await enviar33(client.from('vv_tareas_proyecto').select('estado,fecha_real,actualizado').eq('proyecto_id',t.proyecto_id).eq('id',t.id))
   if(guardada.error)throw Error(errorPanel(guardada.error))
   Object.assign(t,guardada.data)
  }else throw Error('solo coordinación del proyecto o la persona asignada pueden moverla');
  if(t.estado==='completada'){celebrar(t)}else aviso('«'+t.titulo+'» ahora está en '+vvTabEstadosTarea[t.estado].toLowerCase()+'.');
 }
 // Solo tareas abiertas de proyectos. Las del colectivo tienen un circuito propio.
 const vigenteLibre=a=>['coordinacion','colaboracion','edicion','voluntariado'].includes(a.rol)&&(!a.vence||a.vence>=vvHoyPanel())
 const participoLibre=id=>!!persona&&asignaciones.some(a=>a.proyecto_id===id&&a.persona_id===persona.id&&vigenteLibre(a))
 const repartoLibre=id=>auth?.rol==='admin'||asignaciones.some(a=>a.proyecto_id===id&&a.persona_id===persona?.id&&a.rol==='coordinacion'&&vigenteLibre(a))
 const sinResponsable=t=>!t.tiene_responsable&&!t.asignado_a&&!t.responsables?.length
 const enProceso=new Set()
 let resultadoLibre=null
 function porAsignar(){
  titulo.textContent='Tareas por asignar'
  const disponibles=proyectos.filter(p=>p.activo!==false&&!archivos31.has(p.id)&&(participoLibre(p.id)||repartoLibre(p.id)))
  const ids=new Set(disponibles.map(p=>p.id))
  const cab=nodo('div','','vv-libres-filtros',contenido)
  const label=nodo('label','Proyecto',null,cab)
  const selector=nodo('select','','',label)
  selector.append(new Option('Todos mis proyectos',''))
  for(const p of disponibles)selector.append(new Option(p.nombre,p.id))
  selector.value=ids.has(estado.proyectoLibre)?estado.proyectoLibre:''
  selector.onchange=()=>{estado.proyectoLibre=selector.value;resultadoLibre=null;pintar()}
  const actividadesPorId=new Map(actividades.map(a=>[a.id,a]))
  const lista=tareas.filter(t=>vvIdsTarea01100(t).some(id=>ids.has(id))&&!t.colectivo&&sinResponsable(t)
   &&['pendiente','aceptada','en_curso','bloqueada'].includes(t.estado)
   &&(!selector.value||vvEnProyecto01100(t,selector.value))
   &&(coincide(t)||[t.descripcion,actividadesPorId.get(t.actividad_id)?.titulo].some(s=>s?.toLowerCase().includes(estado.buscar)))
  ).sort(ordenEnfoque)
  nodo('p',lista.length===1?'1 tarea disponible':lista.length+' tareas disponibles','vv-tab-gris',cab)
  if(resultadoLibre){
   const aviso=nodo('div',resultadoLibre.texto,'vv-libre-aviso',contenido)
   aviso.role=resultadoLibre.error?'alert':'status'
   if(resultadoLibre.mia)boton(aviso,'Ver mis tareas',()=>{estado.vista='mio';pintar()},'vv-tab-subvista')
  }
  if(errorMem31){nodo('p','No pudimos comprobar qué proyectos siguen abiertos. Actualiza el tablero.','vv-tab-vacio',contenido);return}
  if(!lista.length){nodo('p','No hay tareas por asignar con estos filtros.','vv-tab-vacio',contenido);return}
  const grid=nodo('div','','vv-libres',contenido)
  for(const t of lista){
   const id=t.proyecto_id
   const card=nodo('article','','vv-tab-caja vv-libre',grid)
   if(t.conjunta)marcasTarea(card,t);else{const proyecto=nodo('strong',nombreProyecto(id),'vv-libre-proyecto',card);inicial(proyecto,id)}
   nodo('h2',tituloInterno(t),null,card)
   const act=actividadesPorId.get(t.actividad_id)
   if(act?.proyecto_id===id)nodo('p','Actividad · '+tituloInterno(act),null,card)
   const datos=[t.fecha_limite?'Vence el '+vvDM28(t.fecha_limite):'Sin fecha límite',
    t.prioridad&&'Prioridad '+(vvTabPrioridad[t.prioridad]||t.prioridad).toLowerCase(),
    vvTabEnergia[t.energia]?.[1],vvTabEstadosTarea[t.estado]]
   nodo('p',datos.filter(Boolean).join(' · '),'vv-tab-gris',card)
   const texto=t.descripcion?.trim()
   if(texto)nodo('p',texto.length>180?texto.slice(0,177)+'…':texto,null,card)
   if(t.conjunta){
    if(t.puede_editar)boton(card,'Asignar tarea conjunta',()=>formularioTarea(t),'vv-tab-subvista')
    else nodo('p','La coordinación de los proyectos vinculados asigna esta tarea.','vv-tab-gris',card)
    continue
   }

   const acciones=nodo('div','','vv-libre-acciones',card)
   const msg=nodo('p','','vv-libre-error',card);msg.role='alert'
   if(participoLibre(id))vvAyudaMarca(boton(acciones,'Yo lo hago',()=>tomarLibre(t,null,acciones,msg),'vv-tab-primario'),'tomar')
   if(repartoLibre(id)){
    const equipo=new Map()
    for(const m of miembros)if(m.proyecto_id===id&&m.persona&&m.persona.estado==='activo'&&vigenteLibre(m)&&m.persona_id!==persona?.id)equipo.set(m.persona_id,m.persona.nombre)
    if(equipo.size){
     const form=nodo('form','','',acciones)
     const campo=nodo('label','Asignar a otra persona',null,form)
     const sel=nodo('select','','',campo)
     sel.append(new Option('Elige integrante',''))
     for(const [pid,nombre] of equipo)sel.append(new Option(nombre,pid))
     const guardar=nodo('button','Asignar','vv-tab-subvista',form)
     guardar.type='submit';guardar.disabled=true
     sel.onchange=()=>{guardar.disabled=!sel.value}
     form.onsubmit=e=>{e.preventDefault();if(sel.value)tomarLibre(t,sel.value,acciones,msg)}
    }
   }
   if(enProceso.has(t.id)){acciones.inert=true;msg.textContent='Guardando…'}
  }
 }
 async function tomarLibre(t,destino,acciones,msg){
  if(enProceso.has(t.id)||!sinResponsable(t)||!app.isConnected)return
  const esperado=destino||persona?.id
  if(!esperado||!(destino?repartoLibre(t.proyecto_id):participoLibre(t.proyecto_id)))return
  enProceso.add(t.id);acciones.inert=true;msg.textContent='Guardando…'
  let confirmada=false
  try{
   const r=await client.rpc('vv_asignar_tarea_libre',{p_proyecto:t.proyecto_id,p_tarea:t.id,p_persona:destino})
   if(r.error)throw r.error
   if(r.data!==esperado)throw Error('No se confirmó la asignación. Actualiza el tablero.')
   confirmada=true
   const lectura=await enviar33(client.from('vv_tareas_proyecto').select('*').eq('proyecto_id',t.proyecto_id).eq('id',t.id))
   if(lectura.error)throw lectura.error
   const fila=lectura.data
   if(fila?.id!==t.id||fila.proyecto_id!==t.proyecto_id||fila.asignado_a!==esperado||fila.responsables?.length!==1||fila.responsables[0]!==esperado)
    throw Error('La asignación cambió antes de verificarla. Actualiza el tablero.')
   tareas=tareas.map(x=>x.id===t.id?fila:x)
   if(!destino)estado.proyectosOcultos.delete(t.proyecto_id)
   resultadoLibre={mia:!destino,texto:destino?'Tarea asignada a '+(personas.get(destino)||'la persona elegida')+'.':'«'+t.titulo+'» ya está en tus tareas.'}
  }catch(e){
   const conflicto=e?.code==='P0002'
   const texto=(confirmada?'Se guardó, pero no se pudo verificar. ':conflicto?'':'No se pudo asignar. ')+errorPanel(e)
   if(!confirmada&&!conflicto&&msg.isConnected){msg.textContent=texto;acciones.inert=false;return}
   resultadoLibre={error:true,texto}
   if(confirmada||conflicto){
    tareas=tareas.filter(x=>x.id!==t.id)
    try{await cargar()}catch(error){resultadoLibre.texto+=' '+errorPanel(error)}
   }
  }finally{enProceso.delete(t.id)}
  if(!app.isConnected||window.__vvAccesoReal!==real)return
  pintarFiltros();pintar()
  if(estado.vista!=='porAsignar')aviso(resultadoLibre.texto)
  else contenido.querySelector('.vv-libre-aviso')?.scrollIntoView({block:'nearest'})
 }

 function tablero(){
  titulo.textContent='Tablero de tareas';
  const grid=nodo('div','','vv-tab-kanban',contenido),ts=tareasVisibles();
  for(const [id,nombre,estados] of vvTabColumnas){
   const col=nodo('div','','vv-tab-columna',grid);col.dataset.col=id;
   const lista=ts.filter(t=>estados.includes(t.estado));
   const cab=nodo('div','','vv-tab-columna-cab',col);nodo('strong',nombre,null,cab);nodo('span',String(lista.length),'vv-tab-cuenta',cab);
   col.ondragover=e=>{e.preventDefault();col.classList.add('vv-tab-encima')};col.ondragleave=()=>col.classList.remove('vv-tab-encima');
   col.ondrop=async e=>{e.preventDefault();col.classList.remove('vv-tab-encima');const t=tareas.find(x=>x.id===e.dataTransfer.getData('text/plain'));if(!t)return;
    try{await cambiarEstado(t,estados[0])}catch(err){aviso('No se pudo mover: '+err.message)}pintar()};
   for(const t of lista){
    const c=nodo('article','','vv-tab-tarjeta',col);c.draggable=!t.conjunta||puedeCambiarTarea(t);c.style.setProperty('--c',colorDe(t.proyecto_id));
    c.ondragstart=e=>{e.dataTransfer.setData('text/plain',t.id);c.classList.add('vv-tab-arrastra')};c.ondragend=()=>c.classList.remove('vv-tab-arrastra');
    marcasTarea(c,t);
    const tt=nodo('button',tituloInterno(t),'vv-tab-tarjeta-titulo',c);tt.type='button';tt.onclick=()=>detalle(t,'tarea');
    const meta=nodo('div','','vv-tab-meta',c);
    nodo('span','● '+vvTabPrioridad[t.prioridad],'vv-tab-prio vv-tab-prio-'+t.prioridad,meta);
    if(t.fecha_limite)vvRotularIcono(nodo('span','',null,meta),'Vence el '+vvTabCorta(vvTabFecha(t.fecha_limite)),'calendar-days');
    if(t.asignado_a)vvRotularIcono(nodo('span','',null,meta),nombres33(t)||'Asignada','user');
    if(vvTabEnergia[t.energia])nodo('span',vvTabEnergia[t.energia][0]+' '+vvTabEnergia[t.energia][1].toLowerCase(),'vv-tab-energia',meta);
    if(vvTabTipos[t.tipo])vvRotularIcono(nodo('span','',null,meta),vvTabTipos[t.tipo][1],vvTabTipos[t.tipo][0]);
    if((t.pasos||[]).length)vvRotularIcono(nodo('span','',null,meta),vvPorcentaje(t.pasos.filter(x=>x.hecho).length,t.pasos.length)+'% de pasos','square-check');
    // Alternativa al arrastre, para teclado y pantallas táctiles.
    if(t.conjunta&&!puedeCambiarTarea(t))continue;
    const mover=nodo('select','','vv-tab-mover',c);mover.setAttribute('aria-label','Mover «'+t.titulo+'» a otra columna');
    nodo('option','Mover a…',null,mover).value='';
    for(const [cid,cn,ce] of vvTabColumnas)if(cid!==id){const o=nodo('option',cn,null,mover);o.value=ce[0]}
    mover.onchange=async()=>{try{await cambiarEstado(t,mover.value)}catch(err){aviso('No se pudo mover: '+err.message)}pintar()};
   }
   if(!lista.length)nodo('p','Arrastra aquí una tarea.','vv-tab-gris',col);
  }
 }
 function lista(){
  titulo.textContent='Lista';
  const etiqueta=nodo('label','','vv-tab-mio',contenido)
  const ver=nodo('input','','',etiqueta);ver.type='checkbox';ver.checked=!!estado.verCanceladas
  nodo('span','Incluir tareas canceladas',null,etiqueta)
  ver.onchange=()=>{estado.verCanceladas=ver.checked;pintar()}
  const ts=[...tareasVisibles(ver.checked)].sort((a,b)=>(a.fecha_limite||'9999').localeCompare(b.fecha_limite||'9999'));
  const porActividad=new Map(actividades.map(a=>[a.id,a]))
  const caja=nodo('div','','vv-tab-tabla-caja',contenido);
  const tabla=nodo('table','','vv-tab-tabla vv-lista-tareas',caja);
  const cab=nodo('tr','','',nodo('thead','','',tabla));for(const h of ['Tarea','Persona','Proyecto','Actividad','Vence','Energía','Tipo','Estado'])nodo('th',h,null,cab);
  const cuerpo=nodo('tbody','','',tabla),hoy=vvDiaPanel();
  for(const t of ts){
   const tr=nodo('tr','','',cuerpo);const b=nodo('button',tituloInterno(t),'vv-tab-link',nodo('td','','',tr));b.type='button';b.onclick=()=>detalle(t,'tarea');
   nodo('td',nombres33(t)||'Sin asignar',null,tr)
   const tp=nodo('td','','',tr);
   if(t.conjunta)marcasTarea(tp,t);else{inicial(tp,t.proyecto_id);tp.append(' '+nombreProyecto(t.proyecto_id))}
   tr.dataset.tarea=t.id
   const actividad=porActividad.get(t.actividad_id)
   const celda=nodo('td',actividad?'':'—',null,tr)
   if(actividad)boton(celda,tituloInterno(actividad),()=>detalle(actividad,'actividad'),'vv-tab-link')

   const v=nodo('td',t.fecha_limite?vvTabCorta(vvTabFecha(t.fecha_limite)):'—',null,tr);if(t.fecha_limite&&vvTabFecha(t.fecha_limite)<hoy&&t.estado!=='completada')v.className='vv-tab-atrasada';
   nodo('td',vvTabEnergia[t.energia]?vvTabEnergia[t.energia][0]:'—','vv-tab-energia',tr);
   const tipo=vvTabTipos[t.tipo];if(tipo)vvRotularIcono(nodo('td','',null,tr),tipo[1],tipo[0]);else nodo('td','—',null,tr);
   nodo('span',vvTabEstadosTarea[t.estado],'vv-tab-estado vv-tab-estado-'+t.estado,nodo('td','','',tr));
   Array.from(tr.cells).forEach((td,i)=>td.dataset.campo=cab.cells[i].textContent)
  }
  if(!ts.length)nodo('p','No hay tareas con estos filtros.','vv-tab-vacio',contenido);
 }
 function gantt(){
  const inicio=vvTabLunes(vvTabSumar(estado.ancla,-7)),semanas=8,dias=semanas*7,fin=vvTabSumar(inicio,dias-1),hoy=vvDiaPanel();
  titulo.textContent='Calendario';{const r=document.createElement('p');r.className='vv-cal50-rango vv-gantt-rango';r.textContent='Gantt · '+vvTabCorta(inicio)+' a '+vvTabCorta(fin);contenido.prepend(r)}
  const caja=nodo('div','','vv-tab-gantt-caja',contenido),g=nodo('div','','vv-tab-gantt',caja);g.style.setProperty('--dias',dias);
  const esc=nodo('div','','vv-tab-gantt-escala',g);nodo('span','',null,esc);
  const reg=nodo('div','','vv-tab-gantt-semanas',esc);
  for(let s=0;s<semanas;s++)nodo('span',vvTabCorta(vvTabSumar(inicio,s*7)),null,reg);
  const pos=d=>Math.max(0,Math.min(dias,Math.round((vvTabDia(d)-inicio)/864e5)));
  // Solo actividades con duración; las tareas se ven en Calendario y Mis tareas.
  const as=actividadesVisibles();
  const grupos=new Set(as.map(a=>a.proyecto_id).filter(id=>id&&!estado.proyectosOcultos.has(id)))
  for(const id of grupos){
   const p={id,nombre:nombreProyecto(id)}
   const ap=as.filter(a=>{const r=vvCal50Rango(a);return a.proyecto_id===p.id&&r&&r[0]<=fin&&r[1]>=inicio})
   if(!ap.length)continue;
   const gp=nodo('div','','vv-tab-gantt-grupo',g);const pn=nodo('strong',p.nombre,null,gp);inicial(pn,p.id);
   // Cada tarea tiene su propia fila para que no se tapen los hitos coincidentes.
   const filas=ap.map(a=>['actividad',a])
   for(const [tipo,x] of filas){
    const fila=nodo('div','','vv-tab-gantt-fila',g);{const nm=nodo('span','','vv-tab-gantt-nombre',fila);nodo('strong',tituloInterno(x),null,nm);const q=x.responsable_id?personas.get(x.responsable_id):null;const r0=vvCal50Rango(x);nodo('small',[q,r0?vvTabCorta(r0[0])+(r0[1]>r0[0]?' a '+vvTabCorta(r0[1]):''):''].filter(Boolean).join(' · '),null,nm)}
    const pista=nodo('div','','vv-tab-gantt-pista',fila);
    const hp=pos(hoy);if(hoy>=inicio&&hoy<=fin){const l=nodo('i','','vv-tab-gantt-hoy',pista);l.style.left=(hp/dias*100)+'%'}
    if(tipo==='actividad'){
     const rango=vvCal50Rango(x);if(!rango)continue;const [i,f]=rango;if(f<inicio||i>fin)continue;
     const b=nodo('button','','vv-tab-gantt-barra',pista);b.type='button';b.style.left=(pos(i)/dias*100)+'%';b.style.width=Math.min(dias-pos(i),pos(f)-pos(i)+1)/dias*100+'%';b.style.background=colorDe(x.proyecto_id);
     b.title=x.titulo+' · '+vvTabCorta(i)+(f>i?' a '+vvTabCorta(f):'');b.onclick=()=>detalle(x,'actividad');
     b.setAttribute('aria-label',b.title);b.dataset.fechaInicio=vvTabIso(i);b.dataset.fechaFin=vvTabIso(f)


    }else{
     const d=vvTabFecha(x.fecha_limite);if(d<inicio||d>fin)continue;const m=nodo('button','◆','vv-tab-gantt-hito'+(x.estado==='completada'?' vv-tab-hecho':''),pista);m.type='button';m.style.color=colorDe(id);m.style.left=((pos(d)+0.5)/dias*100)+'%';m.title='Tarea: '+x.titulo+' · vence '+vvTabCorta(d);m.onclick=()=>detalle(x,'tarea');
    }
   }
  }
  nodo('p','Cada barra es una actividad, de su inicio a su fin, con el color de su proyecto. La línea naranja es hoy. Las tareas se ven en Calendario y Mis tareas.','vv-tab-gris',contenido);
 }

 // Celebración breve al completar una tarea (sin movimiento en modo calma o con «reducir movimiento»).
 function celebrar(t){
  aviso('🎉 ¡Lo lograste! «'+t.titulo+'» quedó completada.');
  const b=nodo('div','','vv-tab-brote',app);b.setAttribute('aria-hidden','true');b.textContent='🌱';setTimeout(()=>b.remove(),1600);
 }
 const mias=()=>persona?tareas.filter(t=>esDe33(t,persona.id)&&t.estado!=='cancelada'&&!estado.proyectosOcultos.has(t.proyecto_id)):[];
 const completadaEn=t=>t.estado==='completada'&&t.fecha_real?vvTabFecha(t.fecha_real):null;
 // Orden para «Empieza por aquí»: atrasadas, luego las que vencen antes, luego prioridad y poca energía primero.
 const ordenEnfoque=vvEnfoqueOrden;
 // Orden estable para que cada equipo reconstruya las mismas especies a partir de las tareas del servidor.
 const hechasEnOrden=()=>persona?tareas.filter(t=>esDe33(t,persona.id)&&t.estado==='completada').sort((a,b)=>String(a.fecha_real||'').localeCompare(String(b.fecha_real||''))||String(a.id).localeCompare(String(b.id))).map(t=>t.id):[];
 const tituloDeMia=id=>{const t=tareas.find(x=>x.id===id&&esDe33(x,persona?.id));return t?tituloInterno(t):''};
 function mio(){
  if(!persona)return
  titulo.textContent='Mis tareas';
  const hoy=vvDiaPanel(),lunes=vvTabLunes(hoy),domingo=vvTabSumar(lunes,6),mes0=new Date(hoy.getFullYear(),hoy.getMonth(),1);
  nodo('p','Mi avance · '+vvAvancePanel(mias())+' · Solo cuentan mis tareas asignadas. Las canceladas se excluyen.','vv-avance-personal',contenido)
  const abiertas=mias().filter(t=>t.estado!=='completada').sort(ordenEnfoque);
  const hechas=mias().filter(t=>t.estado==='completada');
  const fila=nodo('div','','vv-tab-fila vv-tab-fila-mio',contenido);
  // Para hoy
  const hoyCaja=nodo('article','','vv-tab-caja vv-tab-enfoque',fila);vvAyudaMarca(nodo('h2','Tareas asignadas a mí',null,hoyCaja),'tareas');
  const accionesEnfoque=nodo('div','','vv-enfoque-acciones',hoyCaja)
  vvGloboSiempre017(vvAyudaMarca(vvRotularIcono(boton(accionesEnfoque,'Modo Enfoque',()=>enfoque(),'vv-enfoque-entrada'),'Modo Enfoque','focus'),'enfoque'),'Elige una tarea y un tiempo para concentrarte.')
  boton(accionesEnfoque,'Mis tareas para hoy',()=>enfoque(null,true),'vv-tab-subvista')
  const ayudaDesdeTareas=modo=>vvNav30.abrir('ayuda',()=>vvTablero('ayuda',{ayudaSoporte:{modo,origen:soporteOrigen()}}));
  vvRotularIcono(boton(accionesEnfoque,'Ayuda',()=>ayudaDesdeTareas('buscar'),'vv-tab-subvista'),'Ayuda','circle-help');
  vvRotularIcono(boton(accionesEnfoque,'Ver opciones para pausar hoy',()=>ayudaDesdeTareas('cuidados'),'vv-tab-subvista'),'Ver opciones para pausar hoy','pause');
  const memoria=vvEnfoqueMemoria(real.user.id,()=>sessionStorage).datos
  const hoyElegidas=memoria.hoy?.dia===vvHoyPanel()?abiertas.filter(t=>(memoria.hoy.ids||[]).includes(t.id)).slice(0,3):[]
  if(hoyElegidas.length){const l=nodo('ul','','vv-enfoque-hoy-lista',hoyCaja);for(const t of hoyElegidas)nodo('li',tituloInterno(t),null,l)}
  if(!abiertas.length)nodo('p','No tienes tareas pendientes. Tómate un respiro. 🌿','vv-tab-gris',hoyCaja);
  if(abiertas.length)nodo('p',abiertas.length===1?'1 tarea pendiente en los proyectos visibles.':abiertas.length+' tareas pendientes en los proyectos visibles.','vv-tab-gris',hoyCaja)
  const tramos=new Map([['Hoy',[]],['Esta semana',[]],['Después',[]],['Vencidas',[]]])
  const dia=vvTabIso(hoy),fin=vvTabIso(domingo)
  for(const t of abiertas){const f=t.fecha_limite;tramos.get(!f||f>fin?'Después':f<dia?'Vencidas':f===dia?'Hoy':'Esta semana').push(t)}
  if(abiertas.length&&!tramos.get('Hoy').length){const donde=[...tramos].filter(([n,l])=>n!=='Hoy'&&l.length).map(([n,l])=>{const sf=n==='Después'?l.filter(t=>!t.fecha_limite).length:0;return n+' ('+l.length+(sf?', '+(sf===l.length?'sin fecha':sf+' sin fecha'):'')+')'});nodo('p','Hoy no tienes tareas con fecha. Tus pendientes están en '+donde.join(', ')+'.','vv-mio-donde017',hoyCaja)}
  const filasPausa=[]
  for(const [nombre,lista] of tramos){
   const grupo=nodo('details','','vv-mio-grupo',hoyCaja);grupo.open=nombre==='Hoy'||nombre==='Vencidas'||nombre==='Esta semana'&&tramos.get('Hoy').length===0
   nodo('summary',nombre+' · '+lista.length+(lista.length===1?' tarea':' tareas'),null,grupo)
   if(!lista.length)nodo('p','No hay tareas en este grupo.','vv-tab-gris',grupo);
   lista.forEach((t,i)=>{
   const b=nodo('button','','vv-tab-item'+(i===0?' vv-tab-primera':''),grupo);b.type='button';b.onclick=()=>detalle(t,'tarea');
   inicial(b,t.proyecto_id);
   const tx=nodo('span','','',b);nodo('strong',tituloInterno(t),null,tx);filasPausa.push([t.id,tx]);
   nodo('small',[vvTabEnergia[t.energia]?.[0],t.fecha_limite?'vence '+vvTabCorta(vvTabFecha(t.fecha_limite)):'',(t.pasos||[]).length?vvPorcentaje(t.pasos.filter(x=>x.hecho).length,t.pasos.length)+'% de pasos':''].filter(Boolean).join(' · '),null,tx);
   if(t.colectivo)nodo('small',nombreProyecto(t.proyecto_id),null,tx)
   if(t.fecha_limite&&vvTabFecha(t.fecha_limite)<hoy)nodo('em','Atrasada','vv-tab-atrasada',b);
  });
  }
  const xs=vvAyudaContexto();if(xs?.personal)vvSoporteInicio(hoyCaja,xs,filasPausa);

  // La carga considera todas las tareas personales, aunque se oculte su proyecto en una vista.
  const enCaja=vvAyudaMarca(nodo('article','','vv-tab-caja vv-mio-energia017',fila),'google');vvRotularIcono(nodo('h2','Mi energía esta semana',null,enCaja),'Mi energía esta semana','calendar-clock');
  const propiasEnergia=tareas.filter(t=>esDe33(t,persona.id));
  const proyectosEnergia=proyectos.filter(p=>p.activo!==false&&!archivos31.has(p.id)&&asignaciones.some(a=>a.proyecto_id===p.id&&['coordinacion','edicion','colaboracion','voluntariado'].includes(a.rol)&&(!a.vence||a.vence>=vvHoyPanel())));
  vvEnergiaSemana(enCaja,{client,user:real?.user?.id,tareas:propiasEnergia,hoy:vvTabIso(hoy),lunes:vvTabIso(lunes),domingo:vvTabIso(domingo),proyectos:proyectosEnergia,nodo,boton});
  // Logros
  const logCaja=nodo('article','','vv-tab-caja vv-tab-logros',fila);nodo('h2','Lo que has logrado',null,logCaja);
  const semana=hechas.filter(t=>completadaEn(t)&&completadaEn(t)<=hoy&&completadaEn(t)>=lunes).length,delMes=hechas.filter(t=>completadaEn(t)&&completadaEn(t)<=hoy&&completadaEn(t)>=mes0).length;
  // Especies ganadas: se ven aquí y en el lateral de Enfoque. Se suman las tareas completadas desde cualquier vista.
  const memoriaJardin=vvEnfoqueMemoria(real.user.id,()=>localStorage,vvEspeciesUnir)
  if(!memoriaJardin.error()&&(vvEspeciesConciliar(memoriaJardin.datos,hechasEnOrden())||[]).length)memoriaJardin.guarda()
  vvLogrosEnfoque(logCaja,memoriaJardin.datos,{hoy:vvHoyPanel(),semana:[0,1,2,3,4,5,6].map(i=>vvTabIso(vvTabSumar(lunes,i))),completadas:hechas.length,estaSemana:semana,esteMes:delMes,tareaDe:tituloDeMia})
  const aMiCargo=actividades.filter(a=>a.responsable_id===persona.id&&!['cancelada','completada'].includes(a.estado)).sort((a,b)=>(a.fecha_inicio||'9999').localeCompare(b.fecha_inicio||'9999'));
  if(aMiCargo.length){const cajaAct=nodo('article','','vv-tab-caja',contenido);cajaAct.style.marginTop='16px';nodo('h2','Actividades a mi cargo',null,cajaAct);
   for(const a of aMiCargo){const b=nodo('button','','vv-tab-item',cajaAct);b.type='button';b.onclick=()=>detalle(a,'actividad');
    inicial(b,a.proyecto_id);
    const tx=nodo('span','','',b);nodo('strong',tituloInterno(a),null,tx);
    nodo('small',nombreProyecto(a.proyecto_id)+(a.fecha_inicio?' · '+vvLarga28(a.fecha_inicio):' · Sin fecha')+' · Responsable, tú',null,tx)}}
  // Mis próximas actividades y calendario
  const misAct=vvProximas(actividadesVisibles()).filter(a=>(tareas.some(t=>t.actividad_id===a.id&&esDe33(t,persona?.id))||asignaciones.some(x=>x.proyecto_id===a.proyecto_id))).slice(0,5);
  const calCaja=nodo('article','','vv-tab-caja',contenido);calCaja.style.marginTop='16px';nodo('h2','Mis próximas actividades',null,calCaja);
  if(!misAct.length)nodo('p','No hay actividades próximas en tus proyectos.','vv-tab-gris',calCaja);
  for(const a of misAct){const li=nodo('div','','vv-tab-item',calCaja);const f=vvTabFecha(a.fecha_inicio);
   const cal=nodo('span','','vv-tab-cal',li);inicial(li,a.proyecto_id);fondoProyecto(cal,a.proyecto_id);nodo('b',f?String(f.getDate()):'—',null,cal);nodo('small',f?f.toLocaleDateString('es-MX',{month:'short'}):'',null,cal);
   const tx=nodo('span','','',li);nodo('strong',tituloInterno(a),null,tx);nodo('small',nombreProyecto(a.proyecto_id)+(a.ubicacion?' · '+a.ubicacion:'')+(a.responsable_id===persona.id?' · A tu cargo':a.responsable_id?' · Responsable, '+(personas.get(a.responsable_id)||'integrante'):''),null,tx);
   const g=vvTabGoogle(a,'actividad');if(g){const l=nodo('a','📅 Google Calendar','vv-tab-cal-link',li);l.href=g;l.target='_blank';l.rel='noopener noreferrer'}}
  const todas=[...misAct.map(a=>[a,'actividad']),...abiertas.filter(t=>t.fecha_limite).map(t=>[t,'tarea'])];
  if(todas.length)vvRotularIcono(boton(calCaja,'Descargar calendario (.ics)',()=>vvTabIcs(todas),'vv-tab-secundario'),'Descargar calendario (.ics)','download');
 }
 // Modo enfoque: una sola tarea en pantalla, con sus pasos y un temporizador opcional.
 function enfoque(t,listaHoy=false){
  if(!persona||!real?.user?.id||window.__vvAccesoReal?.user?.id!==real.user.id)return
  const tareas=mias().filter(x=>x.estado!=='completada').sort(ordenEnfoque)
  const d=ventana('Enfoque')
  vvEnfoqueMontar(d,{tareas,usuario:real.user.id,hoy:vvHoyPanel(),tareaId:t?.id,listaHoy,completadas:hechasEnOrden(),tareaDe:tituloDeMia,diaActual:vvHoyPanel,
   inicial,nombre:nombreProyecto,titulo:tituloInterno,
   // Vista sencilla: el aporte al ecosistema del equipo (vvEnfoqueRPC) vuelve cuando 01800 esté aplicada y el Ecosistema definido.
   marcar:async(x,estado)=>{
    if(!app.isConnected||window.__vvAccesoReal?.user?.id!==real.user.id||!mias().some(a=>a.id===x.id))throw Error('Ya no tienes acceso a esta tarea. Recarga el tablero.')
    if(!puedeCambiarTarea(x))throw Error('No puedes cambiar el estado de esta tarea. Pide a coordinación que lo haga.')
    await cambiarEstado(x,estado)
    if(x.estado!==estado)throw Error('No se confirmó el cambio de estado. Recarga el tablero antes de reintentar.')
   }})
  d.addEventListener('close',()=>{if(app.isConnected)pintar()},{once:true})
 }
 function pintarPasos(padre,t){
  const pasos=t.pasos||[];if(!pasos.length)return;
  nodo('h3','Pasos',null,padre);const ul=nodo('ul','','vv-tab-pasos',padre);
  const puede=puedeCambiarTarea(t);
  pasos.forEach((p,i)=>{const li=nodo('li','','',ul);const l=nodo('label','','',li);const c=nodo('input','','',l);c.type='checkbox';c.checked=!!p.hecho;c.disabled=!puede;nodo('span',p.texto,null,l);
   c.onchange=async()=>{
    if(t.conjunta){
     const marcado=c.checked
     c.disabled=true
     try{
      await guardarConjunta(t,t.proyectos_ids,{pasos:(t.pasos||[]).map((x,j)=>j===i?{...x,hecho:marcado}:x)})
      await cargar()
      const fresca=tareas.find(x=>x.id===t.id)
      if(fresca)Object.assign(t,fresca)
     }catch(e){c.checked=!marcado;nodo('p','No se pudo marcar el paso. '+errorPanel(e),'err28',li).role='alert'}
     finally{c.disabled=false}
     return
    }
    const r=await client.rpc('vv_marcar_paso',{p_tarea:t.id,p_indice:i,p_hecho:c.checked});
    if(r.error){c.checked=!c.checked;aviso('No se pudo marcar el paso: '+r.error.message);return}
    t.pasos=Array.isArray(r.data)?r.data:pasos.map((x,j)=>j===i?{...x,hecho:c.checked}:x);
    if(t.pasos.every(x=>x.hecho))aviso('✨ Hiciste todos los pasos. ¿Marcas la tarea como completada?');}});
 }
 // Equipo y cuidados: carga de cada persona en un proyecto, para repartir mejor.
 function equipo(fijo){
  titulo.textContent='Equipo y cuidados';if(fijo)estado.proyectoEquipo=fijo;
  const opciones=gestionables().filter(x=>!fijo||x.id===fijo);if(!opciones.length){nodo('p','Esta vista es para coordinación y edición de proyectos.','vv-tab-vacio',contenido);return}
  if(!opciones.some(p=>p.id===estado.proyectoEquipo))estado.proyectoEquipo=opciones[0].id;
  const sel=nodo('select','','vv-tab-selector',contenido);sel.setAttribute('aria-label','Proyecto');for(const p of opciones){const o=nodo('option',p.nombre,null,sel);o.value=p.id}sel.hidden=!!fijo;if(fijo)sel.remove();sel.value=estado.proyectoEquipo;sel.onchange=()=>{estado.proyectoEquipo=sel.value;pintar()};
  const id=estado.proyectoEquipo,hoy=vvDiaPanel(),domingo=vvTabSumar(vvTabLunes(hoy),6),proxDom=vvTabSumar(domingo,7),mes0=new Date(hoy.getFullYear(),hoy.getMonth(),1);
  const tp=tareas.filter(t=>vvEnProyecto01100(t,id)&&t.estado!=='cancelada'),abiertas=tp.filter(t=>t.estado!=='completada');
  const cifras=nodo('div','','vv-tab-cifras',contenido);
  for(const [n,t,cls] of [[abiertas.length,'tareas abiertas','lavanda'],[abiertas.filter(t=>t.fecha_limite&&vvTabFecha(t.fecha_limite)<hoy).length,'atrasadas','durazno'],[abiertas.filter(sinResponsable).length,'sin asignar','azul'],[tp.filter(t=>completadaEn(t)&&completadaEn(t)<=hoy&&completadaEn(t)>=mes0).length,'completadas este mes','lima']]){const c=nodo('div','','vv-tab-cifra vv-tab-'+cls,cifras);nodo('strong',String(n),null,c);nodo('span',t,null,c)}
  const caja=nodo('article','','vv-tab-caja',contenido);nodo('h2','Carga de energía por persona',null,caja);
  nodo('p','Suma de la energía de las tareas abiertas que vencen esta semana y la próxima. Sirve para repartir con cuidado, no para comparar.','vv-tab-gris',caja);
  const gente=[...new Set(miembros.filter(m=>m.proyecto_id===id).map(m=>m.persona_id))];
  for(const pid of gente){
   const suyas=abiertas.filter(t=>esDe33(t,pid)),esta=suyas.filter(t=>t.fecha_limite&&vvTabFecha(t.fecha_limite)<=domingo).reduce((n,t)=>n+vvTabPuntos(t),0),prox=suyas.filter(t=>t.fecha_limite&&vvTabFecha(t.fecha_limite)>domingo&&vvTabFecha(t.fecha_limite)<=proxDom).reduce((n,t)=>n+vvTabPuntos(t),0);
   const fila=nodo('div','','vv-tab-persona',caja);nodo('strong',personas.get(pid)||'Persona',null,fila);
   for(const [n,et] of [[esta,'esta semana'],[prox,'la próxima']]){const c=nodo('div','','vv-tab-carga',fila);const bat=nodo('div','','vv-tab-bateria',c);const ll=nodo('span','','',bat);ll.style.width=Math.min(100,n/12*100)+'%';ll.style.background=n<=4?'#cfe3a8':n<=9?'#f4cf6e':'#f2a98e';nodo('small',n+' pts · '+et,null,c)}
   const sd=semanaDe(pid,vvTabIso(vvTabLunes(hoy)));nodo('span',ausenteEn(pid,hoy)?'🌙 Hoy no disponible':sd?.descanso?'🌙 Semana de descanso':sd?'⏳ '+sd.horas+' h esta semana':'⏳ Sin registrar','vv-tab-gris',fila);
   const tipos=[...new Set(suyas.map(t=>vvTabTipos[t.tipo]?.[1]).filter(Boolean))].join(' ');nodo('span',suyas.length+' abiertas '+tipos,'vv-tab-gris',fila);
   if(esta>9||(sd&&(sd.descanso||sd.horas<esta)&&esta>0))nodo('em',sd?.descanso?'Descansa esta semana: ¿quién le apoya?':'Mucha carga: ¿repartimos?','vv-tab-atrasada',fila);
  }
  if(!gente.length)nodo('p','Este proyecto todavía no tiene personas asignadas.','vv-tab-gris',caja);
  if(asignaciones.some(a=>a.proyecto_id===id&&a.rol==='coordinacion'&&(!a.vence||a.vence>=vvHoyPanel())))void vvEnergiaEquipo(contenido,{client,proyecto:id,personas,nodo});
  const xs=vvAyudaContexto();if(xs?.proyectos.some(p=>p.id===id&&p.coord))void vvSoporteCoordinacion(caja,xs,id);
  const tipoCaja=nodo('article','','vv-tab-caja',contenido);tipoCaja.style.marginTop='16px';nodo('h2','Tipos de trabajo abiertos',null,tipoCaja);
  const conteo={};for(const t of abiertas)conteo[t.tipo||'sin']=(conteo[t.tipo||'sin']||0)+1;
  const chips=nodo('div','','vv-tab-insignias',tipoCaja);
  for(const [k,n] of Object.entries(conteo)){const tipo=vvTabTipos[k],chip=nodo('span','','vv-tab-insignia',chips);chip.textContent=(tipo?.[1]||'Sin tipo')+' · '+n;if(tipo)vvRotularIcono(chip,chip.textContent,tipo[0])}
  const sin=abiertas.filter(sinResponsable);
  if(sin.length){boton(tipoCaja,'Tareas por asignar',()=>{estado.proyectoLibre=id;estado.vista='porAsignar';pintar()},'vv-tab-subvista');for(const t of sin){const b=nodo('button',t.titulo+(vvTabEnergia[t.energia]?' · '+vvTabEnergia[t.energia][0]:''),'vv-tab-item',tipoCaja);b.type='button';b.onclick=()=>formularioTarea(t)}}
 }

 // ── Disponibilidad ──
 async function cargarDisponibilidad(){
  const gente=[...new Set([...miembros.map(m=>m.persona_id),persona?.id].filter(Boolean))];
  if(!gente.length){dispo={listo:true,falta:false,semanas:[],ausencias:[],ocupado:[],franjas:[]};return}
  const desde=vvTabIso(vvTabSumar(vvTabLunes(new Date()),-28)),hasta=vvTabIso(vvTabSumar(new Date(),180));
  const [a,b,c,d]=await Promise.all([
   client.from('vv_disponibilidad_semana').select('persona_id,semana,horas,descanso').in('persona_id',gente).gte('semana',desde),
   client.from('vv_no_disponible').select('id,persona_id,desde,hasta').in('persona_id',gente).gte('hasta',desde),
   client.from('vv_ocupado').select('id,persona_id,inicio,fin,origen').in('persona_id',gente).gte('fin',desde).lte('inicio',hasta+'T23:59:59'),
   client.from('vv_franjas_reunion').select('persona_id,semana,franjas').in('persona_id',gente).gte('semana',desde)
  ]);
  const falta=[a,b,c,d].some(r=>r.error);
  dispo={listo:true,falta,semanas:a.data||[],ausencias:b.data||[],ocupado:c.data||[],franjas:d.data||[]};
 }
 const genteVisible=()=>{if(esAliada)return persona?[persona.id]:[];const ids=new Set(miembros.filter(m=>!estado.proyectosOcultos.has(m.proyecto_id)&&(m.rol!=='aliada'||(m.permisos_aliada||[]).includes('disponibilidad'))).map(m=>m.persona_id));if(persona)ids.add(persona.id);return [...ids]};
 const franjaClave=(dia,h)=>vvTabIso(dia)+'T'+String(h).padStart(2,'0')+':00';
 const ausenteEn=(pid,dia)=>{const iso=vvTabIso(dia);return dispo.ausencias.some(x=>x.persona_id===pid&&x.desde<=iso&&x.hasta>=iso)};
 const ocupadoEn=(pid,dia,h)=>{const i=new Date(dia);i.setHours(h,0,0,0);const f=new Date(i.getTime()+3600000);return dispo.ocupado.some(x=>x.persona_id===pid&&new Date(x.inicio)<f&&new Date(x.fin)>i)};
 const franjasDe=(pid,semana)=>new Set(dispo.franjas.find(x=>x.persona_id===pid&&x.semana===semana)?.franjas||[]);
 const semanaDe=(pid,semana)=>dispo.semanas.find(x=>x.persona_id===pid&&x.semana===semana);
 const HORAS=[8,9,10,11,12,13,14,15,16,17,18,19,20,21];
 function disponibilidad(){
  titulo.textContent='Disponibilidad';
  const lunes=vvTabLunes(estado.ancla),sem=vvTabIso(lunes),fin=vvTabSumar(lunes,6);
  nodo('p','Semana del '+vvTabCorta(lunes)+' al '+vvTabCorta(fin)+'. Lo que registres aquí sirve para cuidarnos y agendar reuniones; nadie ve tus motivos ni los detalles de tu calendario.','vv-tab-gris',contenido);
  if(dispo.falta){nodo('p','Para guardar disponibilidad falta aplicar en Supabase el paso «Disponibilidad». Mientras tanto puedes ver el resto del tablero.','vv-tab-vacio',contenido);return}
  if(!persona){nodo('p','Tu cuenta no está vinculada a una persona del equipo, así que no puedes registrar disponibilidad.','vv-tab-vacio',contenido)}
  const fila=nodo('div','','vv-tab-fila vv-tab-fila-dispo',contenido);
  if(persona){
   // Horas que puedo dar esta semana
   const caja=nodo('article','','vv-tab-caja',fila);nodo('h2','Mi tiempo esta semana',null,caja);
   const actual=semanaDe(persona.id,sem)||{horas:0,descanso:false};
   const valor=nodo('strong',actual.descanso?'Semana de descanso':actual.horas+' horas','vv-tab-horas',caja);
   const rango=nodo('input','','vv-tab-rango',caja);rango.type='range';rango.min=0;rango.max=40;rango.step=1;rango.value=actual.horas;rango.disabled=actual.descanso;rango.setAttribute('aria-label','Horas que puedo dar al colectivo esta semana');
   nodo('p','Cuenta solo lo que de verdad puedes dar, sin culpa. Cambiarlo después también está bien.','vv-tab-gris',caja);
   const chips=nodo('div','','vv-tab-insignias',caja);
   for(const h of [2,5,10,20])boton(chips,h+' h',()=>guardarSemana(h,false),'vv-tab-chip');
   const desc=boton(chips,actual.descanso?'✓ Semana de descanso':'🌙 Semana de descanso',()=>guardarSemana(0,!actual.descanso),'vv-tab-chip');
   rango.oninput=()=>{valor.textContent=rango.value+' horas'};rango.onchange=()=>guardarSemana(+rango.value,false);
   async function guardarSemana(horas,descanso){
    const r=await client.from('vv_disponibilidad_semana').upsert({persona_id:persona.id,semana:sem,horas,descanso},{onConflict:'persona_id,semana'});
    if(r.error){aviso('No se pudo guardar: '+r.error.message);return}
    dispo.semanas=dispo.semanas.filter(x=>!(x.persona_id===persona.id&&x.semana===sem)).concat({persona_id:persona.id,semana:sem,horas,descanso});
    aviso(descanso?'🌙 Anotado: esta semana descansas. Cuidarte también es activismo.':'Anotado: '+horas+' horas esta semana.');pintar();
   }
   // Días o semanas sin disponibilidad
   const aus=nodo('article','','vv-tab-caja',fila);nodo('h2','Días sin disponibilidad',null,aus);
   const mias=dispo.ausencias.filter(x=>x.persona_id===persona.id).sort((a,b)=>a.desde.localeCompare(b.desde));
   if(!mias.length)nodo('p','No tienes días marcados.','vv-tab-gris',aus);
   for(const x of mias){const li=nodo('div','','vv-tab-item',aus);nodo('span',x.desde===x.hasta?vvTabCorta(vvTabFecha(x.desde)):vvTabCorta(vvTabFecha(x.desde))+' → '+vvTabCorta(vvTabFecha(x.hasta)),null,li);
    boton(li,'Quitar',async()=>{const r=await client.from('vv_no_disponible').delete().eq('id',x.id);if(r.error){aviso(r.error.message);return}dispo.ausencias=dispo.ausencias.filter(y=>y.id!==x.id);pintar()},'vv-tab-chip')}
   const f=nodo('div','','vv-tab-dos vv-tab-ausencia',aus);
   const de=campo(f,'Desde','date',vvTabIso(lunes)),ha=campo(f,'Hasta','date',vvTabIso(lunes));
   const accA=nodo('div','','vv-tab-acciones',aus);
   const agregar=async(d1,d2)=>{if(!d1||!d2||d2<d1){aviso('Revisa las fechas: «hasta» va después de «desde».');return}
    const r=await client.from('vv_no_disponible').insert({persona_id:persona.id,desde:d1,hasta:d2}).select('id,persona_id,desde,hasta').single();
    if(r.error){aviso('No se pudo guardar: '+r.error.message);return}dispo.ausencias.push(r.data);aviso('Anotado. Tu equipo verá solo que no estás disponible.');pintar()};
   boton(accA,'＋ Agregar',()=>agregar(de.value,ha.value),'vv-tab-primario');
   boton(accA,'Toda esta semana',()=>agregar(vvTabIso(lunes),vvTabIso(fin)));
   // Importar ocupado desde un calendario
   const cal=nodo('article','','vv-tab-caja',fila);nodo('h2','Ocupado según mi calendario',null,cal);
   nodo('p','Sube el archivo .ics de tu calendario. Solo se guardan las horas en que estás ocupada u ocupado; títulos, lugares e invitados no salen de tu computadora.','vv-tab-gris',cal);
   const ayuda=nodo('details','','vv-tab-ayuda',cal);nodo('summary','¿Cómo descargo el archivo de Google Calendar?',null,ayuda);
   nodo('p','En una computadora abre Google Calendar → ⚙ Configuración → Importar y exportar → Exportar. Se descarga un .zip; ábrelo y sube aquí el archivo .ics de tu calendario.',null,ayuda);
   const elegir=nodo('label','','vv-tab-chip vv-tab-elegir',cal);nodo('span','📂 Elegir archivo .ics',null,elegir);
   const entrada=nodo('input','','vv-tab-archivo',elegir);entrada.type='file';entrada.accept='.ics,text/calendar';entrada.setAttribute('aria-label','Archivo de calendario .ics');
   const mios=dispo.ocupado.filter(x=>x.persona_id===persona.id&&x.origen==='calendario');
   nodo('p',mios.length?mios.length+' bloques ocupados importados.':'Todavía no importas tu calendario.','vv-tab-gris',cal);
   entrada.onchange=async()=>{const archivo=entrada.files?.[0];if(!archivo)return;
    try{const hoy=vvTabSumar(vvTabLunes(new Date()),0),limite=vvTabSumar(hoy,90);
     const bloques=vvTabLeerIcs(await archivo.text(),hoy,limite).slice(0,500);
     const r=await client.rpc('vv_reemplazar_ocupado',{p_desde:hoy.toISOString(),p_hasta:limite.toISOString(),p_bloques:bloques.map(b=>({inicio:b.inicio.toISOString(),fin:b.fin.toISOString()}))});
     if(r.error)throw r.error;await cargarDisponibilidad();aviso('Listo: '+bloques.length+' bloques ocupados de los próximos 90 días. Solo se guardaron las horas.');pintar();
    }catch(err){aviso('No se pudo leer el calendario: '+(err.message||'revisa que sea un archivo .ics'))}};
  }
  // Horarios para reunirnos (como when2meet)
  const gente=genteVisible();
  const caja=nodo('article','','vv-tab-caja vv-tab-reunion',contenido);caja.style.marginTop='16px';
  nodo('h2','¿Cuándo podemos reunirnos?',null,caja);
  nodo('p','Toca o arrastra sobre las horas en que podrías reunirte esta semana. El color más intenso indica que más personas pueden. Las horas rayadas ya están ocupadas en tu calendario o marcadas sin disponibilidad.','vv-tab-gris',caja);
  const mis=persona?franjasDe(persona.id,sem):new Set();
  const dias=[...Array(7)].map((_,i)=>vvTabSumar(lunes,i));
  const conteo=(dia,h)=>{const k=franjaClave(dia,h);return gente.filter(pid=>!ausenteEn(pid,dia)&&!ocupadoEn(pid,dia,h)&&franjasDe(pid,sem).has(k))};
  const max=Math.max(1,gente.filter(pid=>dispo.franjas.some(x=>x.persona_id===pid&&x.semana===sem&&x.franjas.length)).length);
  const tabla=nodo('div','','vv-tab-rejilla',caja);tabla.setAttribute('role','grid');tabla.setAttribute('aria-label','Horas disponibles para reunión');
  nodo('span','','vv-tab-rej-esquina',tabla);
  for(const d of dias)nodo('span',d.toLocaleDateString('es-MX',{weekday:'short',day:'numeric'}),'vv-tab-rej-dia',tabla);
  let arrastre=null,cambios=false;
  const guardarFranjas=async()=>{if(!persona||!cambios)return;cambios=false;
   const lista=[...mis].sort();const r=await client.from('vv_franjas_reunion').upsert({persona_id:persona.id,semana:sem,franjas:lista},{onConflict:'persona_id,semana'});
   if(r.error){aviso('No se pudieron guardar tus horarios: '+r.error.message);return}
   dispo.franjas=dispo.franjas.filter(x=>!(x.persona_id===persona.id&&x.semana===sem)).concat({persona_id:persona.id,semana:sem,franjas:lista});
   aviso('Tus horarios quedaron guardados.');pintar()};
  for(const h of HORAS){
   nodo('span',h+':00','vv-tab-rej-hora',tabla);
   for(const d of dias){
    const k=franjaClave(d,h),c=nodo('button','','vv-tab-celda-h',tabla);c.type='button';
    const bloqueada=persona&&(ausenteEn(persona.id,d)||ocupadoEn(persona.id,d,h));
    const quienes=conteo(d,h);
    c.style.setProperty('--n',quienes.length/max);
    if(mis.has(k))c.classList.add('vv-tab-mia');if(bloqueada)c.classList.add('vv-tab-bloqueada');
    c.setAttribute('aria-pressed',mis.has(k)?'true':'false');
    c.setAttribute('aria-label',d.toLocaleDateString('es-MX',{weekday:'long',day:'numeric'})+' '+h+':00 · '+quienes.length+' de '+gente.length+' personas pueden'+(bloqueada?' · tú estás ocupada u ocupado':''));
    c.title=quienes.length+' de '+gente.length+(quienes.length?': '+quienes.map(pid=>personas.get(pid)||'Persona').join(', '):'');
    if(quienes.length)nodo('small',String(quienes.length),null,c);
    if(!persona||bloqueada){c.disabled=!persona;continue}
    const marcar=()=>{arrastre==='poner'?mis.add(k):mis.delete(k);c.classList.toggle('vv-tab-mia',mis.has(k));c.setAttribute('aria-pressed',mis.has(k)?'true':'false');cambios=true};
    c.onpointerdown=e=>{e.preventDefault();arrastre=mis.has(k)?'quitar':'poner';marcar()};
    c.onpointerenter=()=>{if(arrastre)marcar()};
    c.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();arrastre=mis.has(k)?'quitar':'poner';marcar();arrastre=null;guardarFranjas()}};
   }
  }
  if(window.__vvTabSoltar)document.removeEventListener('pointerup',window.__vvTabSoltar);
  window.__vvTabSoltar=()=>{if(arrastre){arrastre=null;guardarFranjas()}};
  document.addEventListener('pointerup',window.__vvTabSoltar);
  if(persona){const acc=nodo('div','','vv-tab-acciones',caja);
   boton(acc,'Copiar mis horarios de la semana pasada',async()=>{const ant=franjasDe(persona.id,vvTabIso(vvTabSumar(lunes,-7)));if(!ant.size){aviso('La semana pasada no marcaste horarios.');return}
    mis.clear();for(const k of ant){const d=vvTabSumar(vvTabFecha(k),7);mis.add(vvTabIso(d)+k.slice(10))}cambios=true;await guardarFranjas()});
   boton(acc,'Borrar mis horarios',async()=>{mis.clear();cambios=true;await guardarFranjas()})}
  // Mejores horarios: bloques seguidos con más personas
  const mejores=[];
  for(const d of dias){let ini=null,clave='',lista=[];
   for(const h of [...HORAS,99]){const q=h===99?[]:conteo(d,h),k=[...q].sort().join(',');
    if(q.length&&k===clave)continue;
    if(ini!==null&&lista.length)mejores.push({dia:d,desde:ini,hasta:h===99?HORAS.at(-1)+1:h,n:lista.length,lista});
    ini=q.length?h:null;clave=k;lista=q}}
  mejores.sort((a,b)=>b.n-a.n||(b.hasta-b.desde)-(a.hasta-a.desde));
  const mj=nodo('div','','vv-tab-mejores',caja);nodo('h3','Mejores horarios',null,mj);
  if(!mejores.length)nodo('p','Aún nadie marca horarios esta semana.','vv-tab-gris',mj);
  for(const m of mejores.slice(0,3)){const li=nodo('div','','vv-tab-item',mj);
   nodo('strong',m.dia.toLocaleDateString('es-MX',{weekday:'long',day:'numeric',month:'short'})+' · '+m.desde+':00 a '+m.hasta+':00',null,li);
   nodo('small',m.n+' de '+gente.length+' personas: '+m.lista.map(pid=>personas.get(pid)||'Persona').join(', '),null,li);
   const i=new Date(m.dia);i.setHours(m.desde,0,0,0);const f=new Date(m.dia);f.setHours(m.desde+1,0,0,0);
   const z=d=>d.toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';
   const l=nodo('a','📅 Proponer reunión','vv-tab-cal-link',li);l.target='_blank';l.rel='noopener noreferrer';
   l.href='https://calendar.google.com/calendar/render?'+new URLSearchParams({action:'TEMPLATE',text:'Reunión Volcán Vivo',dates:z(i)+'/'+z(f),details:'Horario elegido en el tablero de disponibilidad.'})}
 }

 // ── Ventanas: detalle y formularios ──
 function ventana(tituloVentana){
  const d=document.createElement('dialog');d.className='vv-tab-ventana';app.append(d);
  const cab=nodo('div','','vv-tab-ventana-cab',d);nodo('h2',tituloVentana,null,cab);vvRotularIcono(boton(cab,'Cerrar',()=>d.close(),'vv-tab-cerrar'),'Cerrar','x',true);
  d.addEventListener('close',()=>d.remove());d.showModal();return d;
 }
 const campo=(padre,etiqueta,tipo='text',valor='')=>{const l=nodo('label',etiqueta,'vv-tab-campo',padre);const i=nodo(tipo==='textarea'?'textarea':'input','','',l);if(tipo!=='textarea')i.type=tipo;i.value=valor??'';return i};
 const elegir=(padre,etiqueta,opciones,valor)=>{const l=nodo('label',etiqueta,'vv-tab-campo',padre);const s=nodo('select','','',l);for(const [v,t] of opciones){const o=nodo('option',t,null,s);o.value=v}if(valor!==undefined)s.value=valor??'';return s};
 const cuidadosDe=(d,x)=>{const partes=[vvTabEnergia[x.energia]?vvTabEnergia[x.energia][0]+' '+vvTabEnergia[x.energia][1]:'',vvTabTipos[x.tipo]?vvTabTipos[x.tipo][1]:'',x.duracion_min?'unos '+x.duracion_min+' min':''].filter(Boolean);if(partes.length)nodo('p',partes.join(' · '),'vv-tab-cuidados',d)};
 const calendarioDe=(d,x,tipo)=>{const g=vvTabGoogle(x,tipo);if(!g)return;const acc=nodo('div','','vv-tab-acciones',d);const l=nodo('a','📅 Agregar a Google Calendar','vv-tab-cal-link',acc);l.href=g;l.target='_blank';l.rel='noopener noreferrer';boton(acc,'⤓ Otro calendario (.ics)',()=>vvTabIcs([[x,tipo]]))};
 function detalle(x,tipo,{calendario=false}={}){
  const d=ventana(tituloInterno(x)),gest=x.conjunta?x.puede_editar===true:puedeGestionar(x.proyecto_id);
  marcasTarea(d,x);
  if(tipo==='tarea'&&!x.colectivo){const p=proyectos.find(y=>y.id===x.proyecto_id);if(p)abrirComentarios02100(d,p,'tarea',x.id)}
  if(x.colectivo&&x.etapa){ficha32(x,d);return}
  if(tipo==='actividad'){
   const i=vvTabFecha(x.fecha_inicio),f=vvTabFecha(x.fecha_fin);
   nodo('p',(i?vvTabCorta(i):'Sin fecha')+(f&&f>i?' a '+vvTabCorta(f):'')+(x.ubicacion?' · '+x.ubicacion:'')+' · '+vvTabEstadosActividad[x.estado],'vv-tab-gris',d);
   if(x.responsable_id)nodo('p','Responsable · '+(personas.get(x.responsable_id)||'Integrante'),null,d)
   if(x.descripcion)nodo('p',x.descripcion,null,d);
   cuidadosDe(d,x);
   if(calendario)detalleReunion50(d,x);
   else{calendarioDe(d,x,'actividad');void reunionOrdenDelDia(d,x);void vvGranolaMontar02200(d,{client,actividad:x});
    if(vvEsReunion02200(x))void vvReunionMontar02200(d,{client,actividad:x,coordina:!!persona&&asignaciones.some(a=>a.proyecto_id===x.proyecto_id&&a.rol==='coordinacion')});
   }
   if(vvAyudaEvento(x))void vvAyudaProtocolos(d,x.proyecto_id,true);
   const ts=tareas.filter(t=>t.actividad_id===x.id);
   if(ts.length){nodo('h3','Tareas de esta actividad',null,d);for(const t of ts){const b=nodo('button',(t.estado==='completada'?'✓ ':'○ ')+tituloInterno(t)+' · '+(nombres33(t)||'sin asignar'),'vv-tab-item',d);b.type='button';b.onclick=()=>{d.close();detalle(t,'tarea')}}}
   if(gest){const acc=nodo('div','','vv-tab-acciones',d);boton(acc,'✎ Editar',()=>{d.close();formularioActividad(x)});boton(acc,'＋ Tarea para esta actividad',()=>{d.close();formularioTarea({proyecto_id:x.proyecto_id,actividad_id:x.id})});
    if(coordinaProyecto(x.proyecto_id))boton(acc,'Eliminar actividad',async()=>{
     const conteo=await client.from('vv_tareas_proyecto').select('id',{count:'exact',head:true}).eq('actividad_id',x.id)
     if(conteo.error||conteo.count==null){aviso(errorPanel(conteo.error));return}
     const vinculadas=conteo.count
     if(!await vvPreguntarEnPagina('¿Eliminar «'+x.titulo+'» de '+nombreProyecto(x.proyecto_id)+'? Tareas vinculadas · '+vinculadas+'. Se conservarán sin actividad. Cancelar la actividad solo cambia su estado.','Sí, eliminar actividad','Eliminar actividad'))return
     let q=client.from('vv_actividades_proyecto').delete().eq('id',x.id).eq('proyecto_id',x.proyecto_id)
     if(x.actualizado)q=q.eq('actualizado',x.actualizado)
     const r=await enviar33(q.select('id'))
     if(r.error||!r.data){aviso('No se pudo eliminar. '+(r.error?.message||'Actualiza el tablero y revisa tus permisos.'));return}
     d.close();await cargar();aviso('Actividad eliminada. Las tareas se conservaron.')
    },'vv-tab-subvista')}
  }else{
   const act=actividades.find(a=>a.id===x.actividad_id),mia=persona&&esDe33(x,persona.id);
   nodo('p',[vvTabEstadosTarea[x.estado],'prioridad '+vvTabPrioridad[x.prioridad].toLowerCase(),x.fecha_limite?'vence '+vvTabCorta(vvTabFecha(x.fecha_limite)):'',nombres33(x)||(x.tiene_responsable?'con responsable':'sin asignar')].filter(Boolean).join(' · '),'vv-tab-gris',d);
   if(act)nodo('p','Actividad: '+tituloInterno(act),null,d);
   if(x.descripcion)nodo('p',x.descripcion,null,d);
   if(x.colectivo){nodo('p',ver31,'vv-tab-gris',d);enlace31(d,x.enlace)}
   cuidadosDe(d,x);pintarPasos(d,x);calendarioDe(d,x,'tarea');
   if(mia&&x.estado!=='completada')boton(nodo('div','','vv-tab-acciones',d),'Enfoque en esta tarea',()=>{d.close();enfoque(x)});
   if(gest||mia&&!x.conjunta){
    nodo('h3',gest?'Cambiar estado':'Reportar avance',null,d);
    const opc=gest?Object.entries(vvTabEstadosTarea):[['aceptada','Aceptada'],['en_curso','En curso'],['bloqueada','Bloqueada'],['completada','Completada']];
    const s=elegir(d,'Estado',opc,x.estado);const com=mia&&!x.colectivo?campo(d,'Comentario (opcional)','textarea'):null;
    const acc=nodo('div','','vv-tab-acciones',d);
    const resultado=nodo('p','','err28',d);resultado.role='alert'
    boton(acc,'💾 Guardar',async()=>{try{await cambiarEstado(x,s.value,com?.value.trim()||'');d.close();pintar()}catch(e){resultado.textContent=errorPanel(e)}},'vv-tab-primario');
    if(gest)boton(acc,'✎ Editar tarea',()=>{d.close();x.colectivo?formCG31(x):formularioTarea(x)});
    if(gest&&!x.colectivo&&(x.conjunta||coordinaProyecto(x.proyecto_id)))boton(acc,'Eliminar tarea',()=>eliminar33(x,d),'vv-tab-subvista')
   }
  }
 }
 // Si Supabase aún no tiene la migración 018, se guarda sin estos campos.
 const guardar=async(tabla,id,datos)=>{
  return (id?client.from(tabla).update(datos).eq('id',id):client.from(tabla).insert(datos)).select('*').single();
 };
 const cuidadosDatos=(en,tp,du)=>({energia:en.value||null,tipo:tp.value||null,duracion_min:du.value?Math.max(5,Math.min(1440,Math.round(+du.value))):null});
 async function quien28(a,resp,p,t){return !resp.value||resp.value===(a.responsable_id||a.asignado_a)||await vvPreguntarEnPagina('¿Asignar «'+t.value.trim()+'» a '+vvSel28(resp)+' en '+vvSel28(p)+'?','Sí, asignar','Asignar actividad')}
 function formularioActividad(a={}){
  const opciones=gestionables();if(!opciones.length)return;
  const d=ventana(a.id?'Editar actividad':'Nueva actividad'),f=nodo('form','','vv-tab-form',d);
  const p=elegir(f,'Proyecto',opciones.map(x=>[x.id,x.nombre]),a.proyecto_id||opciones[0].id);p.required=true;if(a.id)p.disabled=true;
  const t=campo(f,'Nombre de la actividad','text',a.titulo);t.required=true;t.minLength=3;
  const privacidad=controlPrivado(f,p,a,true)
  const resp=elegir(f,'Persona responsable (opcional)',[])
  const llenarResp=()=>{resp.replaceChildren(new Option('Sin asignar',''));for(const [id,n] of new Map(miembros.filter(m=>m.proyecto_id===p.value&&m.rol!=='aliada'&&m.persona&&(!m.vence||m.vence>=vvHoyPanel())).map(m=>[m.persona_id,m.persona.nombre])))resp.append(new Option(n,id));resp.value=p.value===a.proyecto_id?a.responsable_id||'':''}
  const respAviso=nodo('p','','vv-tab-gris',f);const llenarRespConAviso=()=>{llenarResp();respAviso.textContent=resp.options.length>1?'':'Este proyecto todavía no tiene integrantes asignados, por eso solo aparece Sin asignar. Primero asigna a su equipo.'};p.onchange=llenarRespConAviso;llenarRespConAviso()
  const dos=nodo('div','','vv-tab-dos',f);
  const fi=campo(dos,'Empieza','date',a.fecha_inicio||vvTabIso(estado.ancla)),ff=campo(dos,'Termina','date',a.fecha_fin||'');
  const u=campo(f,'Lugar','text',a.ubicacion);
  const tres=nodo('div','','vv-tab-tres',f);
  const en=elegir(tres,'Energía que pide',[['','Sin indicar'],...Object.entries(vvTabEnergia).map(([k,v])=>[k,v[0]+' '+{baja:'Baja',media:'Media',alta:'Alta'}[k]])],a.energia||'');
  const tp=elegir(tres,'Tipo',[['','Sin indicar'],...Object.entries(vvTabTipos).map(([k,v])=>[k,v[1]])],a.tipo||'');
  const du=campo(tres,'Minutos (aprox.)','number',a.duracion_min||'');du.min=5;du.max=1440;du.step=5;
  const e=elegir(f,'Estado',Object.entries(vvTabEstadosActividad),a.estado||'planeada');
  const de=campo(f,'Descripción','textarea',a.descripcion);
  const acc=nodo('div','','vv-tab-acciones pegado28',f);boton(acc,'Cancelar',()=>d.close(),'vv-tab-subvista');const g=nodo('button','Guardar actividad','vv-tab-primario',acc);g.type='submit';
  vvRecuperar28(f,'actividad|'+(a.id||'nueva'))
  f.onsubmit=async ev=>{ev.preventDefault();if(await quien28(a,resp,p,t)===false)return;g.disabled=true;
   const datos={...privacidad(),responsable_id:resp.value||null,titulo:t.value.trim(),fecha_inicio:fi.value||null,fecha_fin:ff.value||null,ubicacion:u.value.trim(),estado:e.value,descripcion:de.value.trim(),...cuidadosDatos(en,tp,du)};
   if(datos.fecha_fin&&datos.fecha_inicio&&datos.fecha_fin<datos.fecha_inicio){const y=ff.closest('.fechas28').querySelector('.fecha28');y.setCustomValidity('La fecha de fin no puede ser antes del inicio.');y.reportValidity();fi.addEventListener('change',()=>y.setCustomValidity(''),{once:true});g.disabled=false;return}
   const mensaje=acc.querySelector('.destino33')||nodo('p','','destino33',acc);mensaje.role='alert';mensaje.textContent=''
   let r
   try{r=await guardar('vv_actividades_proyecto',a.id,a.id?datos:{...datos,proyecto_id:p.value})}catch(error){r={error}}
   if(r.error||!r.data){mensaje.textContent='No se confirmó el guardado. '+errorPanel(r.error);g.disabled=false;return}
   if('privada' in datos&&!!r.data.privada!==datos.privada){mensaje.textContent='No se confirmó la visibilidad. Recarga la actividad.';g.disabled=false;return}
   if(r.data){actividades=actividades.filter(x=>x.id!==r.data.id);actividades.push(r.data)}
   d.close();pintar();aviso('Actividad guardada · '+vvSel28(resp)+' · '+vvSel28(p)+(fi.value?' · '+vvLarga28(fi.value):''));
  };
 }
 function formularioTarea(t={}){
  const opciones=gestionables();if(!opciones.length||t.conjunta&&!t.puede_editar)return;
  const d=ventana(t.id?'Editar tarea':'Nueva tarea'),f=nodo('form','','vv-tab-form',d);
  const p=elegir(f,'Proyecto',[['','Elige un proyecto'],...opciones.map(x=>[x.id,x.nombre])],t.proyecto_id||estado.ultimo33||'');p.required=true;
  if(t.conjunta)p.disabled=true
  const grupo=nodo('details','','vv-proyectos-compartidos',f)
  nodo('summary','Vincular más proyectos',null,grupo)
  const selectorConjunto=nodo('fieldset','','',grupo);nodo('legend','Proyectos adicionales',null,selectorConjunto)
  grupo.open=!!t.conjunta
  const extras=new Set(t.conjunta?t.proyectos_ids.filter(id=>id!==t.proyecto_id):[])
  const idsVinculados=()=>[p.value,...[...extras].filter(id=>id!==p.value)].filter(Boolean)
  const permitidos=()=>opciones.filter(x=>x.id!==p.value&&coordinaProyecto(x.id)&&x.activo!==false)
  const ti=campo(f,'Tarea','text',t.titulo);ti.required=true;ti.minLength=3;
  const privacidad=controlPrivado(f,p,t)
  const act=elegir(f,'Actividad (opcional)',[],'');
  const quien=nodo('fieldset','','personas33',f)
  nodo('p','Las tareas del equipo se pueden tomar mientras estén abiertas y sin responsable. Las privadas solo se muestran a coordinación del proyecto, edición autorizada y Administración.','vv-tab-gris',f)
  const dos=nodo('div','','vv-tab-dos',f);
  const fl=campo(dos,'Fecha límite','date',t.fecha_limite||'');
  const pr=elegir(dos,'Prioridad',Object.entries(vvTabPrioridad),t.prioridad||'media');
  const esT=elegir(f,'Estado',Object.entries(vvTabEstadosTarea),t.estado||'pendiente');
  const realizada=campo(f,'Fecha real en que se hizo (opcional)','date',t.fecha_real||'')
  realizada.max=vvHoyPanel()
  const campoReal=realizada.parentElement
  const mostrarReal=()=>{campoReal.hidden=esT.value!=='completada'}
  esT.addEventListener('change',mostrarReal);mostrarReal()
  const tres=nodo('div','','vv-tab-tres',f);
  const en=elegir(tres,'Energía que pide',[['','Sin indicar'],...Object.entries(vvTabEnergia).map(([k,v])=>[k,v[0]+' '+{baja:'Baja',media:'Media',alta:'Alta'}[k]])],t.energia||'');
  const tp=elegir(tres,'Tipo',[['','Sin indicar'],...Object.entries(vvTabTipos).map(([k,v])=>[k,v[1]])],t.tipo||'');
  const du=campo(tres,'Minutos (aprox.)','number',t.duracion_min||'');du.min=5;du.max=1440;du.step=5;
  const de=campo(f,'Descripción','textarea',t.descripcion);
  const pa=campo(f,'Pasos pequeños (uno por línea)','textarea',(t.pasos||[]).map(x=>x.texto).join('\n'));pa.placeholder='Ejemplo:\nHacer la lista de materiales\nPedir presupuesto\nComprar';
  const mas=nodo('details','','',f);nodo('summary','Más detalles',null,mas);mas.append(act.parentNode,pr.parentNode,tres,de.parentNode,pa.parentNode);dos.className='';if(t.id)mas.open=true
  const pintarVinculos=()=>{
   selectorConjunto.replaceChildren();nodo('legend','Proyectos adicionales',null,selectorConjunto)
   grupo.hidden=!p.value||!coordinaProyecto(p.value)||(!t.conjunta&&permitidos().length===0)
   for(const x of permitidos()){
    const l=nodo('label','','',selectorConjunto),c=nodo('input','','',l)
    c.type='checkbox';c.value=x.id;c.checked=extras.has(x.id);c.disabled=!hayConjuntas
    nodo('span',x.nombre,null,l)
    c.onchange=()=>{if(c.checked)extras.add(x.id);else extras.delete(x.id);llenar(true);resumen()}
   }
   if(!hayConjuntas)nodo('p','La vinculación requiere la actualización 01100.','vv-tab-gris',selectorConjunto)
  }
  const llenar=(conservar=false)=>{
   const prev=conservar?[...quien.querySelectorAll('input:checked')].map(x=>x.value):ids33(t)
   const actividadPrevia=conservar?act.value:t.actividad_id||''
   const vinculados=idsVinculados()
   act.replaceChildren();nodo('option','Sin actividad',null,act).value='';
   for(const a of actividades.filter(a=>a.proyecto_id===p.value)){const o=nodo('option',tituloInterno(a),null,act);o.value=a.id}act.value=p.value===t.proyecto_id?actividadPrevia:'';
   quien.disabled=!repartoLibre(p.value)||!!(t.id&&!repartoLibre(t.proyecto_id))
   quien.replaceChildren();nodo('legend','Personas responsables · opcional',null,quien)
   const vistos=new Set()
   for(const m of miembros.filter(m=>m.proyecto_id===p.value&&m.persona&&(!m.vence||m.vence>=vvHoyPanel())&&(m.rol!=='aliada'||vinculados.length===1&&(m.permisos_aliada||[]).includes('tareas')))){
    if(vistos.has(m.persona_id))continue
    vistos.add(m.persona_id)
    const l=nodo('label','','',quien),c=nodo('input','','',l);c.type='checkbox';c.value=m.persona_id;c.checked=(conservar||p.value===t.proyecto_id)&&prev.includes(c.value)
    nodo('span',m.persona.nombre,null,l)
   }
   if(!vistos.size)nodo('p',p.value?'Este proyecto todavía no tiene integrantes asignados, por eso no aparece nadie para asignar la tarea. Primero asigna a su equipo en Equipo y permisos o en Mis proyectos, Equipo.':'Primero elige el proyecto.',null,quien)
   if(p.value===t.proyecto_id&&ids33(t).some(id=>!vistos.has(id)))nodo('p','Hay responsables sin acceso vigente. Revisa la selección antes de guardar.',null,quien)

  };
  p.onchange=()=>{extras.clear();pintarVinculos();llenar()};pintarVinculos();llenar();
  const acc=nodo('div','','vv-tab-acciones pegado28',f);boton(acc,'Cancelar',()=>d.close(),'vv-tab-subvista');const g=nodo('button','Guardar tarea','vv-tab-primario',acc);g.type='submit';
  vvRecuperar28(f,'tarea|'+(t.id||'nueva'))
  const info=nodo('p','','destino33');info.role='status';acc.prepend(info)
  const seleccion=()=>quien.disabled?[...ids33(t)]:[...quien.querySelectorAll('input:checked')].map(c=>c.value)
  let listo=false
  const resumen=()=>{listo=false;g.textContent='Guardar tarea';info.textContent=p.value?idsVinculados().map(nombreProyecto).join(' + ')+' · '+(seleccion().map(id=>personas.get(id)).join(', ')||'Sin asignar'):'Elige un proyecto'}
  f.addEventListener('input',resumen);f.addEventListener('change',resumen);resumen()
  const id=t.id||crypto.randomUUID()
  f.onsubmit=async ev=>{ev.preventDefault();if(g.disabled||!p.value)return
   if(ti.value.trim().length<3){info.textContent='Escribe al menos tres caracteres para la tarea.';ti.focus();return}
   const mover=t.id&&p.value!==t.proyecto_id
   const proyectosIds=idsVinculados(),conjunta=t.conjunta||proyectosIds.length>1
   const cambioAmbito=conjunta&&proyectosIds.slice().sort().join()!==vvIdsTarea01100(t).slice().sort().join()
   if(conjunta&&!proyectosIds.every(id=>coordinaProyecto(id))){info.textContent='Debes coordinar todos los proyectos vinculados.';return}
   if(!listo&&(mover||cambioAmbito||seleccion().sort().join()!==[...ids33(t)].sort().join())){
    listo=true;info.textContent=(mover||cambioAmbito?'Cambiarán los equipos que pueden verla. ':'')+'Confirma · '+info.textContent;g.textContent='Confirmar y guardar';return
   }
   const previos=new Map((t.pasos||[]).map(x=>[x.texto,x.hecho]));
   const pasos=pa.value.split('\n').map(x=>x.trim()).filter(Boolean).slice(0,20).map(texto=>({texto,hecho:!!previos.get(texto)}));
   const datos={...privacidad(),titulo:ti.value.trim(),actividad_id:act.value||null,responsables:seleccion(),proyecto_id:p.value,fecha_limite:fl.value||null,prioridad:pr.value,estado:esT.value,descripcion:de.value.trim(),...cuidadosDatos(en,tp,du),pasos};
   if(esT.value==='completada'&&realizada.value)datos.fecha_real=realizada.value
   const destino=vvSel28(p),activos=[...d.querySelectorAll('input,button,select,textarea')].filter(x=>!x.disabled)
   activos.forEach(x=>x.disabled=true);g.textContent='Guardando…';info.textContent='Guardando en '+destino
   try{
    if(conjunta){
     if(!hayConjuntas)throw Error('La tarea conjunta requiere la actualización 01100.')
     const {proyecto_id,...cambios}=datos
     await guardarConjunta(t,proyectosIds,cambios)
     estado.ultimo33=proyecto_id
     await cargar();d.close();aviso('Tarea conjunta guardada como un solo registro.');return
    }
    let q=t.id?client.from('vv_tareas_proyecto').update(datos).eq('id',id).eq('proyecto_id',t.proyecto_id):client.from('vv_tareas_proyecto').insert({...datos,id})
    if(t.id&&t.actualizado)q=q.eq('actualizado',t.actualizado)
    const confirmada=await enviar33(q.select('id'))
    if(confirmada.error)throw confirmada.error
    if(confirmada.data?.id!==id)throw Error('No se confirmó la escritura.')
    const r=await enviar33(client.from('vv_tareas_proyecto').select('*').eq('id',id))
    if(r.error)throw r.error
    const ok=r.data&&(!('privada' in datos)||!!r.data.privada===datos.privada)&&(!datos.fecha_real||r.data.fecha_real===datos.fecha_real)&&r.data.proyecto_id===datos.proyecto_id&&r.data.titulo===datos.titulo&&r.data.estado===datos.estado&&(r.data.fecha_limite||null)===datos.fecha_limite&&(r.data.descripcion||'')===datos.descripcion&&(r.data.actividad_id||null)===datos.actividad_id&&[...ids33(r.data)].sort().join()===datos.responsables.slice().sort().join();
    if(r.error||!ok){
    info.textContent='El registro se volvió a leer con datos distintos. Recarga antes de editar de nuevo.'

     return
    }
    estado.ultimo33=datos.proyecto_id
    tareas=tareas.filter(x=>x.id!==id);tareas.push(r.data);d.close();if(t.alCrear)t.alCrear(r.data);pintar();aviso('Tarea guardada · '+destino+' · '+(nombres33(r.data)||'Sin asignar'))
   }catch(e){info.textContent='No se confirmó el guardado. '+errorPanel(e)}
   finally{activos.forEach(x=>x.disabled=false);g.textContent='Guardar tarea';listo=false}


  };
 }
 try{await cargar();if(app.isConnected&&persona&&opciones.enfoque===true)enfoque();if(app.isConnected&&opciones.tarea){const t=tareas.find(x=>x.id===opciones.tarea);if(t)detalle(t,'tarea')}}catch(err){contenido.replaceChildren(nodo('p','No se pudieron leer las actividades: '+(err.message||'revisa tu conexión'),'vv-tab-vacio'))}
 if(!app.isConnected)return
 ultimoRefresco=Date.now();pintarHora();
 // Quien aprueba proyectos ve en el menú cuántas solicitudes esperan respuesta.
 if(puedeAprobar())client.from('vv_solicitudes_proyecto').select('id',{count:'exact',head:true}).in('estado',['pendiente']).then(r=>{if(!r.error&&r.count){estado.solicitudesPendientes=r.count;pintar()}}).catch(()=>{});
 intervaloRefresco=setInterval(()=>refrescar(false),180000);
 document.addEventListener('visibilitychange',alVolver);window.addEventListener('focus',alVolver);
}
// Panel privado: solo abre controles existentes; nunca guarda tareas, toma material ni inicia OAuth por sí mismo.
const vvAyudaTemas={
 inicio:['Inicio','Aquí encuentras tus accesos y el resumen de tus proyectos.','inicio',['[data-vv-ayuda="inicio"]'],'inicio portada resumen bienvenida'],
 configuracion:['Mi configuración','Aquí puedes ajustar cómo ves el panel. No hace falta cambiar nada para seguir.','mio',['[data-vv-ayuda="configuracion"]','dialog[open] .vv-tab-config-pestana'],'ajustes preferencias perfil modo calma colores'],
 proyecto:['Mi proyecto o proyectos','Abre uno de tus proyectos para ver avances, documentación y equipo según tu rol.','misproyectos',['[data-vv-ayuda="proyecto"]'],'mis proyectos asignados mi equipo'],
 conducta:['Código de conducta','Consulta el documento vigente aprobado para la plataforma.','ayuda',['[data-vv-ayuda="conducta"]'],'normas acuerdos convivencia conducta'],
 genero:['Protocolo de género','El protocolo sigue en piloto. Ayuda explica las opciones sin recopilar datos ni enviar avisos.','ayuda',['[data-vv-ayuda="genero"]'],'protocolo género genero'],
 tareas:['Mis tareas','Aquí están las tareas asignadas a ti. Abre una para consultar su estado y próximos pasos.','mio',['[data-vv-ayuda="tareas"]'],'pendientes lista avance'],
 agregar:['Agregar una tarea','Abre el formulario de tarea. Deja sin asignar la persona o la fecha si todavía no las conoces.','lista',['[data-vv-ayuda="agregar"]','dialog[open] .vv-tab-form input[type="text"]'],'creo crear agrego agregar alta nueva tarea'],
 'por-asignar':['Tareas por asignar y «Yo lo hago»','«Yo lo hago» aplica a una tarea disponible que tú decidas tomar. No tienes que tomar una para terminar este paso.','porAsignar',['[data-vv-ayuda="tomar"]'],'yo lo hago tomar asumir postular voluntariado'],
 calendario:['Calendario','Usa los controles para recorrer las fechas de las actividades y tareas de tus proyectos.','semana',['[data-vv-ayuda="calendario"]'],'mes semana fecha agenda actividades'],
 reunion:['Programar una reunión','Abre «Actividad», selecciona el tipo Reunión e indica fecha y horario cuando los conozcas. No necesitas crear una de prueba.','semana',['[data-vv-ayuda="reunion"]','dialog[open] .vv-tab-form input[type="text"]'],'programo programar crear agendar convocar reunión reunion'],
 disponibilidad:['Disponibilidad','Consulta las coincidencias del equipo para encontrar un horario que funcione.','disponibilidad',['[data-vv-ayuda="vista-disponibilidad"]'],'horarios coincidencias disponibilidad ocupado libre'],
 google:['Conectar Google Calendar','Es opcional: si lo conectas, el panel consulta horas ocupadas, no nombres de eventos. No lo conecta el recorrido.','mio',['[data-vv-ayuda="google"]'],'gcal google calendar conecto conectar vincular calendario personal'],
 notas:['Notas y minutas','Aquí puedes consultar las notas del proyecto que tu rol permite ver.','misproyectos',['[data-vv-ayuda="vista-misproyectos"]'],'minuta acuerdos registro'],
 documentos:['Documentos y controles','Consulta los documentos de tu proyecto. Si Controles está habilitado, se encuentra en Documentación.','documentacion',['[data-vv-ayuda="vista-documentacion"]'],'documentación documentos controles oficios redes material propio'],
 inventario:['Inventario y pedir material','Busca el material y abre «Solicitar» si está disponible para tu cuenta. El recorrido no registra solicitudes.','inventario',['[data-vv-ayuda="solicitar"]','[data-vv-ayuda="vista-inventario"]'],'pido pedir prestamo préstamo reservar material solicitud'],
 enfoque:['Modo Enfoque','Abre Enfoque para centrarte en una tarea. Puedes revisarlo sin iniciar una sesión.','mio',['[data-vv-ayuda="enfoque"]'],'temporizador concentracion concentración 25 minutos'],
 'editar-web':['Editar la página de mi proyecto','Abre el editor del proyecto al que tienes acceso. Revisar el borrador nunca publica la página.','misproyectos',['[data-vv-ayuda="editar-web"]'],'página pagina edición edicion web sitio borrador'],
 equipo:['Equipo y permisos','Consulta las personas y permisos que tu rol permite gestionar.','misproyectos',['[data-vv-ayuda="vista-misproyectos"]'],'permisos integrantes rol equipo'],
 ayuda:['Ayuda','Busca una duda con tus palabras o retoma la capacitación donde la dejaste.','ayuda',['[data-vv-ayuda="buscar"]'],'ayuda dudas soporte recorrido capacitación']
}
// La bienvenida enseña el panel; los documentos se consultan por separado.
const vvAyudaInicio=['inicio','configuracion','proyecto']
const vvAyudaDocumentos=['conducta','genero']
const vvAyudaIconos={ayuda:'circle-help',inicio:'house',configuracion:'settings',proyecto:'folder-open',tareas:'list-todo',agregar:'plus','por-asignar':'hand',calendario:'calendar-days',reunion:'calendar-days',disponibilidad:'calendar-clock',google:'calendar-days',notas:'notebook-pen',documentos:'files',inventario:'package',enfoque:'timer','editar-web':'pencil',equipo:'users-round',conducta:'file-text',genero:'file-text'}
const vvAyudaLocales=['proyecto','notas','documentos','inventario','editar-web','equipo']
const vvAyudaTexto=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
const vvAyudaDrive=s=>{try{const u=new URL(s);return u.protocol==='https:'&&['drive.google.com','docs.google.com'].includes(u.hostname)&&!u.username&&!u.password&&!u.port&&u.pathname!=='/'?u.href:''}catch{return ''}}
const vvAyudaMarca=(el,id)=>{if(el)el.dataset.vvAyuda=id;return el}
const vvAyudaNodo=(p,t,s='',c='')=>{const n=document.createElement(t);n.textContent=s;if(c)n.className=c;p?.append(n);return n}
const vvAyudaBoton=(p,s,fn,icono)=>{const b=vvAyudaNodo(p,'button',s);b.type='button';if(icono)vvRotularIcono(b,s,icono);b.onclick=fn;return b}
const vvAyudaRPC=async(c,p_op,p_proyecto=null,p_datos={})=>{const r=await c.rpc('vv_ayuda_01900',{p_op,p_proyecto,p_datos});if(r.error)throw r.error;return r.data}
const vvAyudaSinSQL=e=>e?.code==='PGRST202'||e?.code==='42883'
const vvAyudaMensaje=e=>[e?.message,e?.code].filter(Boolean).join(' · ')||'No hubo respuesta del sistema.'
function vvAyudaContexto(){
 const real=window.__vvAccesoReal
 if(!real?.user?.id||(!real.permitido&&!vvAccesoPersona))return null
 const personal=!vvEsCuentaAdministrativa()&&!!vvAccesoPersona
 const hoy=typeof vvHoyPanel==='function'?vvHoyPanel():new Date().toISOString().slice(0,10)
 const proyectos=[...new Map(vvAccesoProyectos.filter(x=>x.proyecto?.activo!==false&&(!x.vence||x.vence>=hoy))
  .map(x=>[x.proyecto_id,{id:x.proyecto_id,nombre:x.proyecto?.nombre||x.nombre||'Mi proyecto',coord:vvRolEquipo(x.rol)==='coordinacion',edita:vvRolEquipo(x.rol)==='edicion',aliada:vvRolEquipo(x.rol)==='aliada'}])).values()]
 const aliada=proyectos.length>0&&proyectos.every(x=>x.aliada),admin=real.rol==='admin'
 return {real,personal,proyectos,aliada,admin,general:personal&&(real.rol==='general'||!!vvAccesoPersona.es_coordinacion_general),
  nombre:personal?(vvAccesoPersona.nombre_completo||vvAccesoPersona.nombre||''):'',client:vvAccesoCliente()}
}
function vvAyudaIds(x,proyecto=null){
 return Object.keys(vvAyudaTemas).filter(id=>{
  if(x.aliada&&!['inicio','configuracion','conducta','genero','calendario','tareas','ayuda'].includes(id))return false
  if(['configuracion','tareas','google','enfoque','conducta','genero'].includes(id))return x.personal
  if(['proyecto','notas'].includes(id))return x.proyectos.length>0
  if(['agregar','reunion'].includes(id))return proyecto?(proyecto.coord||proyecto.edita):x.admin||x.proyectos.some(p=>p.coord||p.edita)
  if(id==='editar-web')return proyecto?proyecto.coord:x.proyectos.some(p=>p.coord)
  if(id==='equipo')return proyecto?proyecto.coord:x.admin||x.proyectos.some(p=>p.coord)
  if(id==='por-asignar')return x.admin||x.proyectos.some(p=>!p.aliada)
  return true
 })
}
function vvAyudaBuscar(ids,s){
 const stop=new Set(['como','una','uno','para','del','los','las','que','con','por','algo','puedo','quiero','hago','mi','el','en','la','se','de','a'])
 const palabras=vvAyudaTexto(s).match(/[a-z0-9]+/g)?.filter(w=>!stop.has(w))||[]
 if(!palabras.length)return s.trim()?[]:ids
 return ids.map(id=>{const t=vvAyudaTemas[id],rot=vvAyudaTexto(t[0]).match(/[a-z0-9]+/g),keys=vvAyudaTexto(t[4]).split(/\s+/)
  return [id,palabras.reduce((n,w)=>n+(rot.includes(w)?6:rot.some(p=>p.startsWith(w)&&w.length>3)?3:0)+(keys.includes(w)?4:keys.some(p=>p.startsWith(w)&&w.length>3)?2:0),0)]})
 .filter(([,n])=>n>0).sort((a,b)=>b[1]-a[1]).map(([id])=>id)
}
let vvAyudaActual=null,vvAyudaAbrirError='',vvAyudaRun=0
const vvAyudaEnCurso='vv-ayuda-curso-01900' // Solo la pestaña actual; nunca reabre un formulario.
async function vvAyudaReanudarRecarga(){
 const x=vvAyudaContexto();if(!x)return false
 let activa;try{activa=sessionStorage.getItem(vvAyudaEnCurso)}catch{return false}
 if(activa!==x.real.user.id)return false
 const r=vvAyudaEstado(x).val.retoma
 if(!r||r.proyecto&&!x.proyectos.some(p=>p.id===r.proyecto))return false
 await vvAyudaEmpezar(r.modo,r.proyecto,r.i)
 return !!vvAyudaActual
}
function vvAyudaEstado(x){
 const pref='vv-ayuda-01900:'+x.real.user.id
 const limpio={ofrecida:false,bienvenida:false,hechas:[],retoma:null}
 try{const z=JSON.parse(localStorage.getItem(pref)||'null')||{}
  return {pref,val:{...limpio,ofrecida:z.ofrecida===true,bienvenida:z.bienvenida===true,hechas:Array.isArray(z.hechas)?z.hechas.filter(i=>Object.hasOwn(vvAyudaTemas,i)):[],retoma:z.retoma&&typeof z.retoma==='object'?z.retoma:null}}
 }catch(e){return {pref,val:limpio,error:'No se pudo leer tu avance en este navegador. '+vvAyudaMensaje(e)}}
}
function vvAyudaGuarda(x,aplicar){
 const {pref,val}=vvAyudaEstado(x)
 try{aplicar(val);localStorage.setItem(pref,JSON.stringify(val));return ''}
 catch(e){return 'No se pudo guardar tu avance en este navegador. '+vvAyudaMensaje(e)}
}
function vvAyudaAyuda(){
 const x=vvAyudaContexto();if(!x)return
 const unico=x.proyectos.length===1?x.proyectos[0]:null
 return vvNav30.abrir('ayuda',()=>vvTablero('ayuda',{ayudaSoporte:{origen:{vista:'inicio',proyecto:unico?.id||null,nombre:unico?.nombre}}}))
}
function vvAyudaOfrecer(padre){
 const x=vvAyudaContexto();if(!x?.personal||x.real.user.user_metadata?.clave_propia===false)return
 const s=vvAyudaEstado(x);if(s.val.ofrecida)return
 const caja=vvAyudaNodo(padre,'section','','vv-ayuda-oferta')
 vvAyudaNodo(caja,'h2',x.nombre?'Te damos la bienvenida, '+x.nombre:'Te damos la bienvenida')
 vvAyudaNodo(caja,'p','Conoce tu configuración y tus proyectos. Puedes saltar o retomar el recorrido desde Ayuda cuando quieras.')
 const e=vvAyudaNodo(caja,'p');e.setAttribute('role','alert')
 vvRotularIcono(vvAyudaBoton(caja,'Empezar bienvenida',()=>{const r=vvAyudaGuarda(x,z=>z.ofrecida=true);if(r){e.textContent=r;return}caja.remove();void vvAyudaEmpezar('bienvenida')}),'Empezar bienvenida','play')
 vvAyudaBoton(caja,'Ahora no',()=>{const r=vvAyudaGuarda(x,z=>z.ofrecida=true);if(r)e.textContent=r;else caja.remove()})
 if(s.error)e.textContent=s.error
}
async function vvAyudaConfig(x,proyecto=null){
 try{return await vvAyudaRPC(x.client,'leer',proyecto)||{}}
 catch(e){return vvAyudaSinSQL(e)?{sinSQL:true}:{error:vvAyudaMensaje(e)}}
}
function vvAyudaRuta(x,modo,cfg,proyecto){
 const ids=vvAyudaIds(x,proyecto)
 if(modo==='bienvenida')return x.personal?vvAyudaInicio.filter(k=>ids.includes(k)):[]
 if(modo==='proyecto')return [...new Set((cfg?.ruta?.length?cfg.ruta:vvAyudaLocales).filter(k=>vvAyudaLocales.includes(k)&&ids.includes(k)))]
 if(modo==='todo')return [...new Set([...vvAyudaInicio,...(cfg?.ruta||[]),...ids])].filter(k=>ids.includes(k)&&!vvAyudaDocumentos.includes(k))
 return ids.includes(modo)?[modo]:[]
}
function vvAyudaVigente(x){return vvAyudaContexto()?.real===x.real}
async function vvAyudaEmpezar(modo,proyectoId=null,i=0){
 const x=vvAyudaContexto();if(!x)return
 const proyecto=x.proyectos.find(p=>p.id===proyectoId)
 if(proyectoId&&!proyecto)return
 vvAyudaCerrar(false)
 const n=++vvAyudaRun
 // Un paso de uso no depende de un documento o de 01900 para abrirse.
 let cfg={}
 if(['proyecto','todo',...vvAyudaDocumentos].includes(modo)){
  let reloj
  try{cfg=await Promise.race([vvAyudaConfig(x,proyecto?.id),new Promise(resolve=>{reloj=setTimeout(()=>resolve({}),2500)})])}
  finally{clearTimeout(reloj)}
 }
 if(n!==vvAyudaRun||!vvAyudaVigente(x))return
 const ruta=vvAyudaRuta(x,modo,cfg,proyecto)
 if(!ruta.length)return
 vvAyudaActual={n,x,modo,proyecto,ruta,i:Math.min(ruta.length-1,Math.max(0,Number.isInteger(i)?i:0)),sub:0,cfg}
 await vvAyudaPaso(true)
}
function vvAyudaGuardarPosicion(t,terminado=false){
 const e=vvAyudaGuarda(t.x,z=>{
  z.retoma=terminado?null:{modo:t.modo,proyecto:t.proyecto?.id||null,i:t.i}
  if(t.modo==='bienvenida')z.ofrecida=true
 })
 if(e)t.error=e
 return e
}
function vvAyudaCerrar(devolver=true){
 const t=vvAyudaActual;vvAyudaActual=null;vvAyudaRun++
 try{sessionStorage.removeItem(vvAyudaEnCurso)}catch{}
 if(!t)return
 t.quita?.();delete t.quita
 if(devolver&&t.foco?.isConnected)t.foco.focus({preventScroll:true})
}
function vvAyudaVisible(e){return !!e?.isConnected&&e.getClientRects().length>0&&getComputedStyle(e).visibility!=='hidden'}
async function vvAyudaBuscarAncla(sel,t){
 for(let i=0;i<24;i++){
  if(t!==vvAyudaActual)return null
  const e=[...document.querySelectorAll(sel)].find(vvAyudaVisible)
  if(e)return e
  await new Promise(r=>setTimeout(r,50))
 }
 return null
}
async function vvAyudaPaso(navegar){
 const t=vvAyudaActual;if(!t||!vvAyudaVigente(t.x))return
 t.quita?.();delete t.quita;t.error=''
 if(!vvAyudaGuardarPosicion(t)){try{sessionStorage.setItem(vvAyudaEnCurso,t.x.real.user.id)}catch{}}
 const tema=t.ruta[t.i],info=vvAyudaTemas[tema],pid=t.proyecto?.id||t.x.proyectos.find(p=>!['editar-web','equipo'].includes(tema)||p.coord)?.id
 const seleccionado=t.x.proyectos.find(p=>p.id===pid)
 let vista=info[2],opts={}
 if(vista==='ayuda')opts.ayudaSoporte={modo:tema==='ayuda'?'buscar':'capacitacion'}
 if(tema==='configuracion'&&t.x.aliada)vista='resumen'
 if(tema==='equipo'&&t.x.admin&&!pid)vista='resumen'
 if(vista==='misproyectos'&&pid&&!(tema==='proyecto'&&!t.proyecto&&t.x.proyectos.length>1))opts={proyecto:pid,pestana:{notas:'notas','editar-web':'adminweb',equipo:'cuidados',documentos:'documentos',inventario:'inventario'}[tema]||'avance'}
 if(t.proyecto&&tema==='documentos'){vista='misproyectos';opts={proyecto:pid,pestana:'documentos'}}
 if(t.proyecto&&tema==='inventario'){vista='misproyectos';opts={proyecto:pid,pestana:'inventario'}}
 const abierto=document.querySelector('dialog[open]')
 if(navegar&&abierto){vvAyudaGlobito(t,info,null,'Cierra el formulario abierto antes de pasar a esta vista. No se descartó nada.',true);return}
 if(navegar){
  if(tema==='inicio'||tema==='equipo'&&t.x.admin&&!pid){vvNav30.cerrarTablero();vvAccesoInicio();if(tema==='equipo'){const d=document.querySelector('.vv-resumen-herramientas');if(d)d.open=true}}
  else {await vvNav30.abrir(vista,()=>vvTablero(vista,opts))}
 }
 if(t!==vvAyudaActual||!vvAyudaVigente(t.x))return
 let sel=info[3][t.sub]||info[3][0]
 if(t.sub===0){
  const especiales={google:'[data-vv-ayuda="google"] button:not([disabled])',notas:'[data-vv-ayuda="notas"]',equipo:t.x.admin&&!seleccionado?'[data-vv-ayuda="permisos"]':'[data-vv-ayuda="equipo"]'}
  sel=especiales[tema]||sel
 }
 let ancla=await vvAyudaBuscarAncla(sel,t)
 if(t===vvAyudaActual&&!ancla&&tema==='inventario'&&info[3][1])ancla=await vvAyudaBuscarAncla(info[3][1],t)
 if(t!==vvAyudaActual)return
 let aviso=''
 if(!ancla)aviso=tema==='por-asignar'?'No hay una tarea que puedas tomar ahora en esta vista. Puedes continuar.':
  tema==='enfoque'?'Enfoque aparece cuando tienes una tarea pendiente o la función está habilitada para tu cuenta.':
  'Ese control no está disponible en esta vista o para tu cuenta ahora. Puedes continuar sin hacer cambios.'
 t.sinAncla=!ancla
 if(tema==='conducta'&&!vvAyudaDrive(t.cfg?.conducta))aviso='Pendiente de contenido aprobado. Puedes omitir este paso y volver cuando esté listo.'
 vvAyudaGlobito(t,info,ancla,aviso,false)
}
async function vvAyudaSiguiente(t,abierto=false){
 if(t!==vvAyudaActual||t.ocupada)return
 t.ocupada=true
 try{
  if(abierto){await vvAyudaPaso(true);return}
  if(t.sub===0&&['configuracion','agregar','reunion'].includes(t.ruta[t.i])&&document.querySelector('dialog[open]')){
    t.sub=1;await vvAyudaPaso(false);return
  }
  const tema=t.ruta[t.i],fin=t.i===t.ruta.length-1
  const dialogo=document.querySelector('dialog[open]')
  if(!fin&&dialogo){t.error='Cierra el formulario y pulsa Siguiente. El recorrido no descarta cambios ni guarda datos.';t.aviso?.(t.error);return}
  const faltaDocumento=tema==='genero'||tema==='conducta'&&!vvAyudaDrive(t.cfg?.conducta)
  const fallo=vvAyudaGuarda(t.x,z=>{
   if(!faltaDocumento&&!t.sinAncla&&!z.hechas.includes(tema))z.hechas.push(tema)
   if(fin&&t.modo==='bienvenida')z.bienvenida=true
   z.retoma=fin?null:{modo:t.modo,proyecto:t.proyecto?.id||null,i:t.i+1}
  })
  if(fallo){t.aviso?.(fallo);return}
  if(!fin){t.i++;t.sub=0;await vvAyudaPaso(true);return}
  let e=''
  if(t.modo==='bienvenida'){
   try{const estado=await vvAyudaRPC(t.x.client,'mi-resumen');await vvAyudaRPC(t.x.client,'avance',null,{completada:true,compartir:estado?.compartir===true})}
   catch(k){if(!vvAyudaSinSQL(k))e='Guardaste el avance en este navegador, pero no se pudo sincronizar el resumen. '+vvAyudaMensaje(k)}
  }
  if(t!==vvAyudaActual||!vvAyudaVigente(t.x))return
  vvAyudaAbrirError=e||'Recorrido completado. Puedes volver a cualquier tema cuando quieras.'
  vvAyudaCerrar();if(!dialogo)await vvAyudaAyuda();else await vvAvisarEnPagina(vvAyudaAbrirError)
 }finally{t.ocupada=false}
}
function vvAyudaDejar(t,irAAyuda){
 const e=vvAyudaGuardarPosicion(t);if(e){t.aviso(e);return}
 vvAyudaCerrar()
 if(irAAyuda&&!document.querySelector('dialog[open]'))void vvAyudaAyuda()
}
function vvAyudaGlobito(t,info,ancla,ayuda,pendiente){
 const ventanaActiva=document.querySelector('dialog[open]')
 const layer=vvAyudaNodo(ventanaActiva||document.body,'div','','vv-ayuda-layer')
 layer.setAttribute('popover','manual')
 const sombras=Array.from({length:4},()=>vvAyudaNodo(layer,'div','','vv-ayuda-sombra'))
 const borde=vvAyudaNodo(layer,'div','','vv-ayuda-borde')
 const g=vvAyudaNodo(layer,'section','','vv-ayuda-globo');g.setAttribute('role','region');g.setAttribute('aria-label','Paso del recorrido');g.tabIndex=-1
 vvAyudaNodo(g,'small','Paso '+(t.i+1)+' de '+t.ruta.length)
 vvAyudaNodo(g,'h2',info[0]);vvAyudaNodo(g,'p',info[1])
 if(ayuda)vvAyudaNodo(g,'p',ayuda,'vv-ayuda-pista')
 const omite=!pendiente&&(!ancla||t.ruta[t.i]==='genero'||vvAyudaDocumentos.includes(t.ruta[t.i])&&!vvAyudaDrive(t.cfg?.[t.ruta[t.i]]))
 const proximo=t.ruta[t.i+1]
 if(!pendiente)vvAyudaNodo(g,'p',proximo?'Siguiente tema: '+vvAyudaTemas[proximo][0]+'.':'Al terminar, volverás a Ayuda.','vv-ayuda-proximo')
 const mensaje=vvAyudaNodo(g,'p',t.error||'','vv-ayuda-error');mensaje.setAttribute('role','alert');t.aviso=s=>mensaje.textContent=s
 const acciones=vvAyudaNodo(g,'div','','vv-ayuda-acciones')
 const anterior=vvAyudaBoton(acciones,'Anterior',async()=>{
  if(document.querySelector('dialog[open]')){t.aviso('Cierra el formulario antes de regresar.');return}
  if(t.ocupada)return
  t.ocupada=true;try{if(t.i>0)t.i--;t.sub=0;await vvAyudaPaso(true)}finally{t.ocupada=false}
 },'arrow-left');anterior.disabled=t.i===0
 vvAyudaBoton(acciones,pendiente?'Abrir este paso':omite?'Omitir este paso':proximo?'Siguiente':'Completar',()=>vvAyudaSiguiente(t,pendiente),proximo||omite||pendiente?'arrow-right':'check')
 vvAyudaBoton(acciones,'Pausar',()=>vvAyudaDejar(t,false),'pause')
 vvAyudaBoton(acciones,'Salir',()=>vvAyudaDejar(t,true),'x')
 // Si guardar falla, siempre queda una salida explícita disponible.
 const sinGuardar=vvAyudaBoton(acciones,'Salir sin guardar el paso',()=>{vvAyudaCerrar();if(!document.querySelector('dialog[open]'))void vvAyudaAyuda()},'x')
 sinGuardar.hidden=true
 t.aviso=s=>{mensaje.textContent=s;if(s.startsWith('No se pudo guardar tu avance'))sinGuardar.hidden=false}
 try{layer.showPopover()}catch{layer.removeAttribute('popover')}
 const previo=document.activeElement;t.foco=ancla||previo
 ancla?.scrollIntoView({block:'center',inline:'nearest'})
 function ubicar(){
  const w=window.innerWidth,h=window.innerHeight,r=vvAyudaVisible(ancla)?ancla.getBoundingClientRect():null
  const x=r?Math.max(0,Math.min(w,r.left-5)):0,y=r?Math.max(0,Math.min(h,r.top-5)):0
  const der=r?Math.max(x,Math.min(w,r.right+5)):0,aba=r?Math.max(y,Math.min(h,r.bottom+5)):0
  const rec=(n,a,b,c,d)=>{Object.assign(n.style,{left:a+'px',top:b+'px',width:Math.max(0,c-a)+'px',height:Math.max(0,d-b)+'px'})}
  rec(sombras[0],0,0,w,r?y:h);rec(sombras[1],0,y,x,aba);rec(sombras[2],der,y,w,aba);rec(sombras[3],0,aba,w,h)
  rec(borde,x,y,der,aba);borde.hidden=!r||aba<=y
  const gw=Math.min(360,w-24),ladoDerecho=w-der-14,ladoIzq=x-14,anchura=(r&&r.height>h*.55&&Math.max(ladoDerecho,ladoIzq)>=180)?Math.min(gw,Math.max(ladoDerecho,ladoIzq)):gw
  const alLado=anchura<gw||(r&&r.height>h*.55&&Math.max(ladoDerecho,ladoIzq)>=gw)
  const espacioArriba=y-16,espacioAbajo=h-aba-16
  g.style.width=anchura+'px';g.style.maxHeight=(alLado?h-28:r?Math.max(105,espacioArriba,espacioAbajo):h-32)+'px'
  const altura=g.offsetHeight
  const izq=alLado?(ladoDerecho>=ladoIzq?der+12:x-anchura-12):Math.max(12,Math.min(w-anchura-12,r?x:Math.round((w-anchura)/2)))
  const arriba=alLado?Math.max(10,Math.min(y,h-altura-10)):r?(espacioAbajo>=altura||espacioAbajo>=espacioArriba?aba+11:y-altura-11):Math.round((h-altura)/2)
  g.style.left=izq+'px';g.style.top=Math.max(6,Math.min(h-altura-6,arriba))+'px'
 }
 const key=e=>{if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();const err=vvAyudaGuardarPosicion(t);if(err)t.aviso(err);else vvAyudaCerrar()}}
 const accion=()=>{
  if(t.sub||!['configuracion','agregar','reunion'].includes(t.ruta[t.i]))return
  setTimeout(()=>{if(t!==vvAyudaActual||!document.querySelector('dialog[open]'))return;t.sub=1;void vvAyudaPaso(false)},0)
 }
 ancla?.addEventListener('click',accion);window.addEventListener('scroll',ubicar,true);window.addEventListener('resize',ubicar);window.addEventListener('keydown',key,true)
 const obs=new ResizeObserver(ubicar);obs.observe(g);if(ancla)obs.observe(ancla)
 requestAnimationFrame(()=>{ubicar();g.focus({preventScroll:true})})
 const continuarAlCerrar=()=>{if(t===vvAyudaActual){t.sub=0;void vvAyudaPaso(pendiente)}}
 ventanaActiva?.addEventListener('close',continuarAlCerrar,{once:true})
 t.quita=()=>{ventanaActiva?.removeEventListener('close',continuarAlCerrar);obs.disconnect();ancla?.removeEventListener('click',accion);window.removeEventListener('scroll',ubicar,true);window.removeEventListener('resize',ubicar);window.removeEventListener('keydown',key,true);layer.remove()}
}
function vvAyudaEnlace(p,url,etiqueta){
 const href=vvAyudaDrive(url)
 if(!href){vvAyudaNodo(p,'p','Pendiente de contenido aprobado.','vv-ayuda-pista');return}
 const a=vvAyudaNodo(p,'a',etiqueta+' (Drive)');a.href=href;a.rel='noopener noreferrer';a.target='_blank';return a
}
async function vvAyudaProtocolos(padre,id,evento=false){
 const x=vvAyudaContexto();if(!x||!(x.admin||x.proyectos.some(p=>p.id===id&&!p.aliada)))return
 const c=vvAyudaNodo(padre,'details','','vv-ayuda-protocolos')
 vvAyudaNodo(c,'summary',evento?'Protocolos para esta actividad presencial':'Protocolos del proyecto')
 const e=vvAyudaNodo(c,'p','Consultando documentos aprobados…')
 const datos=await vvAyudaConfig(x,id)
 if(!c.isConnected||!vvAyudaVigente(x))return
 e.remove()
 if(datos.error){const err=vvAyudaNodo(c,'p','No se pudieron consultar los protocolos. '+datos.error);err.setAttribute('role','alert');return}
 for(const [k,n] of [['salvaguarda','Salvaguarda de niñeces, adolescencias y participantes externos'],['seguridad','Seguridad presencial']]){
  const bloque=vvAyudaNodo(c,'div');vvAyudaNodo(bloque,'h3',n);vvAyudaEnlace(bloque,datos[k],'Abrir protocolo aprobado')
 }
}
function vvAyudaEvento(x){
 return x?.tipo==='territorio'||/\b(?:presencial|salida de campo)\b/i.test([x?.titulo,x?.ubicacion].filter(Boolean).join(' '))
}
function vvAyudaEditor(x,padre,cfg,proyecto){
 const bloque=vvAyudaNodo(padre,'details','','vv-ayuda-config')
 vvAyudaNodo(bloque,'summary',proyecto?'Configurar ruta de '+proyecto.nombre:'Configurar capacitación general')
 vvAyudaNodo(bloque,'p',proyecto?'Elige el orden de las vistas propias de este proyecto. Los protocolos solo se muestran dentro del proyecto o en una actividad presencial.':'La bienvenida muestra Inicio, Mi configuración y Mis proyectos. Aquí puedes ordenar los demás temas y enlazar los documentos, que se consultan por separado.')
 const f=vvAyudaNodo(bloque,'form')
 const posibles=proyecto?vvAyudaLocales:Object.keys(vvAyudaTemas).filter(k=>!vvAyudaInicio.includes(k))
 const ruta=[...new Set((cfg.ruta?.length?cfg.ruta:posibles).filter(k=>posibles.includes(k)))]
 const filas=vvAyudaNodo(f,'ol')
 const campo=vvAyudaNodo(f,'select');campo.setAttribute('aria-label','Paso para añadir')
 const errores=vvAyudaNodo(f,'p');errores.setAttribute('role','alert')
 function pintar(){
  filas.replaceChildren();campo.replaceChildren()
  posibles.filter(k=>!ruta.includes(k)).forEach(k=>campo.add(new Option(vvAyudaTemas[k][0],k)))
  ruta.forEach((k,i)=>{
   const row=vvAyudaNodo(filas,'li');vvAyudaNodo(row,'span',vvAyudaTemas[k][0])
   const b=vvAyudaBoton(row,'Subir',()=>{[ruta[i-1],ruta[i]]=[ruta[i],ruta[i-1]];pintar();filas.children[i-1]?.querySelector('button')?.focus()})
   b.disabled=i===0;b.setAttribute('aria-label','Subir '+vvAyudaTemas[k][0])
   const q=vvAyudaBoton(row,'Quitar',()=>{ruta.splice(i,1);pintar();campo.focus()});q.setAttribute('aria-label','Quitar '+vvAyudaTemas[k][0])
  })
 }
 vvAyudaBoton(f,'Añadir paso',()=>{if(campo.value&&!ruta.includes(campo.value))ruta.push(campo.value);pintar()})
 pintar()
 const campos={}
 for(const [k,n] of proyecto?[['salvaguarda','Enlace aprobado de salvaguarda'],['seguridad','Enlace aprobado de seguridad presencial']]:[['conducta','Enlace aprobado del código de conducta']]){
  const label=vvAyudaNodo(f,'label',n),input=vvAyudaNodo(label,'input');input.type='url';input.value=cfg[k]||'';input.maxLength=1200;campos[k]=input
 }
 const l=vvAyudaNodo(f,'label',''),ck=vvAyudaNodo(l,'input');ck.type='checkbox'
 vvAyudaNodo(l,'span','Confirmo que los enlaces corresponden a documentos vigentes aprobados')
 const guardar=vvAyudaNodo(f,'button','Guardar ruta y enlaces');guardar.type='submit'
 f.onsubmit=async ev=>{
  ev.preventDefault();if(guardar.disabled||!vvAyudaVigente(x))return
  const datos=Object.fromEntries(Object.entries(campos).map(([k,input])=>[k,input.value.trim()]))
  if(Object.values(datos).some(v=>v&&(!vvAyudaDrive(v)||!ck.checked))){errores.textContent='Revisa que cada enlace sea de Drive o Google Docs y confirma su aprobación.';return}
  guardar.disabled=true;errores.textContent=''
  try{
   if(await vvAyudaRPC(x.client,'configurar',proyecto?.id||null,{...datos,ruta,confirmado:ck.checked})!==true)throw Error('No se confirmó el guardado.')
   errores.textContent='Ruta y documentos aprobados guardados.'
  }catch(e){errores.textContent='No se pudo guardar. '+vvAyudaMensaje(e)}finally{guardar.disabled=false}
 }
}
async function vvAyudaPanel(padre,seleccion){
 const x=vvAyudaContexto();if(!x)return
 const panel=vvAyudaNodo(padre,'div','','vv-ayuda-panel')
 const estado=vvAyudaEstado(x),guardado=estado.val
 const e=vvAyudaNodo(panel,'p',vvAyudaAbrirError||estado.error||'','vv-ayuda-error');e.setAttribute('role','status');vvAyudaAbrirError=''
 const busqueda=vvAyudaNodo(panel,'section','','vv-ayuda-busqueda')
 const etiqueta=vvAyudaNodo(busqueda,'label','¿Qué quieres hacer?'),q=vvAyudaMarca(vvAyudaNodo(etiqueta,'input'),'buscar')
 q.type='search';q.placeholder='Por ejemplo: ¿Cómo programo una reunión?'
 const resultados=vvAyudaNodo(busqueda,'ul')
 const ids=vvAyudaIds(x)
 function pintar(){
  resultados.replaceChildren()
  const disponibles=vvAyudaBuscar(ids,q.value)
  for(const id of (q.value.trim()?disponibles.slice(0,5):['agregar','reunion','inventario','google'].filter(k=>ids.includes(k)))){
   const i=vvAyudaNodo(resultados,'li')
   vvAyudaBoton(i,vvAyudaTemas[id][0],()=>void vvAyudaEmpezar(id),vvAyudaIconos[id])
   vvAyudaNodo(i,'p',vvAyudaTemas[id][1])
  }
  if(!disponibles.length)vvAyudaNodo(resultados,'li','No encontré un recorrido con esas palabras. Prueba «material», «calendario» o «proyecto».')
 }
 q.addEventListener('input',pintar);pintar()
 const opciones=vvAyudaNodo(panel,'section')
 vvAyudaNodo(opciones,'h2','Capacitación del panel')
 if(guardado.retoma){
  const ret=guardado.retoma
  if(!ret.proyecto||x.proyectos.some(p=>p.id===ret.proyecto))vvAyudaBoton(opciones,'Retomar recorrido',()=>void vvAyudaEmpezar(ret.modo,ret.proyecto,ret.i))
 }
 if(x.personal)vvAyudaBoton(opciones,guardado.bienvenida?'Repetir bienvenida':'Hacer la bienvenida',()=>void vvAyudaEmpezar('bienvenida'))
 vvAyudaBoton(opciones,'Recorrer desde el inicio',()=>void vvAyudaEmpezar('todo'))
 const pasos=vvAyudaNodo(opciones,'details');vvAyudaNodo(pasos,'summary','Temas y avance en este navegador')
 const temas=vvAyudaNodo(pasos,'ul'),marcas={}
 for(const id of ids){
  const line=vvAyudaNodo(temas,'li')
  vvAyudaBoton(line,vvAyudaTemas[id][0],()=>void vvAyudaEmpezar(id),vvAyudaIconos[id]);marcas[id]=vvAyudaNodo(line,'span',guardado.hechas.includes(id)?' Completado':'','vv-ayuda-marca')
 }
 const aprobados=vvAyudaNodo(panel,'section','','vv-ayuda-docs')
 vvAyudaNodo(aprobados,'h2','Documentos aprobados de la plataforma')
 const doc={}
 for(const k of vvAyudaDocumentos){
  const s=vvAyudaMarca(vvAyudaNodo(aprobados,'div'),k);vvAyudaNodo(s,'h3',vvAyudaTemas[k][0]);doc[k]=vvAyudaNodo(s,'p','Consultando documento aprobado…')
 }
 const proyecto=vvAyudaNodo(panel,'section','','vv-ayuda-proyectos')
 if(x.proyectos.length){vvAyudaNodo(proyecto,'h2','Ayuda de mis proyectos')
  for(const p of x.proyectos){
   const ctx=vvAyudaNodo(proyecto,'details');vvAyudaNodo(ctx,'summary',p.nombre)
   vvAyudaBoton(ctx,'Recorrer este proyecto',()=>void vvAyudaEmpezar('proyecto',p.id))
   if(!p.aliada)vvAyudaBoton(ctx,'Ver carpetas y protocolos',()=>vvNav30.abrir('proyecto/enlaces',()=>vvTablero('misproyectos',{proyecto:p.id,pestana:'enlaces'})))
   if(p.coord)ctx.addEventListener('toggle',async()=>{
    if(!ctx.open||ctx.dataset.consulta)return;ctx.dataset.consulta='1';const cfg=await vvAyudaConfig(x,p.id)
    if(!ctx.isConnected||!vvAyudaVigente(x))return
    if(cfg.edita)vvAyudaEditor(x,ctx,cfg,p)
    else vvAyudaNodo(ctx,'p',cfg.error?'No se pudo abrir la configuración. '+cfg.error:'La edición compartida no está disponible en esta cuenta. Puedes consultar el recorrido sin editar.')
    if(cfg.edita)await vvAyudaVerResumen(x,ctx,p.id)
   })
  }
 }
 const widgets={buscar:[busqueda],capacitacion:[opciones,aprobados,proyecto]}
 const nivel=vvAyudaNodo(panel,'div','','vv-soporte-config')
 widgets.capacitacion.push(nivel)
 vvSoporteMenu(panel,x,widgets,seleccion)
 const cfg=await vvAyudaConfig(x)
 if(!panel.isConnected||!vvAyudaVigente(x))return
 for(const k of ['conducta','genero']){
  doc[k].replaceChildren()
  if(k==='genero'){
   if(marcas[k])marcas[k].textContent=' Piloto · requiere acuerdo colectivo'
   doc[k].textContent='No está vigente. Lee las opciones en Protocolo de género y acompañamiento, en Ayuda. Aquí no se reciben reportes.'
   continue
  }
  if(marcas[k]&&!vvAyudaDrive(cfg[k]))marcas[k].textContent=' Pendiente de contenido aprobado'
  if(cfg.error){doc[k].textContent='No se pudo consultar este documento. '+cfg.error;doc[k].setAttribute('role','alert')}
  else vvAyudaEnlace(doc[k],cfg[k],'Abrir documento aprobado')
 }
 if(cfg.edita)vvAyudaEditor(x,nivel,cfg,null)
 if(cfg.sinSQL)vvAyudaNodo(nivel,'p','No pudimos consultar la configuración compartida. Puedes seguir la capacitación en este navegador.')
 if(!cfg.sinSQL&&!cfg.error&&x.personal){
  const caja=vvAyudaNodo(nivel,'details');vvAyudaNodo(caja,'summary','Privacidad de mi avance')
  vvAyudaNodo(caja,'p','Administración recibe un conteo general. Si lo autorizas, tu coordinación recibe solo conteos de su equipo, nunca nombres ni pasos individuales.')
  const label=vvAyudaNodo(caja,'label'),ck=vvAyudaNodo(label,'input');ck.type='checkbox';ck.disabled=true
  vvAyudaNodo(label,'span','Incluir mi avance en el resumen de mis proyectos')
  const m=vvAyudaNodo(caja,'p');m.setAttribute('role','alert')
  try{const info=await vvAyudaRPC(x.client,'mi-resumen');ck.checked=info?.compartir===true;ck.disabled=false
   ck.onchange=async()=>{const b=ck.checked;ck.disabled=true
    try{await vvAyudaRPC(x.client,'avance',null,{completada:guardado.bienvenida||info?.completada===true,compartir:b});m.textContent='Preferencia guardada.'}
    catch(err){ck.checked=!b;m.textContent='No se pudo guardar tu preferencia. '+vvAyudaMensaje(err)}finally{ck.disabled=false}
   }
  }catch(err){m.textContent='No se pudo leer tu preferencia. '+vvAyudaMensaje(err)}
 }
 if(!cfg.sinSQL&&!cfg.error&&x.admin)await vvAyudaVerResumen(x,nivel,null)
}
async function vvAyudaVerResumen(x,padre,id){
 const box=vvAyudaNodo(padre,'section','','vv-ayuda-resumen')
 vvAyudaNodo(box,'h2',id?'Avance general del equipo':'Resumen colectivo de bienvenida')
 try{const d=await vvAyudaRPC(x.client,'resumen',id)
  if(!box.isConnected||!vvAyudaVigente(x))return
  vvAyudaNodo(box,'p',d.insuficiente?'Todavía no hay suficientes personas que compartan su avance.':
   d.completadas+' de '+d.registradas+' registros completaron la bienvenida. No incluye nombres ni pasos individuales.')
 }catch(err){const e=vvAyudaNodo(box,'p','No se pudo consultar el resumen. '+vvAyudaMensaje(err));e.setAttribute('role','alert')}
}
// Ayuda guiada. No hay chat, analítica, correo, mensajes externos ni captura de datos de género.
const vvSoporteRPC=async(x,p_op,p_datos={})=>{
 const r=await x.client.rpc('vv_soporte_02000',{p_op,p_datos});if(r.error)throw r.error;return r.data
}
const vvSoporteError=e=>vvAyudaSinSQL(e)?'Esta función requiere aprobar y aplicar la actualización 02000. No se envió nada.':vvAyudaMensaje(e)
const vvSoporteH=(box,t,text)=>vvAyudaNodo(box,t,text)
const vvSoporteEstado=box=>{const n=vvSoporteH(box,'p','');n.setAttribute('role','status');return n}
const vvSoporteAlerta=box=>{const n=vvSoporteH(box,'p','');n.className='vv-ayuda-error';n.setAttribute('role','alert');return n}
function vvSoporteLink(box,text,url){
 const a=vvSoporteH(box,'a',text);a.href=url;if(url.startsWith('https:')){a.target='_blank';a.rel='noopener noreferrer'}return a
}
const vvSoporteRecursos=[
 ['Línea de la Vida · 800 911 2000','tel:+528009112000','Orientación y apoyo emocional en México, las 24 horas.','https://www.gob.mx/conasama/articulos/linea-de-la-vida-800-911-2000'],
 ['Emergencias en México · 911','tel:911','Atención inmediata si hay peligro; disponible todo el día. Llamada gratuita, sin cuenta. Pueden pedir tu ubicación para enviar ayuda.','https://www.gob.mx/911/es/articulos/servicio-de-atencion-de-llamadas-de-emergencias-9-1-1?idiom=es']
]
function vvSoporteUrgente(box){
 vvSoporteH(box,'h2','Ayuda urgente')
 vvSoporteH(box,'p','Si estás en peligro inmediato, llama al 911 ahora. No necesitas llenar un formulario del panel.')
 const fuentes=[];
 for(const [nombre,tel,info,fuente] of [...vvSoporteRecursos].reverse()){
  const ficha=vvSoporteH(box,'section','');ficha.className='vv-urgente-ficha'
  const a=vvSoporteLink(ficha,nombre,tel);a.className='vv-soporte-telefono'
  vvSoporteH(ficha,'p',info);fuentes.push([nombre,fuente])
 }
 vvSoporteH(box,'p','Si es seguro, ve a un lugar donde haya alguien de confianza y pídele que se quede contigo o te ayude a llamar. En una emergencia, sigue las indicaciones de quien atienda.')
 vvSoporteH(box,'p','El panel no vigila esta pantalla ni sustituye la atención profesional.')
 const referencias=vvSoporteH(box,'details','');vvSoporteH(referencias,'summary','Fuentes oficiales');
 for(const [nombre,url] of fuentes)vvSoporteLink(vvSoporteH(referencias,'p',''),'Fuente oficial: '+nombre,url)
}
function vvSoporteGenero(box,urgente){
 vvSoporteH(box,'h2','Protocolo de género y acompañamiento')
 vvSoporteH(box,'p','En proceso · requiere acuerdo colectivo. Esta ruta no recibe, guarda ni envía reportes.')
 vvSoporteH(box,'p','¿Qué necesitas hoy? Puedes leer las opciones sin escribir nada ni identificarte.')
 const respuestas=vvSoporteH(box,'div',''),exp=vvSoporteH(box,'div','');exp.setAttribute('aria-live','polite')
 const textos={
  'Solo información':'El borrador del protocolo sigue en piloto y no está vigente. Cuando se apruebe, la ruta indicará quién recibe cada tipo de comunicación antes de que compartas información.',
  'Contar una situación':'En la ruta confidencial propuesta, solo una persona designada conocería la identidad y el resto del comité recibiría el caso sin nombre. La ruta anónima no pide identidad ni permite seguimiento personal.',
  'Hacer una denuncia':'Podrías elegir una vía anónima, sin identidad ni seguimiento personal, o confidencial, con la identidad limitada a la persona designada. El eventual formulario será externo y no estará disponible para Administración ni para coordinación del proyecto.',
  'Activar el protocolo':'Activar el protocolo sería solicitar el procedimiento formal y avisar al comité autorizado, según las reglas que se aprueben. No se ha activado ningún procedimiento ni se ha avisado a nadie.'
 }
 for(const [n,t] of Object.entries(textos))vvAyudaBoton(respuestas,n,()=>{
  exp.replaceChildren();vvSoporteH(exp,'h3',n);vvSoporteH(exp,'p',t)
  if(n==='Contar una situación'||n==='Hacer una denuncia'){
   vvAyudaBoton(exp,'Continuar sin compartir identidad',()=>{d.textContent='Sigues sin compartir identidad. No se ha enviado ningún reporte.'})
   vvAyudaBoton(exp,'Ver qué implicaría compartirla',()=>{d.textContent='Antes de compartir, el formulario aprobado tendría que decir quién conocería tu nombre, qué nombre decides dar y qué pasaría después, y pedir tu confirmación. Hoy no se solicita ni se puede compartir tu identidad aquí.'})
  }
  const d=vvSoporteEstado(exp)
  vvSoporteH(exp,'p','Sin formulario ni avisos activos: falta aprobar el protocolo, designar comité y punto focal y acordar accesos, folio, acuse y conservación.')
 })
 vvAyudaBoton(respuestas,'Necesito ayuda urgente',urgente)
}
async function vvSoporteCaptura(file){
 if(!file)return null
 if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>6*1024*1024)throw Error('Elige una imagen PNG, JPG o WebP de hasta 6 MB.')
 const b=await createImageBitmap(file)
 try{
  const escala=Math.min(1,1250/Math.max(b.width,b.height));const c=document.createElement('canvas')
  c.width=Math.max(1,Math.round(b.width*escala));c.height=Math.max(1,Math.round(b.height*escala))
  c.getContext('2d').drawImage(b,0,0,c.width,c.height)
  const uri=c.toDataURL('image/jpeg',.76)
  if(uri.length>420000)throw Error('La captura es demasiado pesada. Recórtala o envía sin captura.')
  return uri
 }finally{b.close()}
}
function vvSoporteReportar(box,x,pre){
 vvSoporteH(box,'h2','Reportar un problema de la página')
 vvSoporteH(box,'p','Administración podrá leer el informe técnico. No incluyas correos, contraseñas, notas, datos personales ni reportes de género; revisa también la captura.')
 const f=vvSoporteH(box,'form','')
 vvSoporteH(f,'p','Vista: '+pre.vista+(pre.nombre?' · Proyecto: '+pre.nombre:' · Sin proyecto seleccionado'))
 const inputs=['¿Qué intentaste hacer?','¿Qué pasó?'].map((s,i)=>{
  const n=vvSoporteH(vvSoporteH(f,'label',s),'textarea','');n.required=true;n.maxLength=i?900:450;return n
 })
 const archivo=vvSoporteH(vvSoporteH(f,'label','Captura recortada (opcional)'),'input','');archivo.type='file';archivo.accept='image/png,image/jpeg,image/webp'
 const consentimiento=vvSoporteH(f,'label',''),ck=vvSoporteH(consentimiento,'input','');ck.type='checkbox'
 vvSoporteH(consentimiento,'span','Revisé que la captura no tenga datos privados.');consentimiento.hidden=true
 archivo.onchange=()=>{consentimiento.hidden=!archivo.files.length;ck.checked=false;ck.required=!!archivo.files.length}
 const enviar=vvSoporteH(f,'button','Enviar problema a Administración');enviar.type='submit'
 const est=vvSoporteEstado(f),err=vvSoporteAlerta(f)
 f.onsubmit=async e=>{
  e.preventDefault();if(enviar.disabled||!vvAyudaVigente(x))return
  err.textContent='';est.textContent='';enviar.disabled=true
  try{
   const captura=await vvSoporteCaptura(archivo.files[0])
   if(!vvAyudaVigente(x)||!f.isConnected)return
   const d=await vvSoporteRPC(x,'crear',{intento:inputs[0].value.trim(),problema:inputs[1].value.trim(),proyecto:pre.proyecto,vista:pre.vista,captura})
   if(!d?.folio)throw Error('No se recibió folio.')
   f.reset();consentimiento.hidden=true;ck.required=false
   est.textContent='Recibido. Folio '+d.folio+'. El aviso de resolución aparecerá aquí.'
   await ver()
  }catch(e){err.textContent='No se pudo guardar el reporte. '+vvSoporteError(e)}finally{enviar.disabled=false}
 }
 const cambios=vvSoporteEstado(box)
 const m=vvSoporteH(box,'details','')
 vvSoporteH(m,'summary',x.admin?'Bandeja de correcciones':'Mis reportes y resoluciones')
 const resultados=vvSoporteH(m,'div','')
 m.ontoggle=()=>{if(m.open)void ver()}
 if(!x.admin)void ver()
 async function ver(){
  resultados.replaceChildren();const aviso=vvSoporteEstado(resultados)
  try{
   const rows=await vvSoporteRPC(x,x.admin?'bandeja':'mis-reportes')
   if(!vvAyudaVigente(x)||!aviso.isConnected)return
   if(!Array.isArray(rows))throw Error('No se recibió la bandeja.')
   const cerrados=rows.filter(r=>r.resuelto).length
   cambios.textContent=!x.admin&&cerrados?'Administración marcó '+cerrados+' de tus reportes recientes como resueltos.':''
   aviso.textContent=rows.length?'Últimos '+rows.length+' reportes.':'No hay reportes.'
   for(const row of rows){
    const item=vvSoporteH(resultados,'article','')
    vvSoporteH(item,'h3',(row.resuelto?'Resuelto · ':'Por revisar · ')+row.folio)
    vvSoporteH(item,'p',row.vista+' · Prioridad '+row.prioridad)
    vvSoporteH(item,'p',row.intento);vvSoporteH(item,'p',row.problema)
    if(x.admin&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(row.captura||'')){
     const d=vvSoporteH(item,'details','');vvSoporteH(d,'summary','Ver captura adjunta')
     const img=vvSoporteH(d,'img','');img.loading='lazy';img.alt='Captura del problema técnico reportado';img.src=row.captura
    }
    if(row.resuelto)vvSoporteH(item,'p','Administración marcó resuelto el '+new Date(row.resuelto).toLocaleDateString('es-MX')+'.')
    if(x.admin&&!row.resuelto){
     const e=vvSoporteAlerta(item),p=vvSoporteH(vvSoporteH(item,'label','Prioridad para revisar'),'select','')
     for(const k of ['alta','normal','baja'])p.add(new Option(k,k,false,k===row.prioridad))
     const accion=(label,resolver)=>{const b=vvAyudaBoton(item,label,async()=>{
      if(!vvAyudaVigente(x))return;b.disabled=true;e.textContent=''
      try{await vvSoporteRPC(x,'clasificar',{folio:row.folio,prioridad:p.value,resolver});await ver()}
      catch(err){e.textContent=vvSoporteError(err);b.disabled=false}
     })}
     accion('Guardar prioridad',false);accion('Marcar resuelto',true)
    }
   }
  }catch(e){aviso.textContent='No se pudo consultar el estado. '+vvSoporteError(e)}
 }
}
function vvSoporteCuidados(box,x,urgente){
 vvSoporteH(box,'h2','Estoy sobrecargada')
 vvSoporteH(box,'p','Puedes ajustar lo de hoy sin explicar por qué. Este espacio de cuidados del equipo no es terapia ni atiende emergencias.')
 const a=vvSoporteH(box,'div',''),nota=vvSoporteEstado(box),err=vvSoporteAlerta(box)
 const consejos=[
  ['Pedir apoyo a coordinación','Puedes decir: «¿Podemos repartir o reprogramar esta tarea?» No tienes que contar nada personal. Abre Equipo y permisos en tu proyecto para ubicar a tu coordinación.','misproyectos','Ver mis proyectos'],
  ['Mover una tarea','Revisa la fecha en Mis tareas. Si tu rol no permite cambiarla, acuerda una fecha con quien coordina. Nada se mueve desde esta pantalla.','mio','Ver mis tareas'],
  ['Bajar carga esta semana','Revisa tu carga y elige qué puedes dejar para después; conserva los compromisos ya acordados hasta revisarlos.','mio','Ver Mi energía esta semana'],
  ['Hablar con alguien de confianza','Puedes pedir que te escuchen o que te ayuden a dar el siguiente paso. El panel no contacta a nadie por ti.']
 ]
 for(const [n,t,v,b] of consejos){const k=vvSoporteH(a,'details','');vvSoporteH(k,'summary',n);vvSoporteH(k,'p',t);if(v&&x.personal)vvAyudaBoton(k,b,()=>void vvNav30.abrir(v,()=>vvTablero(v)))}
 vvAyudaBoton(a,'Ver recursos externos gratuitos',urgente)
 if(!x.personal)return
 const p=vvSoporteH(a,'details','');vvSoporteH(p,'summary','Pausar hoy')
 vvSoporteH(p,'p','Marca como no disponibles hoy las tareas pendientes que tienes asignadas y vencen hoy (hora de Ciudad de México). No se borran ni cambian sus fechas; la marca termina al cambiar el día.')
 const l=vvSoporteH(p,'label',''),ck=vvSoporteH(l,'input','');ck.type='checkbox'
 vvSoporteH(l,'span','Compartir con las coordinaciones autorizadas de mis proyectos solo las tareas que necesitan apoyo o reprogramación. No se comparte un motivo ni tu calendario.')
 const b=vvAyudaBoton(p,'Confirmar pausa de hoy',()=>void guardar('pausar',ck.checked))
 const cancelar=vvAyudaBoton(p,'Quitar la pausa de hoy',()=>void guardar('reanudar',false));cancelar.hidden=true
 async function guardar(op,compartir){
  if(!vvAyudaVigente(x))return
  b.disabled=cancelar.disabled=true;err.textContent=''
  try{const r=await vvSoporteRPC(x,op,{compartir});if(!p.isConnected||!vvAyudaVigente(x))return
   cancelar.hidden=!r?.pausada
   ck.checked=!!r?.compartir
   nota.textContent=r?.pausada?'Pausa de hoy guardada. '+r.total+' tareas marcadas. '+(r.compartir?'El aviso queda en el panel de tu coordinación, sin correo.':'No se compartió con coordinación.'):'No hay una pausa activa hoy.'
  }catch(e){err.textContent='No se pudo consultar o guardar la pausa. '+vvSoporteError(e)}
  finally{b.disabled=cancelar.disabled=false}
 }
 p.ontoggle=()=>{if(p.open)void guardar('mi-pausa',false)}
}
function vvSoporteInicio(box,x,items){
 void vvSoporteRPC(x,'mi-pausa').then(r=>{
  if(!box.isConnected||!vvAyudaVigente(x)||!r.pausada)return
  vvSoporteH(box,'p','Pausa de hoy activa. Tus tareas conservan su fecha.')
  const ids=new Set(r.tareas||[])
  for(const [id,n] of items)if(ids.has(id))vvSoporteH(n,'small','No disponible hoy')
 }).catch(e=>{if(box.isConnected&&vvAyudaVigente(x)&&!vvAyudaSinSQL(e))vvSoporteH(vvSoporteAlerta(box),'span','No se pudo revisar la pausa. '+vvSoporteError(e))})
}
async function vvSoporteCoordinacion(box,x,proyecto){
 try{
  const rows=await vvSoporteRPC(x,'avisos-coordinacion',{proyecto})
  if(!box.isConnected||!vvAyudaVigente(x)||!rows.length)return
  vvSoporteH(box,'h3','Tareas que necesitan apoyo hoy')
  for(const r of rows)vvSoporteH(box,'p',r.tarea+' · '+r.persona+' compartió que requiere apoyo o reprogramación.')
 }catch(e){if(box.isConnected&&vvAyudaVigente(x)&&!vvAyudaSinSQL(e))vvSoporteH(vvSoporteAlerta(box),'span','No se pudieron consultar los avisos de este proyecto. '+vvSoporteError(e))}
}
function vvSoporteMenu(panel,x,widgets,seleccion){
 const opciones=vvAyudaNodo(panel,'nav','','vv-soporte-menu');opciones.setAttribute('aria-label','Tipos de ayuda')
 const extras=vvAyudaNodo(panel,'section','','vv-soporte-extra')
 let botones=[]
 const lista=[
  ['buscar','Necesito encontrar una función'],['capacitacion','Quiero recorrer la capacitación de la plataforma'],['reporte','Reportar un problema de la página'],
  ['cuidados','Estoy sobrecargada'],['genero','Protocolo de género y acompañamiento · En proceso'],['urgente','Ayuda urgente']
 ]
 function mostrar(k,focus=false){
  botones.forEach(([id,b])=>b.setAttribute('aria-pressed',String(id===k)))
  for(const [id,els] of Object.entries(widgets))for(const el of els)el.hidden=id!==k
  extras.replaceChildren();extras.hidden=!!widgets[k]
  if(k==='reporte')vvSoporteReportar(extras,x,seleccion?.origen||{vista:'ayuda',proyecto:null})
  if(k==='cuidados')vvSoporteCuidados(extras,x,()=>mostrar('urgente',true))
  if(k==='genero')vvSoporteGenero(extras,()=>mostrar('urgente',true))
  if(k==='urgente')vvSoporteUrgente(extras)
  if(focus){const n=extras.querySelector('h2')||widgets[k]?.[0]?.querySelector('h2,input');if(n){if(n.tagName!=='INPUT')n.tabIndex=-1;n.focus()}}
 }
 const iconos={buscar:'search',capacitacion:'file-text',reporte:'megaphone',cuidados:'heart',genero:'shield',urgente:'circle-help'}
 botones=lista.map(([id,label])=>[id,vvAyudaBoton(opciones,label,()=>mostrar(id,true),iconos[id])])
 // Antes de los bloques guía; permite abrir directamente una ruta sin clicks artificiales.
 panel.insertBefore(opciones,panel.children[1]);opciones.after(extras)
 mostrar(seleccion?.modo||'buscar')
}
// Perfil público: cada integrante escribe su semblanza, elige su foto y decide si aparece en «Quiénes somos».
// Coordinación general (o la cuenta de acceso general) ve la lista del equipo y puede corregir u ocultar perfiles.
// Se guarda en vv_perfil_publico; el sitio solo lee los perfiles marcados para mostrarse.
const vvPerfilLimite=900;
async function vvFotoPerfil(archivo){
 const img=await new Promise((ok,mal)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>mal(Error('No se pudo leer la imagen.'));i.src=URL.createObjectURL(archivo)});
 const lado=Math.min(img.naturalWidth,img.naturalHeight),c=document.createElement('canvas');c.width=c.height=480;
 c.getContext('2d').drawImage(img,(img.naturalWidth-lado)/2,(img.naturalHeight-lado)/2,lado,lado,0,0,480,480);
 URL.revokeObjectURL(img.src);
 for(const q of [.82,.7,.55]){const d=c.toDataURL('image/webp',q);if(d.startsWith('data:image/webp')&&d.length<=440000)return d}
 const d=c.toDataURL('image/jpeg',.7);if(d.length<=440000)return d;
 throw Error('La foto es muy pesada. Prueba con otra.');
}
async function vvMiPerfil(personaId,nombreEquipo){
 if(!personaId&&vvEsCuentaAdministrativa())return
 const client=vvAccesoCliente(),propia=!personaId||personaId===vvAccesoPersona?.id;
 const id=personaId||vvAccesoPersona?.id;if(!id)return;
 const r=await client.from('vv_perfil_publico').select('persona_id,nombre_publico,rol_publico,pronombres,semblanza,foto,mostrar,orden').eq('persona_id',id).maybeSingle();
 if(r.error){await vvAvisarEnPagina('No se pudo consultar tu perfil.'+vvErrorReal(r.error));return}
 const nombreBase=propia?(vvAccesoPersona?.nombre||''):nombreEquipo||'';
 const p=r.data||{persona_id:id,nombre_publico:nombreBase,rol_publico:'',pronombres:'',semblanza:'',foto:null,mostrar:false,orden:100};
 const d=document.createElement('dialog');d.className='vv-perfil';document.body.append(d);
 const cerrar=add(d,'button','✕','vv-perfil-cerrar');cerrar.type='button';vvRotularIcono(cerrar,'Cerrar','x',true);cerrar.onclick=()=>d.close();
 add(d,'h2',propia?'Mi perfil':'Editando el perfil de '+(nombreEquipo||p.nombre_publico||'integrante'))
 if(propia&&vvAccesoPersona){
  const cuenta=vvAccesoPersona
  const privado=add(d,'form','','vv-form-rol vv-nombre-interno')
  const entrada=add(add(privado,'label','Nombre completo'),'input')
  entrada.type='text';entrada.autocomplete='name';entrada.required=true;entrada.maxLength=160
  entrada.value=cuenta.nombre_completo||''
  add(privado,'small','Para el panel del equipo. Puedes usar otro nombre en tu semblanza pública.')
  const boton=add(privado,'button','Guardar nombre completo'),msg=add(privado,'p','','vv-resultado-rol')
  boton.type='submit';msg.setAttribute('role','status')
  privado.onsubmit=async ev=>{
   ev.preventDefault()
   if(boton.disabled||cuenta!==vvAccesoPersona)return
   const valor=entrada.value.trim()
   if(!valor){msg.textContent='Escribe tu nombre completo.';return}
   entrada.disabled=boton.disabled=true;msg.textContent='Guardando…'
   try{
    const r=await client.rpc('vv_guardar_mi_nombre',{p_nombre:valor})
    if(r.error)throw r.error
    const lectura=await client.from('vv_equipo').select('id,nombre_completo').eq('id',id).eq('estado','activo').single()
    if(lectura.error)throw lectura.error
    if(lectura.data?.nombre_completo!==valor)throw Error('El nombre leído no coincide. Vuelve a abrir tu perfil.')
    if(cuenta!==vvAccesoPersona)return
    entrada.value=cuenta.nombre_completo=valor
    const cabecera=document.querySelector('.vv-acceso-quien')
    if(cabecera)cabecera.textContent=valor
    const saludo=document.getElementById('heading')
    if(saludo)saludo.textContent='Hola, '+valor
    msg.textContent='Nombre completo guardado.'
   }catch(error){msg.textContent='No se confirmó el nombre.'+vvErrorReal(error)}
   finally{entrada.disabled=boton.disabled=false}
  }
 }
 add(d,'h3','Semblanza pública')
 add(d,'p','Esto es lo que verá cualquier persona en «Quiénes somos». Publica solo información autorizada.','vv-perfil-ayuda');
 const cuerpo=add(d,'div','','vv-perfil-cuerpo');
 const lado=add(cuerpo,'div','','vv-perfil-foto');
 const vista=add(lado,'div','','vv-perfil-circulo');
 const pintarFoto=()=>{vista.replaceChildren();if(p.foto){const i=add(vista,'img');i.src=p.foto;i.alt='Foto de perfil'}else add(vista,'span',(p.nombre_publico||'?').trim().charAt(0).toUpperCase()||'?')};pintarFoto();
 const elegir=add(lado,'label','','vv-perfil-boton');vvRotularIcono(add(elegir,'span'),p.foto?'Cambiar foto':'Subir foto','camera');
 const archivo=add(elegir,'input');archivo.type='file';archivo.accept='image/*';
 const quitar=add(lado,'button','Quitar foto','vv-perfil-link');quitar.type='button';quitar.hidden=!p.foto;
 add(lado,'p','Se recorta en cuadrado y se aligera antes de guardarse.','vv-perfil-ayuda');
 const form=add(cuerpo,'form','','vv-perfil-form');
 const campo=(etiqueta,valor,max,tipo='input')=>{const l=add(form,'label',etiqueta);const i=add(l,tipo);i.value=valor||'';if(max)i.maxLength=max;return i};
 const nombre=campo(propia?'Nombre como quieres aparecer':'Nombre como quiere aparecer',p.nombre_publico,80);nombre.required=true;
 const pron=campo('Pronombres (opcional)',p.pronombres,30);pron.placeholder='ella, elle, él…';
 const rolp=campo('Rol en el colectivo (opcional)',p.rol_publico,80);rolp.placeholder='Educación ambiental, comunicación…';
 const semb=campo('Semblanza',p.semblanza,vvPerfilLimite,'textarea');semb.rows=6;semb.placeholder='Breve presentación y participación en Volcán Vivo.';
 const cuenta=add(form,'p','','vv-perfil-ayuda');const contar=()=>{cuenta.textContent=semb.value.length+' de '+vvPerfilLimite+' caracteres'};contar();semb.oninput=contar;
 const ml=add(form,'label','','vv-perfil-mostrar');const mostrar=add(ml,'input');mostrar.type='checkbox';mostrar.checked=!!p.mostrar;add(ml,'span',propia?'Mostrar mi perfil en «Quiénes somos»':'Mostrar su semblanza y foto en «Quiénes somos»');
 if(!propia)add(form,'p','Activa esto solo si la persona autorizó mostrar su semblanza y foto.','vv-perfil-ayuda')
 let orden=null;if(!propia){orden=campo('Orden en la página (0 aparece primero)',String(p.orden??100));orden.type='number';orden.min=0;orden.max=999}
 if(propia){
  const actsBox=add(form,'div','','vv-perfil-ayuda');add(actsBox,'strong','Actividades a mi cargo');
  client.from('vv_actividades_proyecto').select('id,titulo,fecha_inicio,estado,proyecto:vv_proyectos_equipo(nombre)').eq('responsable_id',id).not('estado','in','("cancelada","completada")').order('fecha_inicio').then(({data,error})=>{
   if(error||!data?.length){add(actsBox,'p',error?'No se pudieron cargar tus actividades.':'No tienes actividades a tu cargo.');return}
   for(const a of data)add(actsBox,'p',a.titulo+' · '+(a.proyecto?.nombre||'')+(a.fecha_inicio?' · '+a.fecha_inicio:' · Sin fecha'));
  },()=>{});
 }
 const estado=add(form,'p','','vv-perfil-estado');estado.setAttribute('role','status');
 const guardar=vvRotularIcono(add(form,'button','','vv-perfil-guardar'),'Guardar','save');guardar.type='submit';
 archivo.onchange=async()=>{const f=archivo.files?.[0];if(!f)return;estado.textContent='Preparando la foto…';
  try{p.foto=await vvFotoPerfil(f);pintarFoto();quitar.hidden=false;estado.textContent='Foto lista. Presiona Guardar.'}catch(e){estado.textContent=e.message}};
 quitar.onclick=()=>{p.foto=null;pintarFoto();quitar.hidden=true;estado.textContent='Se quitará la foto al guardar.'};
 form.onsubmit=async e=>{e.preventDefault();if(!nombre.value.trim()){estado.textContent='Escribe el nombre.';return}
  guardar.disabled=true;estado.textContent='Guardando…';
  const datos={persona_id:id,nombre_publico:nombre.value.trim(),pronombres:pron.value.trim()||null,rol_publico:rolp.value.trim()||null,semblanza:semb.value.trim()||null,foto:p.foto||null,mostrar:mostrar.checked};
  if(orden)datos.orden=Math.max(0,Math.min(999,Math.round(+orden.value||100)));
  const g=await client.from('vv_perfil_publico').upsert(datos,{onConflict:'persona_id'});
  guardar.disabled=false;
  if(g.error){estado.textContent='No se pudo guardar: '+g.error.message;return}
  estado.textContent=mostrar.checked?'Listo. El perfil ya aparece en «Quiénes somos» (se ve al recargar el sitio).':'Listo. Guardado sin mostrarse en el sitio.';
  d.dispatchEvent(new Event('vv-guardado'));
 };
 d.addEventListener('close',()=>d.remove());d.showModal();
 return d;
}
// Lista del equipo para coordinación general: quién tiene perfil, quién se muestra, y acceso a corregir u ocultar.
async function vvPerfilesEquipo(){
 const client=vvAccesoCliente();
 const [eq,pf]=await Promise.all([client.from('vv_equipo').select('id,nombre').eq('estado','activo').order('nombre'),client.from('vv_perfil_publico').select('persona_id,nombre_publico,mostrar,foto,semblanza')]);
 if(pf.error){await vvAvisarEnPagina('No se pudieron consultar los perfiles.'+vvErrorReal(pf.error));return}
 const d=document.createElement('dialog');d.className='vv-perfil';document.body.append(d);
 const cerrar=add(d,'button','✕','vv-perfil-cerrar');cerrar.type='button';vvRotularIcono(cerrar,'Cerrar','x',true);cerrar.onclick=()=>d.close();
 add(d,'h2','Perfiles del equipo');
 add(d,'p','Cada integrante escribe y decide mostrar su perfil. Aquí puedes corregir un error u ocultar un perfil si hace falta; avisa a la persona.','vv-perfil-ayuda');
 const lista=add(d,'div','','vv-perfil-lista');
 const pintar=(perfiles)=>{lista.replaceChildren();
  for(const e of eq.data||[]){const x=perfiles.find(y=>y.persona_id===e.id);const fila=add(lista,'div','','vv-perfil-fila');
   add(fila,'strong',x?.nombre_publico||e.nombre);
   add(fila,'span',!x?'Sin perfil':x.mostrar?'✓ Se muestra':'No se muestra',!x?'vv-perfil-gris':x.mostrar?'vv-perfil-si':'vv-perfil-gris');
   const b=add(fila,'button',x?'Editar perfil':'Crear perfil','vv-perfil-link');b.type='button';
   b.onclick=async()=>{const v=await vvMiPerfil(e.id,e.nombre);v?.addEventListener('vv-guardado',async()=>{const n=await client.from('vv_perfil_publico').select('persona_id,nombre_publico,mostrar,foto,semblanza');if(!n.error)pintar(n.data||[])})};
  }};
 pintar(pf.data||[]);
 d.addEventListener('close',()=>d.remove());d.showModal();
 return d
}
// Seguridad de la sesión y de las contraseñas del panel.
// 1) Computadora propia o compartida: en una compartida la sesión se cierra al cerrar la pestaña
//    y tras 15 minutos sin actividad; en una propia, tras 8 horas sin actividad.
// 2) Contraseñas: mínimo 12 caracteres con letras y números, sin nombres ni palabras del colectivo,
//    sin contraseñas comunes y sin contraseñas que aparezcan en filtraciones conocidas
//    (se consulta Have I Been Pwned enviando solo los primeros 5 caracteres de una huella; la contraseña nunca sale).
// 3) Una contraseña temporal (puesta por coordinación) se cambia obligatoriamente la primera vez que se entra.
const vvSegLimites={compartida:15*60*1000,propia:8*60*60*1000};
const vvSegClaves={modo:'vv-equipo-dispositivo',viva:'vv-sesion-viva',actividad:'vv-ultima-actividad'};
let vvSegReloj=0,vvSegAvisado=false,vvSegCanal=null;
// Pregunta a las otras pestañas del panel si siguen abiertas: abrir una segunda pestaña no debe cerrar la primera.
async function vvSegOtraPestana(){
 try{const bc=new BroadcastChannel('vv-panel-sesion');return await new Promise(ok=>{const t=setTimeout(()=>{bc.close();ok(false)},400);bc.onmessage=e=>{if(e.data==='aqui'){clearTimeout(t);bc.close();ok(true)}};bc.postMessage('hola')})}catch{return false}
}
const vvSegModo=()=>{try{return localStorage.getItem(vvSegClaves.modo)==='propia'?'propia':'compartida'}catch{return 'compartida'}};
const vvSegGuardar=(k,v,ses)=>{try{(ses?sessionStorage:localStorage).setItem(k,v)}catch{}};
const vvSegLeer=(k,ses)=>{try{return (ses?sessionStorage:localStorage).getItem(k)}catch{return null}};

// Antes de reanudar una sesión guardada: en una computadora compartida solo sigue abierta en la misma pestaña,
// y en cualquiera se descarta si pasó el tiempo de inactividad.
async function vvSegRevisarSesionGuardada(client){
 const modo=vvSegModo(),ultima=+vvSegLeer(vvSegClaves.actividad)||0;
 const cerrada=modo==='compartida'&&!vvSegLeer(vvSegClaves.viva,true)&&!(await vvSegOtraPestana());
 const vencida=ultima&&Date.now()-ultima>vvSegLimites[modo];
 if(cerrada||vencida){try{await client.auth.signOut({scope:'local'})}catch{}return vencida?'Tu sesión se cerró por seguridad después de un tiempo sin actividad. Vuelve a entrar.':''}
 return null;
}
function vvSegActividad(){vvSegAvisado=false;vvSegGuardar(vvSegClaves.actividad,String(Date.now()))}
function vvSegIniciar(){
 vvSegGuardar(vvSegClaves.viva,'1',true);vvSegActividad();
 try{vvSegCanal?.close();vvSegCanal=new BroadcastChannel('vv-panel-sesion');vvSegCanal.onmessage=e=>{if(e.data==='hola')vvSegCanal.postMessage('aqui')}}catch{}
 clearInterval(vvSegReloj);
 for(const e of ['pointerdown','keydown','wheel','touchstart'])document.addEventListener(e,vvSegActividadLigera,{passive:true,capture:true});
 vvSegReloj=setInterval(()=>{
  const limite=vvSegLimites[vvSegModo()],pasado=Date.now()-(+vvSegLeer(vvSegClaves.actividad)||Date.now());
  if(pasado>=limite){vvCopia28();vvSegDetener();vvAccesoSalir('Cerramos tu sesión por seguridad después de '+(vvSegModo()==='compartida'?'15 minutos':'8 horas')+' sin actividad. Lo que guardaste no se perdió.');return}
  if(!vvSegAvisado&&limite-pasado<=120000){vvSegAvisado=true;vvSegAviso('Tu sesión se cerrará en menos de dos minutos por inactividad. Mueve el mouse o presiona una tecla para seguir.')}
 },15000);
}
let vvSegUltimaMarca=0;
function vvSegActividadLigera(){const ahora=Date.now();if(vvSegAvisado){vvSegAviso('');vvSegActividad()}if(ahora-vvSegUltimaMarca>5000){vvSegUltimaMarca=ahora;vvSegActividad()}}
// Aviso flotante que se ve en cualquier pantalla del panel (inicio, editor o tablero).
function vvSegAviso(t){let a=document.getElementById('vv-seg-aviso');if(!t){a?.remove();return}if(!a){a=document.createElement('div');a.id='vv-seg-aviso';a.setAttribute('role','alert');(document.querySelector('dialog[open]:last-of-type')||document.body).append(a)}a.textContent=t+' ';const b=document.createElement('button');b.type='button';b.textContent='Seguir en el panel';b.onclick=()=>{vvSegActividad();a.remove()};a.append(b)}
function vvSegDetener(){
 clearInterval(vvSegReloj);vvSegAviso('');try{vvSegCanal?.close()}catch{}vvSegCanal=null;
 for(const e of ['pointerdown','keydown','wheel','touchstart'])document.removeEventListener(e,vvSegActividadLigera,{capture:true});
 try{sessionStorage.removeItem(vvSegClaves.viva);localStorage.removeItem(vvSegClaves.actividad)}catch{}
}

// ── Contraseñas ──
const vvSegComunes=['contraseña','contrasena','password','123456789012','qwertyuiopas','volcanvivo','colima2026','colima2025','abcdefghijkl','iloveyou1234','admin1234567','bienvenida12','bienvenido12'];
const vvSegSinAcentos=t=>String(t||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
// Revisa las reglas que no necesitan internet. Devuelve una lista de {ok,texto} para mostrar como guía.
function vvSegReglas(clave,contexto={}){
 const c=vvSegSinAcentos(clave),palabras=[...(contexto.palabras||[]),'volcan','vivo','colima','ccj','equipo','panel'];
 const correo=vvSegSinAcentos(contexto.correo||'').split('@')[0];if(correo.length>=4)palabras.push(correo);
 const personales=palabras.map(vvSegSinAcentos).flatMap(p=>p.split(/[^a-z0-9]+/)).filter(p=>p.length>=4);
 return [
  {ok:clave.length>=12,texto:'Al menos 12 caracteres (una frase de varias palabras es fácil de recordar)'},
  {ok:/[a-zA-ZáéíóúñÁÉÍÓÚÑ]/.test(clave)&&/\d/.test(clave),texto:'Letras y números'},
  {ok:!personales.some(p=>c.includes(p)),texto:'Sin tu nombre, tu correo ni palabras como Volcán Vivo o Colima'},
  {ok:!vvSegComunes.some(p=>c.includes(p))&&!/(.)\1{3,}/.test(c)&&!/(0123|1234|2345|3456|4567|5678|6789|abcd|qwer|asdf)/.test(c),texto:'Que no sea una contraseña común ni una secuencia (1234, qwer, aaaa)'}
 ];
}
// Consulta si la contraseña aparece en filtraciones conocidas. Solo se envían los primeros 5 caracteres
// de su huella SHA-1; la contraseña no sale de tu computadora. Si no hay internet, no bloquea.
async function vvSegFiltrada(clave){
 try{
  const h=[...new Uint8Array(await crypto.subtle.digest('SHA-1',new TextEncoder().encode(clave)))].map(b=>b.toString(16).padStart(2,'0')).join('').toUpperCase();
  const r=await fetch('https://api.pwnedpasswords.com/range/'+h.slice(0,5),{headers:{'Add-Padding':'true'}});
  if(!r.ok)return false;
  return (await r.text()).split('\n').some(l=>{const [suf,n]=l.trim().split(':');return suf===h.slice(5)&&+n>0});
 }catch{return false}
}
// Ventana para elegir contraseña nueva. obligatoria=true no se puede cerrar (primera entrada con contraseña temporal).
function vvSegVentanaClave({obligatoria=false,recuperando=false,alTerminar}={}){
 const user=window.__vvAccesoReal?.user||{},persona=typeof vvAccesoPersona!=='undefined'?vvAccesoPersona:null;
 const contexto={correo:user.email,palabras:[persona?.nombre,persona?.nombre_completo].filter(Boolean)};
 const d=document.createElement('dialog');d.className='vv-perfil vv-clave';document.body.append(d);
 if(obligatoria)d.dataset.obligatoria='1'
 if(obligatoria)d.addEventListener('cancel',e=>e.preventDefault());
 else{const cerrar=add(d,'button','✕','vv-perfil-cerrar');cerrar.type='button';vvRotularIcono(cerrar,'Cerrar','x',true);cerrar.onclick=()=>d.close()}
 add(d,'h2',recuperando?'Recupera tu contraseña':obligatoria?'Elige tu propia contraseña':'Cambiar mi contraseña');
 add(d,'p',recuperando?'Elige una nueva contraseña para recuperar el acceso a tu cuenta.':obligatoria?'Entraste con una contraseña temporal. Antes de seguir, elige una que solo tú conozcas.':'Elige una contraseña que solo tú conozcas.','vv-perfil-ayuda');
 add(d,'p','No uses la misma de tu correo personal, de redes sociales ni de otras cuentas de la organización: si una se filtra, las demás quedan expuestas. Un gestor de contraseñas (el de tu navegador o Bitwarden) ayuda a tener una distinta para cada cuenta.','vv-clave-consejo');
 const form=add(d,'form','','vv-perfil-form');
 const campo=(t,auto)=>{const l=add(form,'label',t);const i=add(l,'input');i.type='password';i.autocomplete=auto;i.required=true;return i};
 const nueva=campo('Nueva contraseña','new-password'),otra=campo('Escríbela otra vez','new-password');
 const verL=add(form,'label','','vv-perfil-mostrar');const ver=add(verL,'input');ver.type='checkbox';add(verL,'span','Mostrar lo que escribo');
 ver.onchange=()=>{nueva.type=otra.type=ver.checked?'text':'password'};
 const lista=add(form,'ul','','vv-clave-reglas');lista.setAttribute('aria-live','polite');
 const pintar=()=>{lista.replaceChildren();for(const r of vvSegReglas(nueva.value,contexto)){const li=add(lista,'li',(r.ok?'✓ ':'○ ')+r.texto);li.className=r.ok?'vv-clave-ok':''}};pintar();nueva.oninput=pintar;
 const estado=add(form,'p','','vv-perfil-estado');estado.setAttribute('role','status');
 const acciones=add(form,'div','','vv-clave-acciones');
 const guardar=vvRotularIcono(add(acciones,'button','','vv-perfil-guardar'),'Guardar contraseña','key-round');guardar.type='submit';
 if(obligatoria){const salir=add(acciones,'button','Salir','vv-perfil-link');salir.type='button';salir.onclick=()=>{d.close();vvAccesoSalir('Cerraste tu sesión.')}}
 form.onsubmit=async e=>{e.preventDefault();
  const falta=vvSegReglas(nueva.value,contexto).find(r=>!r.ok);
  if(falta){estado.textContent='Falta: '+falta.texto.toLowerCase()+'.';return}
  if(nueva.value!==otra.value){estado.textContent='Las dos contraseñas no coinciden.';return}
  guardar.disabled=true;estado.textContent='Revisando que no aparezca en filtraciones conocidas…';
  if(await vvSegFiltrada(nueva.value)){guardar.disabled=false;estado.textContent='Esta contraseña aparece en filtraciones de internet: alguien ya la conoce. Elige otra que no hayas usado antes.';return}
  estado.textContent='Guardando…';
  const {error}=await vvAccesoCliente().auth.updateUser({password:nueva.value,data:{clave_propia:true}});
  guardar.disabled=false;
  if(error){estado.textContent='No se pudo cambiar: '+(/weak|pwned|leaked|characters/i.test(error.message)?'la contraseña no cumple las reglas de seguridad; elige otra más larga.':error.message);return}
  nueva.value=otra.value='';pintar();
  if(window.__vvAccesoReal?.user)window.__vvAccesoReal.user.user_metadata={...(window.__vvAccesoReal.user.user_metadata||{}),clave_propia:true};
  estado.textContent='✓ Listo. La próxima vez entra con tu nueva contraseña.';
  if(obligatoria)setTimeout(()=>{d.close();alTerminar?.()},900);
 };
 d.addEventListener('close',()=>d.remove());d.showModal();nueva.focus();
 return d;
}
// Barra primaria e identidad visual, solo en el área privada.
function vvInicioRuta017(r=location.hash.replace(/^#\//,'')){
 if(['proyecto','misproyectos','proyectos'].includes(r)||r.startsWith('proyecto/'))return 'misproyectos'
 if(['semana','mes','dia','gantt','disponibilidad','calendario'].includes(r))return 'calendario'
 if(['permisos','coordinacion','equipo','responsabilidades','ultimos-accesos','cuentas-sin-vincular'].includes(r))return 'permisos'
 return r||'inicio'
}
function vvInicioMenu017(vista){
 for(const nav of document.querySelectorAll('.vv-inicio-nav017')){
  // Si una vista del tablero dentro del mismo menú está activa, solo ella queda marcada.
  const vistaTablero=!!nav.querySelector('.vv-inicio-vistas017 [aria-current]')
  for(const n of nav.querySelectorAll('[data-vista]')){
   if(!vistaTablero&&n.dataset.vista===vvInicioRuta017(vista))n.setAttribute('aria-current','page')
   else n.removeAttribute('aria-current')
  }
 }
}
// Menú contraído a solo iconos: se recuerda en este navegador.
const vvInicioClaveContraido017='vv-menu-contraido-017'
// Etiqueta corta visible solo para símbolos que se repiten o no se entienden solos.
const vvInicioCortas017=Object.freeze({porAsignar:'Por asignar',permisos:'Permisos',colectivo:'General','g-equipo':'Cuidados',resumen:'Resumen',controles:'Controles'})
function vvInicioContraido017(){try{return localStorage.getItem(vvInicioClaveContraido017)==='1'}catch{return false}}
// Botón de solo símbolo: el texto queda para lectores de pantalla y el globito lo muestra al pasar el cursor o enfocar.
function vvSoloIcono017(b,texto,icono,etiqueta=texto){
 if(!b)return b
 vvRotularIcono(b,texto,icono)
 const t=b.lastChild;if(t&&t.nodeType===3){const s=document.createElement('span');s.className='vv-etq017';s.textContent=t.textContent;t.replaceWith(s)}
 b.classList.add('vv-solo-icono017');b.setAttribute('aria-label',etiqueta);b.dataset.globo017=texto;b.removeAttribute('title')
 return b
}
function vvInicioEtiquetar017(b,texto,clave){
 const s=b.lastElementChild?.tagName==='SPAN'?b.lastElementChild:null;if(s)s.classList.add('vv-etq017')
 b.setAttribute('aria-label',texto);b.dataset.globo017=texto;b.removeAttribute('title')
 const corta=vvInicioCortas017[clave];if(corta&&!b.querySelector('.vv-corta017')){const c=document.createElement('span');c.className='vv-corta017';c.textContent=corta;c.setAttribute('aria-hidden','true');b.append(c)}
}
function vvInicioAplicarContraido017(contraido=vvInicioContraido017()){
 document.documentElement.classList.toggle('vv-menu-contraido017',contraido)
 for(const b of document.querySelectorAll('.vv-inicio-contraer017')){
  vvSoloIcono017(b,contraido?'Expandir menú':'Contraer menú',contraido?'panel-left-open':'panel-left-close')
  b.setAttribute('aria-expanded',String(!contraido))
 }
}
function vvInicioCambiarContraido017(){
 const contraido=!vvInicioContraido017()
 try{localStorage.setItem(vvInicioClaveContraido017,contraido?'1':'0')}catch{}
 vvInicioAplicarContraido017(contraido)
 vvInicioGlobo017.ocultar()
}
// Globito que se muestra aunque el texto del botón esté visible (explicación breve de una acción).
function vvGloboSiempre017(b,texto){if(!b)return b;b.dataset.globo017=texto;b.dataset.globoSiempre017='1';b.setAttribute('aria-description',texto);return b}
// Globito único y accesible: aparece al pasar el cursor o al enfocar con teclado si el texto no está a la vista.
const vvInicioGlobo017=(()=>{
 let g=null,actual=null
 const textoVisible=el=>{const s=el.querySelector(':scope > .vv-etq017');if(!s)return false;const c=getComputedStyle(s);return c.display!=='none'&&c.clipPath==='none'&&s.getBoundingClientRect().width>2}
 const ocultar=()=>{if(g)g.hidden=true;actual=null}
 const mostrar=el=>{
  if(!el?.dataset.globo017||textoVisible(el)&&!el.dataset.globoSiempre017){ocultar();return}
  if(!g){g=document.createElement('div');g.className='vv-globo017';g.setAttribute('role','tooltip');g.id='vv-globo017';g.hidden=true;document.body.append(g)}
  actual=el;g.textContent=el.dataset.globo017;g.hidden=false
  const r=el.getBoundingClientRect(),w=g.offsetWidth,h=g.offsetHeight,lado=!!el.closest('.vv-inicio-nav017,.vv-tab-lateral')&&r.right+w+12<innerWidth
  let x=lado?r.right+10:r.left+r.width/2-w/2,y=lado?r.top+r.height/2-h/2:r.bottom+8
  if(!lado&&y+h>innerHeight-4)y=r.top-h-8
  g.style.left=Math.max(4,Math.min(innerWidth-w-4,x))+'px';g.style.top=Math.max(4,y)+'px'
  g.dataset.lado=lado?'derecha':'abajo'
 }
 const objetivo=e=>e.target?.closest?.('[data-globo017]')
 document.addEventListener('pointerover',e=>{const el=objetivo(e);if(el&&e.pointerType!=='touch')mostrar(el);else if(actual&&!el)ocultar()})
 document.addEventListener('pointerout',e=>{const el=objetivo(e);if(el&&!el.contains(e.relatedTarget)&&document.activeElement!==el)ocultar()})
 document.addEventListener('focusin',e=>{const el=objetivo(e);if(el&&el.matches(':focus-visible'))mostrar(el);else ocultar()})
 document.addEventListener('focusout',ocultar)
 document.addEventListener('keydown',e=>{if(e.key==='Escape')ocultar()})
 // Al desplazar, el globito sigue al botón; si el botón ya no se ve, se oculta.
 const recolocar=()=>{if(!actual)return;const r=actual.getBoundingClientRect();if(!actual.isConnected||r.bottom<0||r.top>innerHeight)ocultar();else mostrar(actual)}
 document.addEventListener('scroll',recolocar,true)
 addEventListener('resize',recolocar)
 return {ocultar}
})()
function vvInicioNavegar017(padre,global=false){
 if(padre.querySelector(':scope > .vv-inicio-nav017'))return
 const real=window.__vvAccesoReal,persona=vvAccesoPersona
 if(!real?.user||!real.permitido&&!persona)return
 const aliada=vvAccesoProyectos.length&&vvAccesoProyectos.every(a=>a.rol==='aliada')
 const coord=vvProyectosCoordinados().length>0||real.rol==='general'
 const admin=real.rol==='admin',miembros=admin||!!persona&&!aliada
 const nav=document.createElement('nav');nav.className='vv-inicio-nav017';nav.setAttribute('aria-label','Navegación principal del panel')
 if(global){
  nav.id='vv-inicio-nav-global017'
  // Logo una sola vez, arriba del menú.
  const marca=document.createElement('div');marca.className='vv-inicio-marca017'
  const logo=document.querySelector('body>header .vv-logo');if(logo){const l=logo.cloneNode();l.removeAttribute('id');l.alt='';marca.append(l)}
  const nombre=document.createElement('strong');nombre.textContent='Volcán Vivo';marca.append(nombre)
  vvNav30.marca(marca);nav.append(marca)
 }
 const contraer=document.createElement('button');contraer.type='button';contraer.className='vv-inicio-contraer017';nav.append(contraer)
 contraer.onclick=vvInicioCambiarContraido017
 const rotularNav=(b,t,i)=>{vvRotularIcono(b,t,i);const etiqueta=document.createElement('span');etiqueta.textContent=t;b.lastChild.replaceWith(etiqueta)}
 const menu=document.createElement('button');menu.type='button';menu.className='vv-inicio-menu017';vvSoloIcono017(menu,'Menú del panel','menu');menu.setAttribute('aria-expanded','false');nav.append(menu)
 const cuerpo=document.createElement('div');cuerpo.className='vv-inicio-rutas017';nav.append(cuerpo);cuerpo.id='vv-inicio-rutas-'+(global?'inicio':'tablero');menu.setAttribute('aria-controls',cuerpo.id)
 const expandir=v=>menu.setAttribute('aria-expanded',String(v))
 menu.onclick=()=>expandir(menu.getAttribute('aria-expanded')!=='true')
 nav.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){expandir(false);menu.focus()}})
 const rutas=[
  ['inicio','Inicio',()=>vvNav30.casa(),true],
  ['mis-tareas','Mis tareas',()=>vvTablero('mio'),!!persona],
  ['porAsignar','Tareas por asignar',()=>vvTablero('porAsignar'),miembros&& (admin||vvAccesoProyectos.length>0)],
  ['misproyectos','Proyectos',()=>vvTablero('misproyectos'),miembros||!!aliada],
  ['editar-pagina','Editar mi página web',()=>vvAbrirEditarPaginaWeb(),vvProyectosEditablesWeb().length>0],
  ['calendario','Calendario',()=>vvTablero('semana'),miembros||!!vvAccesoProyectos.some(a=>(a.permisos_aliada||[]).includes('calendario'))],
  ['documentacion','Documentación',()=>vvTablero('documentacion'),miembros||!!vvAccesoProyectos.some(a=>(a.permisos_aliada||[]).includes('documentos')||(a.permisos_aliada||[]).includes('biblioteca'))],
  ['inventario','Inventario',()=>vvTablero('inventario'),miembros],
  ['ayuda','Ayuda',()=>vvTablero('ayuda'),true],
  ['permisos','Equipo y permisos',()=>vvAccesoAbrir('Equipo y permisos',admin?vvEquipoAdmin:vvEquipoAmbito),admin||coord&&!aliada]
 ]
 // Las vistas propias del tablero se agregan aquí, en el mismo menú; Ayuda queda al final.
 const vistas=document.createElement('div');vistas.className='vv-inicio-vistas017';vistas.hidden=true
 let ayudaBoton=null
 for(const [id,t,fn,permitida] of rutas){
  if(!permitida)continue
  const visible=id==='permisos'?'Permisos':t
  const b=document.createElement('button');b.type='button';rotularNav(b,visible,vvIconosRuta[id]);b.dataset.vista=id;vvInicioEtiquetar017(b,t,id)
  if(id==='ayuda'){b.classList.add('vv-inicio-ayuda017');ayudaBoton=b}else cuerpo.append(b)
  b.onclick=async()=>{if(root.antesSalir30&&!await root.antesSalir30())return;expandir(false);if(id==='inicio'||id==='editar-pagina')fn();else if(id==='ayuda'&&global)vvAyudaAyuda();else if(b.getAttribute('aria-current')!=='page')vvNav30.abrir(id,fn)}
 }
 cuerpo.append(vistas);if(ayudaBoton)cuerpo.append(ayudaBoton)
 const ancla=!global&&(padre.querySelector(':scope > .vv-tab-hola')||padre.querySelector(':scope > .inicioFijo30'))
 // En Inicio la barra vive en la franja de arriba: en celular el símbolo de menú queda en la misma línea que la cuenta.
 const franja=global&&document.querySelector('body>header')
 if(ancla)ancla.after(nav);else if(franja)franja.append(nav);else padre.prepend(nav)
 if(global)document.body.classList.add('vv-inicio-con-nav017')
 vvInicioAplicarContraido017()
 vvInicioMenu017()
}
function vvInicioLogoID017(v){
 const x=String(v||'').trim();if(!x)return ''
 let u;try{u=new URL(x)}catch{throw Error('Usa el enlace de una imagen de Google Drive.')}
 const path=/^\/file\/d\/([A-Za-z0-9_-]{10,100})(?:\/view)?\/?$/.exec(u.pathname)
 const id=path?.[1]||(/^\/(open|uc|thumbnail)\/?$/.test(u.pathname)?u.searchParams.get('id'):'')
 if(u.protocol!=='https:'||u.hostname!=='drive.google.com'||u.username||u.password||u.port||!/^[A-Za-z0-9_-]{10,100}$/.test(id||''))throw Error('Enlace no válido. Usa un PNG o WebP recortado y liviano de Google Drive.')
 return id
}
function vvInicioTipo017(slug,tipo){
 const etiquetas={propio:'Proyecto propio',externo_acompanado:'Proceso externo acompañado',representacion:'Representación'}
 if(Object.hasOwn(etiquetas,tipo))return etiquetas[tipo]
 if(slug==='cumbre-climatica-juvenil')return etiquetas.externo_acompanado
 if(slug==='representacion-de-sociedad-civil-en-el-consejo-estatal-de-cambio-clima')return etiquetas.representacion
 return etiquetas.propio
}
function vvInicioImagen017(titulo,id,editable){
 if(!/^[A-Za-z0-9_-]{10,100}$/.test(id||''))return
 const circulo=titulo.querySelector('.vv-inicial');if(!circulo)return
 const m=document.createElement('img');m.alt='';m.width=46;m.height=46;m.decoding='async';m.loading='lazy';m.referrerPolicy='no-referrer';m.dataset.estado='cargando';m.className='vv-inicio-logo017'
 m.onload=()=>{circulo.hidden=true;delete m.dataset.estado}
 m.onerror=()=>{m.remove();if(editable){const s=document.createElement('small');s.className='vv-inicio-logo-aviso017';s.textContent='No se pudo ver el logo de Drive; se conserva la inicial.';s.setAttribute('role','status');titulo.after(s)}}
 titulo.prepend(m)
 m.src='https://drive.google.com/thumbnail?sz=w192&id='+encodeURIComponent(id)
}
function vvInicioFichaForm017(cliente,p,relleno,hecho){
 const d=document.createElement('dialog');d.className='vv-inicio-form017';d.setAttribute('aria-label','Editar tarjeta de '+p.nombre)
 const h=document.createElement('h2');h.textContent='Editar tarjeta de '+p.nombre;d.append(h)
 const f=document.createElement('form');d.append(f)
 const campo=(texto,tipo)=>{const l=document.createElement('label');l.textContent=texto;const x=document.createElement(tipo);l.append(x);f.append(l);return x}
 const descripcion=campo('Descripción corta','textarea');descripcion.maxLength=180;descripcion.rows=3;descripcion.value=relleno.descripcion||''
 const logo=campo('Enlace a imagen ligera de Drive','input');logo.type='url';logo.value=relleno.logo?'https://drive.google.com/file/d/'+relleno.logo+'/view':''
 const nota=document.createElement('p');nota.textContent='Usa un PNG o WebP con fondo transparente y márgenes recortados. El logo solo aparece en Inicio; si Drive no lo puede mostrar, se conserva la inicial. No cambies el acceso del archivo a público para forzar la vista.';f.append(nota)
 const msg=document.createElement('p');msg.role='alert';f.append(msg)
 const guardar=document.createElement('button');guardar.type='submit';vvRotularIcono(guardar,'Guardar tarjeta','save');f.append(guardar)
 const cancelar=document.createElement('button');cancelar.type='button';vvRotularIcono(cancelar,'Cancelar','x');cancelar.onclick=()=>d.close();f.append(cancelar)
 f.onsubmit=async ev=>{
  ev.preventDefault();msg.textContent='';guardar.disabled=true;cancelar.disabled=true
  try{const logoId=vvInicioLogoID017(logo.value),r=await cliente.rpc('vv_guardar_inicio_proyecto_01700',{p_proyecto:p.id,p_descripcion:descripcion.value.trim(),p_logo:logoId||null})
   if(r.error)throw r.error
   if(r.data!==p.id)throw Error('No se confirmó el guardado.')
   d.close();hecho()
  }catch(error){msg.textContent='No se guardó. '+(error?.message||'Intenta de nuevo.')}finally{guardar.disabled=false;cancelar.disabled=false}
 }
 d.addEventListener('close',()=>d.remove(),{once:true})
 document.body.append(d);d.showModal();descripcion.focus()
}
// Inicio liviano: se agregan solo las filas que permite Supabase y corresponden al ámbito.
function vvResumenInicio(padre,{admin,general,cliente,real}){
 const zona='America/Mexico_City', hoy=vvHoyPanel(), tope=vvTabIso(vvTabSumar(vvTabFecha(hoy),30))
 const vigente=a=>!a.vence||a.vence>=hoy
 const asignadas=vvAccesoProyectos.filter(a=>vigente(a)&&a.rol!=='aliada')
 const propias=new Map(asignadas.filter(a=>a.proyecto).map(a=>[a.proyecto_id,{...a.proyecto,id:a.proyecto_id}]))
 const puedeVerPrivadas=id=>admin||asignadas.some(a=>a.proyecto_id===id&&(a.rol==='coordinacion'||!general&&a.rol==='edicion'))
 const catalogo=(admin?window.__vvEditorAuthorized?.proyectos||[]:[...propias.values()]).filter(p=>p.activo!==false)
 const ids=catalogo.map(p=>p.id)
 const actual=()=>padre.isConnected&&real===window.__vvAccesoReal
 const boton=(base,t,fn,cl='')=>{const b=add(base,'button',t,cl);b.type='button';vvRotularIcono(b,t);b.onclick=fn;return b}
 const seccion=(titulo,cl='vv-resumen-bloque')=>{const b=add(padre,'section','',cl);add(b,'h2',titulo);return b}
 const abrir=(ruta,vista,op={})=>vvNav30.abrir(ruta,()=>vvTablero(vista,op))
 const error=(base,contexto,e)=>{if(actual()){const p=add(base,'p',contexto+' '+(e?.message||'No se recibió una respuesta válida.')+(e?.code?' ('+e.code+')':''),'vv-resumen-error');p.role='alert'}}
 const controla=r=>{if(r.error)throw r.error;return r.data}
 async function leer(tabla,cols,campo,claves){
  if(!claves.length)return []
  const todas=[]
  for(let i=0;i<claves.length;i+=80){
   for(let offset=0;;offset+=500){
    const data=controla(await cliente.from(tabla).select(cols).in(campo,claves.slice(i,i+80)).order('id').range(offset,offset+499))
    if(!Array.isArray(data))throw Error('El servicio no devolvió la lista esperada.')
    todas.push(...data)
    if(data.length<500)break
   }
  }
  return todas
 }
 const hero=seccion(admin?'Resumen del colectivo':'Resumen de tus proyectos','vv-resumen-cabecera')
 add(hero,'p',admin?'Administración · Estado de los proyectos activos.':'Trabajo de los proyectos en los que participas.')
 if(general&&!admin)boton(hero,'Abrir Coordinación General',()=>abrir('colectivo','colectivo'),'vv-resumen-atajo')
 const metricas=admin?add(hero,'div','','vv-resumen-metricas'):null
 const proyectos=seccion('Proyectos activos'), agenda=seccion('Próximas actividades')
 const avisoBox=admin?seccion('Avisos para actuar'):null
 const espera=add(proyectos,'p','Consultando proyectos…');espera.role='status'
 const metric=(base,valor,label)=>{
  const m=add(base,'div','','vv-resumen-metrica')
  add(m,'span',valor+' '+label,'vv-resumen-metrica-lectura')
  add(m,'strong',String(valor)).setAttribute('aria-hidden','true')
  m.append(' ')
  add(m,'span',label,'vv-resumen-metrica-etiqueta').setAttribute('aria-hidden','true')
 }
 const arr=avisoBox&&add(avisoBox,'div','','vv-resumen-avisos')
 const aviso=(titulo,fn)=>{const card=add(arr,'article','','vv-resumen-aviso');boton(card,titulo,fn);return card}
 const inicial=(el,p)=>vvInicialProyecto(el,p.nombre,vvColorProyecto(p))
 const abrirProyecto=(id,pestana='avance',restaurar)=>abrir('proyecto','misproyectos',{proyecto:id,pestana,restaurar})
 const abierta=t=>['pendiente','aceptada','en_curso','bloqueada'].includes(t.estado)
 const sinAsignar=t=>abierta(t)&&!t.tiene_responsable&&!t.asignado_a&&!t.responsables?.length
 const vencida=t=>abierta(t)&&t.fecha_limite&&t.fecha_limite<hoy
 const cuenta=(ts,pred)=>ts.filter(pred).length
 const labels=n=>n===1?['tarea por hacer','tarea completada','tarea por asignar','tarea vencida']:['tareas por hacer','tareas completadas','tareas por asignar','tareas vencidas']
 const cifras=ts=>[cuenta(ts,abierta),cuenta(ts,t=>t.estado==='completada'),cuenta(ts,sinAsignar),cuenta(ts,vencida)]
 const sinEquipo=admin&&aviso('Proyectos sin equipo',()=>abrir('misproyectos','misproyectos',{restaurar:{soloSinEquipo:true}}))
 const porAsignar=admin&&aviso('Tareas por asignar por proyecto',()=>abrir('porAsignar','porAsignar'))
 const describe=(card,t)=>add(card,'p',t)
 if(admin){
  const ult=aviso('Últimos accesos',()=>vvNav30.abrir('ultimos-accesos',vvUltimosAccesos))
  const sinCuenta=aviso('Cuentas sin vincular',()=>vvNav30.abrir('cuentas-sin-vincular',()=>vvUltimosAccesos({sinVincular:true})))
  const inventario=aviso('Préstamos vencidos de inventario',()=>abrir('inventario','inventario',{restaurar:{inventarioVencidos:true}}))
  const documentos=aviso('Documentos por revisar',()=>abrir('documentacion','documentacion',{restaurar:{soloRevision:true}}))
  const avisoCarga=async(card,contexto,fn)=>{
   const cargando=describe(card,'Consultando…')
   try{await fn()}catch(e){error(card,contexto,e)}finally{cargando.remove()}
  }
  const cuentas=Promise.resolve().then(()=>cliente.rpc('vv_estado_cuentas_equipo',{p_proyecto:null})).then(controla)
  avisoCarga(ult,'No se pudieron consultar los accesos.',async()=>{
   const datos=await cuentas
   if(!Array.isArray(datos))throw Error('Respuesta de accesos no válida.')
   if(!actual())return
   const reciente=datos.map(x=>x.ultimo_acceso_en).filter(x=>x&&Number.isFinite(Date.parse(x))).sort((a,b)=>Date.parse(b)-Date.parse(a))[0]
   describe(ult,reciente?'Último acceso · '+new Intl.DateTimeFormat('es-MX',{timeZone:zona,dateStyle:'medium',timeStyle:'short'}).format(new Date(reciente)):'No hay accesos registrados.')
  })
  avisoCarga(sinCuenta,'No se pudieron consultar las vinculaciones.',async()=>{
   const datos=await cuentas
   if(!Array.isArray(datos))throw Error('Respuesta de cuentas no válida.')
   if(actual())describe(sinCuenta,((n)=>n+(n===1?' cuenta sin vincular':' cuentas sin vincular'))(datos.filter(x=>x.cuenta_vinculada===false).length))
  })
  avisoCarga(inventario,'No se pudieron consultar los préstamos vencidos.',async()=>{
   const n=await vvPrestamosVencidosResumen(cliente)
   if(actual())describe(inventario,n+(n===1?' pieza con devolución vencida':' piezas con devolución vencida'))
  })
  describe(documentos,'Total de proyectos activos. Abre un proyecto para revisar su lista.')
  async function revisarDocs(activos){
   await avisoCarga(documentos,'No se pudieron consultar las revisiones.',async()=>{
    const rows=await leer('vv_documentos_proyecto','id,proyecto_id,estado,revisar_el,tipo','proyecto_id',activos.map(p=>p.id))
    if(!actual())return
    const revisar=rows.filter(x=>vvDocumentoPorRevisar(x,tope))
    describe(documentos,revisar.length+(revisar.length===1?' documento':' documentos')+' por revisar en proyectos activos (en revisión, vencidos o con fecha en los próximos 30 días).')
    const cont=new Map()
    for(const x of revisar)cont.set(x.proyecto_id,(cont.get(x.proyecto_id)||0)+1)
    for(const p of activos)if(cont.has(p.id))boton(documentos,p.nombre+' · '+cont.get(p.id)+(cont.get(p.id)===1?' documento por revisar':' documentos por revisar'),()=>abrirProyecto(p.id,'documentos',{soloRevision:true}),'vv-resumen-enlace')
   })
  }
  preparar().then(activos=>{if(activos&&actual())revisarDocs(activos);else if(actual())describe(documentos,'No se pudo determinar qué proyectos están activos.')})
 }else preparar()

 async function preparar(){
  try{
   const cierres=await leer('vv_cierres_proyecto','id,proyecto_id,reabrir','proyecto_id',ids)
   if(!actual())return
   const cerrados=new Set(cierres.filter(c=>c.reabrir!==true).map(c=>c.proyecto_id))
   let activos=catalogo.filter(p=>!cerrados.has(p.id)).sort((a,b)=>a.nombre.localeCompare(b.nombre,'es'))
   const vigentesIds=activos.map(p=>p.id), permitidos=new Set(vigentesIds)
   const tipos=await vvLeerTipos01100(cliente,vigentesIds).catch(e=>{error(proyectos,'No se pudo consultar el tipo de proyecto.',e);return null})
   if(!actual())return
   const metadatos=new Map((tipos?.filas||[]).map(p=>[p.id,p]))
   activos=activos.map(p=>({...p,...metadatos.get(p.id)}))
   const tarjetas={}
   for(const [tipo,titulo] of [['propio',null],['externo_acompanado','Procesos externos acompañados'],['representacion','Representaciones']]){
    if(tipo!=='propio'&&!activos.some(p=>vvTipoProyecto01100(p)===tipo))continue
    const bloque=titulo?seccion(titulo):proyectos
    tarjetas[tipo]=add(bloque,'div','','vv-resumen-proyectos')
   }
   const cards=new Map()
   for(const p of activos){
    const tipo=vvTipoProyecto01100(p),card=add(tarjetas[tipo],'article','','vv-resumen-proyecto');card.dataset.proyecto=p.id
    const titulo=add(card,'h3',p.nombre);inicial(titulo,p)
    const etiquetaTipo=add(card,'span',vvInicioTipo017(p.slug,tipo),'vv-tipo-proyecto vv-inicio-tipo017')
    const detalle=add(card,'p',p.descripcion_corta?.trim()||'Sin descripción todavía.','vv-inicio-descripcion017')
    const coord=add(card,'p','Cargando coordinación…','vv-inicio-coord017')
    const data=add(card,'div','Calculando avance…');cards.set(p.id,{titulo,data,card,tipo:etiquetaTipo,detalle,coord})
    boton(card,'Abrir proyecto →',()=>abrirProyecto(p.id),'vv-resumen-enlace').setAttribute('aria-label','Abrir proyecto '+p.nombre)
   }
   if(!activos.length)add(proyectos,'p','No hay proyectos activos con tu acceso.')
   if(vigentesIds.length)(async()=>{
    try{
     const filas=[]
     for(let i=0;i<vigentesIds.length;i+=80){
      const r=controla(await cliente.rpc('vv_inicio_proyectos_01700',{p_proyectos:vigentesIds.slice(i,i+80)}))
      if(!Array.isArray(r))throw Error('No se recibió la información de las tarjetas.')
      filas.push(...r)
     }
     if(!actual())return
     const metas=new Map(filas.map(m=>[m.id,m]))
     for(const p of activos){
      const f=cards.get(p.id),m=metas.get(p.id)
      if(!m){f.coord.textContent='Coordinación no disponible';continue}
      f.tipo.textContent=vvInicioTipo017(p.slug,tipos?.disponible?vvTipoProyecto01100(p):m.tipo)
      f.detalle.textContent=m.descripcion?.trim()||p.descripcion_corta?.trim()||'Sin descripción todavía.'
      f.coord.textContent=(m.coordinacion||[]).length?'Coordina: '+m.coordinacion.join(', '):'Sin coordinación asignada'
      vvInicioImagen017(f.titulo,m.logo,m.edita)
      if(m.edita)boton(f.card,'Editar tarjeta',()=>vvInicioFichaForm017(cliente,p,m,()=>{
       padre.replaceChildren()
       const status=add(padre,'p','Tarjeta guardada.');status.role='status'
       vvResumenInicio(padre,{admin,general,cliente,real})
      }),'vv-resumen-enlace')
     }
    }catch(e){
     if(!actual())return
     for(const f of cards.values())f.coord.textContent='Coordinación no disponible'
     if(['PGRST202','42883'].includes(e?.code))error(proyectos,'La edición de tarjetas requiere la actualización 01700.',{message:'El inicio sigue disponible.'})
     else error(proyectos,'No se pudo consultar la identidad de los proyectos.',e)
    }
   })()
   if(admin)leer('vv_asignaciones_proyecto','id,persona_id,proyecto_id,vence,rol,persona:vv_equipo(id,estado,auth_user_id)','proyecto_id',vigentesIds).then(equipo=>{
    if(!actual())return
    const conEquipo=new Set(equipo.filter(a=>vigente(a)&&a.persona?.estado==='activo'&&a.persona.auth_user_id!==real.user?.id).map(a=>a.proyecto_id))
    const faltan=activos.filter(p=>!conEquipo.has(p.id))
    describe(sinEquipo,faltan.length+(faltan.length===1?' proyecto':' proyectos')+' sin equipo vigente')
    for(const p of faltan)boton(sinEquipo,p.nombre,()=>abrirProyecto(p.id,'cuidados'),'vv-resumen-enlace')
   }).catch(e=>error(sinEquipo,'No se pudo revisar el equipo de los proyectos.',e))
   if(vigentesIds.length)vvLeerColores(cliente,vigentesIds).then(colores=>{
    if(!actual())return
    for(const p of activos)cards.get(p.id).titulo.querySelector('.vv-inicial').style.background=vvColorProyecto({...p,color:colores[p.id]})
   }).catch(e=>error(proyectos,'',e))
   const as=leer('vv_actividades_proyecto','id,proyecto_id,privada,titulo,estado,fecha_inicio','proyecto_id',vigentesIds).then(rows=>rows.filter(a=>permitidos.has(a.proyecto_id)&&(!a.privada||puedeVerPrivadas(a.proyecto_id))))
   as.then(rows=>{
    if(!actual())return
    const futuras=vvProximas(rows.filter(a=>a.estado!=='borrador'),hoy).slice(0,8)
    if(!futuras.length){add(agenda,'p','No hay actividades próximas.');return}
    const lista=add(agenda,'ul','','vv-resumen-actividades')
    for(const a of futuras){
     const p=activos.find(x=>x.id===a.proyecto_id)
     const li=add(lista,'li');add(li,'strong',a.titulo);add(li,'span',p.nombre+' · '+vvTabCorta(vvTabFecha(a.fecha_inicio)))
    }
   }).catch(e=>error(agenda,'No se pudieron leer las próximas actividades.',e))
   Promise.all([leer('vv_tareas_proyecto','id,proyecto_id,actividad_id,privada,estado,asignado_a,responsables,fecha_limite','proyecto_id',vigentesIds),as,vvLeerConjuntas01100(cliente,vigentesIds)]).then(([ts,act,conjuntas])=>{
    if(!actual())return
    if(!tipos)throw Error('La clasificación no está disponible.')
    const padres=new Map(act.map(a=>[a.id,a]))
    const ordinarias=ts.filter(t=>permitidos.has(t.proyecto_id)&&(!t.privada||puedeVerPrivadas(t.proyecto_id))&&(!t.actividad_id||padres.get(t.actividad_id)?.proyecto_id===t.proyecto_id))
    const visibles=vvCombinarTareas01100(ordinarias,conjuntas.filas.filter(t=>!t.privada||t.proyectos_ids.some(puedeVerPrivadas)))
    const grupos=new Map(activos.map(p=>[p.id,[]]))
    for(const t of visibles)for(const id of vvIdsTarea01100(t))grupos.get(id)?.push(t)
    const idsPropios=new Set(activos.filter(p=>vvTipoProyecto01100(p)==='propio').map(p=>p.id))
    const delColectivo=visibles.filter(t=>vvIdsTarea01100(t).some(id=>idsPropios.has(id)))
    if(metricas){
    metric(metricas,idsPropios.size,idsPropios.size===1?'proyecto activo':'proyectos activos')
    cifras(delColectivo).forEach((n,i)=>metric(metricas,n,labels(n)[i]))
    add(hero,'p','Este resumen solo cuenta proyectos propios activos. Cada tarea conjunta cuenta una vez.')
    }
    for(const p of activos){
     const tp=grupos.get(p.id),box=cards.get(p.id).data,pc=vvAvancePanel(tp)
     box.replaceChildren();add(box,'strong',pc+' completado').title=vvCalculoAvance
     const barra=add(box,'progress','','vv-resumen-avance');barra.max=100;barra.value=parseInt(pc,10);barra.setAttribute('aria-label','Avance de '+p.nombre)
     add(box,'p',cifras(tp).map((n,i)=>n+' '+labels(n)[i]).join(' · '))
     if(admin&&cuenta(tp,sinAsignar))boton(porAsignar,p.nombre+' · '+cuenta(tp,sinAsignar)+' '+labels(cuenta(tp,sinAsignar))[2],()=>abrir('porAsignar','porAsignar',{restaurar:{proyectoLibre:p.id}}),'vv-resumen-enlace')
    }
    if(admin){
     const n=cuenta(visibles,sinAsignar)
     describe(porAsignar,n+' '+labels(n)[2]+' en todos los proyectos activos, incluidos procesos externos y representaciones.')
     describe(porAsignar,'Una tarea conjunta cuenta una vez en este total, aunque figure en varios proyectos.')
    }
   }).catch(e=>{
    for(const card of cards.values())card.data.textContent='Avance no disponible'
    error(proyectos,'No se pudo calcular el avance.',e)
    if(admin)error(porAsignar,'No se pudo comprobar la asignación.',e)
   })
   return activos
  }catch(e){
   error(proyectos,'No se pudieron comprobar los proyectos activos.',e)
   if(admin){describe(sinEquipo,'No disponible.');describe(porAsignar,'No disponible.')}
  }finally{espera.remove()}
 }
}
function vvDocumentoPorRevisar(d,tope){
 return d.tipo!=='oficio'&&(d.estado==='revision'||d.estado!=='obsoleto'&&!!d.revisar_el&&d.revisar_el<=tope)
}
async function vvPrestamosVencidosResumen(cliente){
 // 01000 ofrece solo una cifra; si aún está pendiente, se usa la lectura 00800 solo para Administración.
 let r=await cliente.rpc('vv_inventario_vencidos_01000')
 if(!r.error&&Number.isInteger(r.data))return r.data
 if(!r.error&&r.data===null)throw Error('Falta habilitar el inventario 00800.')
 if(r.error&&!['PGRST202','42883'].includes(r.error.code))throw r.error
 r=await cliente.rpc('vv_recursos28',{op:'lista',d:{}})
 if(r.error)throw r.error
 if(r.data?.version!==8||!Array.isArray(r.data.bienes))throw Error('Falta habilitar el inventario 00800.')
 return r.data.bienes.filter(m=>m.reservas.some(x=>x.estado==='prestado'&&x.hasta&&x.hasta<(r.data.hoy||vvHoyPanel()))).length
}
// Preferencias visuales locales: nunca leer colores sin cuenta ni escribir metadatos de Supabase.
const vvAparienciaColores=Object.freeze({morado:'Morado original',verde:'Verde original',terracota:'Terracota suave',ambar:'Ámbar',rosa:'Rosa volcán',agua:'Azul agua'});
// Acento personal de la ficha Siguiente: solo colores de la paleta aprobada; cempasúchil es el predeterminado.
const vvAparienciaAcentos=Object.freeze({cempa:'Cempasúchil oscuro',rosa:'Rosa pico del logo',rosafuerte:'Rosa fuerte',morado:'Morado Volcán Vivo',musgo:'Verde musgo',jeans:'Azul morado jeans'});
const vvAparienciaCampos=[
 ['esquinas','Esquinas','redondas','Redondeadas','rectas','Rectas'],
 ['bordes','Bordes de tarjetas','si','Con borde','no','Sin borde'],
 ['letra','Tamaño de letra','normal','Normal','grande','Grande'],
 ['contraste','Contraste','normal','Normal','alto','Alto'],
 ['movimiento','Reducir movimiento','no','No','si','Sí'],
 ['etiquetas','Texto en menús y botones','no','Solo símbolos','si','Con texto'],
 ['fondo','Fondo','claro','Claro','oscuro','Oscuro']
];
const vvAparienciaOriginal={color:'morado',acento:'cempa',...Object.fromEntries(vvAparienciaCampos.map(([k,,v])=>[k,v]))};
let vvAparienciaSecuencia=0;
function vvAparienciaClave(){
 const cuenta=window.__vvAccesoReal;
 return cuenta?.permitido&&cuenta.user?.id&&vvAccesoPersona&&!vvEsCuentaAdministrativa()
  ?'vv-apariencia-v1:'+cuenta.user.id:null;
}
function vvAparienciaLeer(clave){
 const valores={...vvAparienciaOriginal};
 if(!clave)return valores;
 try{
  const dato=JSON.parse(localStorage.getItem(clave)||'null');
  if(dato&&Object.hasOwn(vvAparienciaColores,dato.color))valores.color=dato.color;
  if(dato&&Object.hasOwn(vvAparienciaAcentos,dato.acento))valores.acento=dato.acento;
  for(const [k,,a,,b] of vvAparienciaCampos){if(dato?.[k]===a||dato?.[k]===b)valores[k]=dato[k]}
 }catch{}
 return valores;
}
function vvAparienciaAplicar(valores=null){
 const cuerpo=document.body;
 for(const [k,v] of Object.entries(vvAparienciaOriginal)){
  const attr='data-vv-ap-'+k;
  if(valores&&valores[k]!==v)cuerpo.setAttribute(attr,valores[k]);
  else cuerpo.removeAttribute(attr);
 }
 // Los colores claros necesitan la variante oscura del logo; no tocar los logos de proyectos.
 const claro=['terracota','ambar','rosa','agua'].includes(valores?.color);
 const marca=document.querySelector('#vv-tablero .vv-tab-logo');
 const fuente=document.querySelector(claro?'.vv-logo-oscuro':'.vv-logo');
 if(marca&&fuente&&marca.src!==fuente.src)marca.src=fuente.src;
}
function vvAparienciaActivar(){const clave=vvAparienciaClave();vvAparienciaAplicar(clave?vvAparienciaLeer(clave):null)}
function vvAparienciaNodo(p,tag,texto,clase){
 const el=document.createElement(tag);if(clase)el.className=clase;if(texto)el.textContent=texto;p.append(el);return el;
}
function vvAparienciaControles(padre){
 const clave=vvAparienciaClave();
 if(!clave){vvAparienciaNodo(padre,'p','La apariencia personal requiere una cuenta personal del panel.');return}
 const cuenta=window.__vvAccesoReal;
 let valores=vvAparienciaLeer(clave), anterior=null;
 const forma=vvAparienciaNodo(padre,'div',null,'vv-ap-controles');
 vvAparienciaNodo(forma,'p','Cada cambio se aplica y se guarda al instante, solo en este navegador y para tu cuenta. Usa Deshacer último cambio si no te gusta. Los colores de los proyectos no cambian.');
 const campos=vvAparienciaNodo(forma,'div',null,'vv-ap-campos');
 const controles={};
 const selector=(k,titulo,opciones)=>{
  const grupo=vvAparienciaNodo(campos,"div",null,"vv-ap-campo");
  const l=vvAparienciaNodo(grupo,"label",titulo),s=vvAparienciaNodo(grupo,"select");
  s.id="vv-ap-"+k+"-"+(++vvAparienciaSecuencia);l.htmlFor=s.id;
  for(const [v,nombre] of opciones){const o=vvAparienciaNodo(s,'option',nombre);o.value=v}
  s.value=valores[k];controles[k]=s;
  s.addEventListener('change',()=>{
   if(cuenta!==window.__vvAccesoReal||clave!==vvAparienciaClave())return;
   anterior={...valores};valores={...valores,[k]:s.value};
   vvAparienciaAplicar(valores);persistir(false);
  });
 };
 selector('color','Color principal',Object.entries(vvAparienciaColores));
 selector('acento','Acento de Siguiente',Object.entries(vvAparienciaAcentos));
 for(const [k,n,a,na,b,nb] of vvAparienciaCampos)selector(k,n,[[a,na],[b,nb]]);
 const muestra=vvAparienciaNodo(forma,'div',null,'vv-ap-muestra');
 vvAparienciaNodo(muestra,'strong','Vista previa');
 vvAparienciaNodo(muestra,'p','Así se ven tus tarjetas y tus acciones.');
 vvAparienciaNodo(muestra,'span','Acción principal','vv-ap-ejemplo');
 vvAparienciaNodo(muestra,'span','Siguiente','vv-siguiente-etiqueta017 vv-ap-siguiente');
 const restaurar=vvAparienciaNodo(forma,'button','Volver a colores de Volcán Vivo','vv-ap-restaurar');restaurar.type='button';
 const deshacer=vvAparienciaNodo(forma,'button','Deshacer último cambio','vv-ap-restaurar');deshacer.type='button';deshacer.disabled=true;
 const aviso=vvAparienciaNodo(forma,'p',null,'vv-ap-estado');aviso.setAttribute('role','status');
 function persistir(reset){
  deshacer.disabled=!anterior;
  try{
   if(reset)localStorage.removeItem(clave);else localStorage.setItem(clave,JSON.stringify(valores));
   aviso.textContent=reset?'Volviste a la apariencia de Volcán Vivo.':'Guardado en este navegador.';
  }catch{aviso.textContent='El navegador no pudo guardar el cambio. Se aplicó solo temporalmente.'}
 }
 deshacer.onclick=()=>{
  if(!anterior||cuenta!==window.__vvAccesoReal||clave!==vvAparienciaClave())return;
  valores=anterior;anterior=null;
  for(const [k,s] of Object.entries(controles))s.value=valores[k];
  vvAparienciaAplicar(valores);persistir(false);
 };
 restaurar.onclick=()=>{
  if(cuenta!==window.__vvAccesoReal||clave!==vvAparienciaClave())return;
  anterior={...valores};valores={...vvAparienciaOriginal};for(const [k,s] of Object.entries(controles))s.value=valores[k];
  vvAparienciaAplicar(valores);persistir(true);
 };
}
function vvAparienciaAbrir(){
 if(!vvAparienciaClave()||document.querySelector('.vv-ap-dialogo[open]'))return;
 const d=vvAparienciaNodo(document.body,'dialog',null,'vv-ap-dialogo');
 d.setAttribute('aria-label','Apariencia');
 const cab=vvAparienciaNodo(d,'div',null,'vv-ap-cabecera');
 vvAparienciaNodo(cab,'h2','Apariencia');
 const cerrar=vvAparienciaNodo(cab,'button','Cerrar','vv-ap-cerrar');cerrar.type='button';cerrar.onclick=()=>d.close();
 vvAparienciaControles(d);d.addEventListener('close',()=>d.remove(),{once:true});d.showModal();
}
// Entrada al panel con cuenta real de Supabase.
// 1) Página general de inicio de sesión. 2) «Hola, nombre» con lo que cada persona puede hacer según sus accesos.
// Solo se entra con cuenta: ya no hay demostración con datos de ejemplo.
const vvAccesoRoles={admin:'Administración del sitio',general:'Co-coordinación',proyecto:'Coordinación de proyecto',edita:'Edición del sitio',revisa:'Revisión del sitio',sin_acceso:'Integrante del equipo'}
// Convertir solo los roles de pertenencia. Conservar los roles del sitio por separado.
function vvRolEquipo(rol){
 return rol==='coordina'?'coordinacion':rol==='colabora'?'colaboracion':rol
}
function vvAsignacionEquipo(a){return {...a,rolOriginal:a.rolOriginal||a.rol,rol:vvRolEquipo(a.rol)}}
function vvProyectosCoordinados(){
 return [...new Set(vvAccesoProyectos.filter(a=>vvRolEquipo(a.rol)==='coordinacion').map(a=>a.proyecto_id))]
}

function vvProyectosEditablesWeb(){
 if(vvAccesoEditablesWeb.length)return vvAccesoEditablesWeb
 const real=window.__vvAccesoReal||{},aut=window.__vvEditorAuthorized||{}
 if(real.rol==='admin')return (aut.proyectos||[]).filter(p=>p.activo!==false)
 const coord=new Set(vvProyectosCoordinados())
 const porId=new Map()
 for(const a of vvAccesoProyectos)if(coord.has(a.proyecto_id)&&a.proyecto)porId.set(a.proyecto_id,{id:a.proyecto_id,nombre:a.proyecto.nombre,slug:a.proyecto.slug})
 for(const p of aut.proyectos||[])if(coord.has(p.id))porId.set(p.id,p)
 return [...porId.values()].sort((a,b)=>a.nombre.localeCompare(b.nombre,'es'))
}
function vvAbrirEditarPaginaWeb(){
 const proyectos=vvProyectosEditablesWeb()
 if(!proyectos.length)return
 let guardada=null;try{guardada=JSON.parse(sessionStorage.getItem('vv-tablero-vista')||'null')}catch{}
 const actual=guardada?.vista==='misproyectos'?proyectos.find(p=>p.id===guardada.proyecto):null
 const destino=actual||(proyectos.length===1?proyectos[0]:null)
 if(destino)return editorVisual({proyecto:destino})
 const d=document.createElement('dialog');d.className='vv-confirmar-pagina';d.setAttribute('aria-label','Editar mi página web')
 const h=document.createElement('h2');h.textContent='Editar mi página web'
 const t=document.createElement('p');t.textContent='Elige el proyecto cuya página quieres editar.'
 const lista=document.createElement('div');lista.style.cssText='display:grid;gap:8px;margin:14px 0'
 for(const proyecto of proyectos){
  const b=document.createElement('button');b.type='button';b.textContent=proyecto.nombre
  b.style.cssText='text-align:left;border:1px solid #b7c8bd;border-radius:9px;padding:11px 14px;background:#fff;color:#214a3b;cursor:pointer;font:inherit'
  b.onclick=()=>{d.close();d.remove();editorVisual({proyecto})};lista.append(b)
 }
 const cancelar=document.createElement('button');cancelar.type='button';cancelar.textContent='Cancelar'
 cancelar.style.cssText='border:1px solid #b7c8bd;border-radius:9px;padding:10px 16px;background:#fff;color:#214a3b;cursor:pointer;font:inherit'
 cancelar.onclick=()=>{d.close();d.remove()}
 d.append(h,t,lista,cancelar);document.body.append(d);d.showModal();lista.querySelector('button')?.focus()
}
const vvAccesoRolProyecto={coordinacion:'Coordinación',edicion:'Colaboración con edición',colaboracion:'Colaboración',voluntariado:'Voluntariado'}
let vvAccesoPersona=null,vvAccesoProyectos=[],vvAccesoEquipos=[],vvAccesoEditablesWeb=[]
const vvEsCuentaAdministrativa=()=>window.__vvAccesoReal?.rol==='admin'&&(window.__vvAccesoReal.institucional??!vvAccesoPersona)
// Navegación interna. El historial solo contiene una posición y un identificador aleatorio.
const vvNav30=(()=>{
 let sesion='',pila=[],pos=0,cambiando=false,retorno=false
 const estado=i=>({vv:sesion,i})
 const ruta=x=>'#/'+x.ruta
 const guardar=(x,reemplazar=false)=>{
  if(!sesion)return
  if(reemplazar)pila[pos]=x
  else{pila.splice(pos+1);pila.push(x);pos++}
  history[reemplazar?'replaceState':'pushState'](estado(pos),'',ruta(x))
  vvInicioMenu017(x.ruta)
 }
 function inicio(){
  if(!window.__vvAccesoReal)return
  sesion=crypto.randomUUID();pos=0;pila=[];retorno=false;cambiando=false
  guardar({ruta:'inicio',abrir:vvAccesoInicio},true)
  marca(document.querySelector('body>header>b'))
  document.getElementById('vv-inicio-nav-global017')?.remove();document.body.classList.remove('vv-inicio-con-nav017')
  vvInicioNavegar017(document.body,true)
 }
 function salir(){
  sesion='';pos=0;pila=[];retorno=false;cambiando=false
  document.getElementById('vv-inicio-nav-global017')?.remove();document.body.classList.remove('vv-inicio-con-nav017')
  history.replaceState(null,'',location.pathname+location.search)
  const b=document.querySelector('body>header>b')
  if(b){for(const k of ['role','tabindex','aria-label','title'])b.removeAttribute(k);b.onclick=b.onkeydown=null}
 }
 function casa(){
  if(!sesion||!pos){if(window.__vvAccesoReal)vvAccesoInicio();return}
  if(!cambiando)history.go(-pos)
 }
 function marca(n){
  if(!n)return
  n.setAttribute('role','link');n.setAttribute('aria-label','Volcán Vivo · Ir a mi inicio');n.tabIndex=0;n.title='Ir a mi inicio'
  n.onclick=casa;n.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();casa()}}
 }
 function cerrarTablero(){document.getElementById('vv-tablero')?.cerrar30?.()}
 function abrir(ruta,fn){
  if(cambiando)return
  if(!sesion)inicio()
  const x={ruta,abrir:fn};guardar(x)
  return mostrar(x)
 }
 async function mostrar(x){
  const id=sesion
  cerrarTablero()
  vvInicioMenu017(x.ruta)
  for(const d of document.querySelectorAll('dialog[open]:not(.vv-clave)')){d.volviendo30=true;d.close()}
  if(x.ruta!=='inicio'&&document.body.classList.contains('vv-visual-shell'))vvAccesoInicio()
  window.scrollTo(0,0)
  const dialog=await x.abrir()
  if(dialog instanceof HTMLDialogElement){
   if(sesion!==id||pila[pos]!==x){dialog.volviendo30=true;dialog.close();return}
   dialog.addEventListener('close',()=>{if(!dialog.volviendo30&&pila[pos]===x&&sesion===id)history.back()},{once:true})
  }
 }
 function tablero(estado,app){
  if(!sesion||!app.isConnected)return
  const lateral=app.querySelector('.vv-tab-lateral');if(lateral)vvInicioNavegar017(lateral)
  const vista=estado.vista,proyecto=vista==='misproyectos'?estado.proyectoAbierto:null,pestana=proyecto?estado.pestanaProyecto||'avance':null
  const clave=[vista,proyecto,pestana].join('|')
  const soloMio=estado.soloMio
  const {soloSinEquipo,soloRevision,inventarioVencidos,proyectoLibre}=estado
  const restaurar={soloSinEquipo,soloRevision,inventarioVencidos,proyectoLibre}
  const x={clave,ruta:proyecto?'proyecto/'+pestana:({resumen:'tablero',mio:'mis-tareas',tablero:'tareas',misproyectos:'proyectos'}[vista]||vista),abrir:()=>vvTablero(vista,{proyecto,pestana,soloMio,restaurar})}
  if(app.clave30===clave&&pila[pos]?.clave===clave){pila[pos]=x;return}
  if(!app.clave30||app.clave30!==clave){
   guardar(x,!!pos&&!app.clave30);app.clave30=clave
  }
 }
 window.addEventListener('popstate',async e=>{
  if(!sesion||!window.__vvAccesoReal)return
  const destino=e.state?.vv===sesion?pila[e.state.i]:null
  if(retorno&&destino===pila[pos]){retorno=false;return}
  if(!destino){history.replaceState(estado(pos),'',ruta(pila[pos]));return}
  if(cambiando)return
  const id=sesion
  cambiando=true
  try{
   const abiertos=[...document.querySelectorAll('dialog[open]')]
   const bloqueado=abiertos.some(d=>d.matches('.vv-clave[data-obligatoria]'))||
    abiertos.some(d=>d.querySelector('input,textarea,select')&&d.modificado30)&&!await vvPreguntarEnPagina('Hay cambios en el formulario. ¿Salir sin guardarlos?','Sí, salir sin guardar','Cambios sin guardar')
   const ok=!bloqueado&&(!root.antesSalir30||await root.antesSalir30())
   if(id!==sesion)return
   const actual=history.state
   if(!actual||actual.vv!==sesion)return
   if(!ok){if(actual.i!==pos){retorno=true;history.go(pos-actual.i)}return}
   pos=actual.i;const x=pila[pos]
   cambiando=false
   await mostrar(x)
  }finally{cambiando=false}
 })
 document.addEventListener('input',e=>{const d=e.target.closest?.('dialog');if(d)d.modificado30=true},true)
 return {inicio,salir,casa,marca,abrir,tablero,cerrarTablero,anterior:()=>pos?history.back():casa()}
})()


 

function vvAccesoCliente(){
 return window.__vvEditorClient||(window.__vvEditorClient=window.supabase?.createClient('https://ivbaydrnnjqrsljzjhkd.supabase.co','sb_publishable_EKXVsBZuxJd3Y0pdiwnYbA_xjWe6DAb',{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}}))
}
function vvAccesoLimpiar(){
 destroyVisualEditor();document.body.classList.remove('geo','vv-acceso-pagina');document.body.classList.add('vv-acceso');
 root.replaceChildren();el('nav').replaceChildren();el('account').replaceChildren();msg('')
}
async function vvAcceso(){
 vvAccesoLimpiar();
 el('mode').textContent='VOLCÁN VIVO · EQUIPO';el('heading').textContent='Panel del equipo';
 const client=vvAccesoCliente();
 if(!client){vvAccesoPantallaLogin('No se pudo cargar el servicio de acceso. Revisa tu conexión a internet y vuelve a abrir el panel.');return}
 const retorno=new URLSearchParams(location.hash.slice(1))
 if(retorno.get('type')==='recovery'||retorno.has('error_code')||retorno.has('error')){
  try{
   if(retorno.get('type')!=='recovery'||!retorno.has('access_token'))throw Error()
   const {data,error}=await client.auth.getSession()
   if(error||!data?.session||data.session.access_token!==retorno.get('access_token'))throw Error()
   history.replaceState(null,'',location.pathname)
   vvSegGuardar(vvSegClaves.modo,'compartida')
   window.__vvAccesoReal={user:data.session.user,permitido:false}
   vvSegIniciar()
   vvSegVentanaClave({obligatoria:true,recuperando:true,alTerminar:()=>vvAccesoSalir('Contraseña actualizada. Entra con tu nueva contraseña.')})
  }catch{history.replaceState(null,'',location.pathname);vvAccesoPantallaLogin('El enlace no es válido o venció. Solicita otro con tu correo.')}
  return
 }

 const revisada=await vvSegRevisarSesionGuardada(client);
 if(revisada!==null){vvAccesoPantallaLogin(revisada);return}
 try{
  const {data:{session},error}=await client.auth.getSession();if(error)throw error;
  if(session)return await vvAccesoEntrar(session.user);
 }catch(error){vvAccesoPantallaLogin(vvNetworkHint(error)||'No se pudo comprobar tu sesión.');return}
 vvAccesoPantallaLogin('');
}
function vvAccesoPantallaLogin(aviso){
 vvAparienciaAplicar();
 vvAccesoLimpiar();
 el('mode').textContent='VOLCÁN VIVO · EQUIPO';el('heading').textContent='Panel del equipo';
 const card=add(root,'section','','vv-acceso-card');
 add(card,'h2','Inicia sesión');
 add(card,'p','Usa el correo y la contraseña de tu cuenta del equipo. Al entrar verás lo que puedes hacer según tu acceso.');
 const form=add(card,'form','','vv-acceso-form');form.noValidate=false;
 const emailLabel=add(form,'label','Correo electrónico'),email=add(emailLabel,'input');email.type='email';email.required=true;email.autocomplete='username';email.id='vv-acceso-correo';
 const passLabel=add(form,'label','Contraseña'),pass=add(passLabel,'input');pass.type='password';pass.required=true;pass.autocomplete='current-password';pass.id='vv-acceso-clave';
 const propiaL=add(form,'label','','vv-acceso-propia');const propia=add(propiaL,'input');propia.type='checkbox';propia.checked=vvSegModo()==='propia';
 add(propiaL,'span','Solo yo uso este dispositivo')
 const duracion=add(form,'p','','vv-acceso-propia-ayuda');duracion.setAttribute('role','status')
 propia.onchange=()=>duracion.textContent=propia.checked?'Dispositivo personal. La sesión se cierra después de 8 horas sin actividad.':'Dispositivo compartido. La sesión se cierra al cerrar la pestaña o después de 15 minutos sin actividad.'
 propia.onchange()
 const status=add(form,'p',aviso,'vv-acceso-status');status.setAttribute('role','alert');
 const submit=add(form,'button','Entrar','vv-acceso-entrar');submit.type='submit';
 const ayuda=add(card,'div','','ayuda30')
 const recuperar=add(ayuda,'button','¿Olvidaste tu contraseña?','soft');recuperar.type='button'
 const contacto=add(ayuda,'a','Pedir acceso o contactar a administración')
 contacto.href='mailto:volcanvivocolima@gmail.com?subject='+encodeURIComponent('Acceso al panel de Volcán Vivo')
 add(ayuda,'small','volcanvivocolima@gmail.com')
 recuperar.onclick=async()=>{
  if(!email.reportValidity())return
  const client=vvAccesoCliente()
  if(!client){status.textContent='No hay conexión con el panel.';return}
  recuperar.disabled=true;status.textContent='Solicitando un enlace de recuperación…'
  try{
   const {error}=await client.auth.resetPasswordForEmail(email.value.trim(),{redirectTo:'https://volcanvivo.codeberg.page/equipo/'})
   if(error)throw error
   status.textContent='Si el correo está registrado, recibirás un enlace para elegir otra contraseña. Revisa también el correo no deseado.'
  }catch{status.textContent='No se pudo solicitar el enlace. Espera un momento o contacta a administración.'}
  finally{recuperar.disabled=false}
 }

 form.onsubmit=async event=>{
  event.preventDefault();const client=vvAccesoCliente();
  if(!client){status.textContent='No se pudo cargar el servicio de acceso. Revisa tu conexión a internet.';return}
  submit.disabled=true;status.textContent='Verificando tu cuenta…';
  try{
   vvSegGuardar(vvSegClaves.modo,propia.checked?'propia':'compartida');
   const {data,error}=await client.auth.signInWithPassword({email:email.value.trim(),password:pass.value});
   if(error)throw error;await vvAccesoEntrar(data.user);
  }catch(error){
   const m=String(error?.message||'');
   if(/permission denied|42501/i.test(m)){status.textContent='No pudimos comprobar tus permisos. Inicia sesión de nuevo o contacta a administración.';return}
   status.textContent=/invalid login credentials/i.test(m)?'El correo o la contraseña no coinciden. Revisa e intenta de nuevo.':/email not confirmed/i.test(m)?'Tu cuenta existe, pero su correo aún no está confirmado. Pide a coordinación general que lo confirme en Supabase.':/too many|rate limit/i.test(m)?'Hubo demasiados intentos. Espera unos minutos y vuelve a intentar.':(vvNetworkHint(error)||'No se pudo iniciar sesión.');
  }finally{submit.disabled=false}
 };
 setTimeout(()=>email.focus(),0);
}
async function vvAccesoEntrar(user){
 const client=vvAccesoCliente();
 el('heading').textContent='Entrando…';
 const [acceso,persona]=await Promise.all([
  client.rpc('vv_editor_acceso_actual'),
  client.from('vv_equipo').select('id,nombre,nombre_completo,area,es_coordinacion_general,es_cofundador').eq('auth_user_id',user.id).eq('estado','activo').maybeSingle()
 ]);
 if(acceso.error)throw acceso.error;if(persona.error)throw persona.error;
 const data=acceso.data||{};let institucional=false,errorInstitucional=null
 if(data.rol==='admin'){
  try{
   const r=await client.rpc('vv_sesion_administrativa_01000')
   if(r.error&&!['PGRST202','42883'].includes(r.error.code))errorInstitucional=r.error
   institucional=r.data===true||!persona.data
  }catch(e){errorInstitucional=e;institucional=!persona.data}
 }
 vvAccesoPersona=institucional?null:persona.data||null;
 let asignaciones=[];
 if(vvAccesoPersona){
  let r=await client.from('vv_asignaciones_proyecto').select('id,persona_id,rol,proyecto_id,vence,permisos_aliada,organizacion_id,proyecto:vv_proyectos_equipo(id,nombre,slug,activo)').eq('persona_id',vvAccesoPersona.id);

  if(r.data)r.data=r.data.filter(a=>a.proyecto&&(!a.vence||a.vence>=vvHoyPanel()));
  if(r.error)throw r.error;asignaciones=(r.data||[]).map(vvAsignacionEquipo);
 }
 // Proyectos que el editor y Actividades y tareas necesitan, con la misma forma que usa el editor visual.
 let proyectos=[];const ids=(data.proyectos||[]).filter(id=>data.rol==='admin'||asignaciones.some(a=>a.proyecto_id===id)),equiposVigentes=[...new Set(asignaciones.map(a=>a.proyecto_id))];
 // Solo la cuenta de administración ve todos los proyectos; la coordinación general, los suyos.
 if(data.rol==='admin'){const r=await client.from('vv_proyectos_equipo').select('id,nombre,slug,activo').order('nombre');if(r.error)throw r.error;proyectos=r.data||[]}
 else if(ids.length){const r=await client.from('vv_proyectos_equipo').select('id,nombre,slug,activo').in('id',ids).order('nombre');if(r.error)throw r.error;proyectos=r.data||[]}
 // Acceso global a páginas de proyecto autorizado por Treisy para Erik, Ale y Angelina (02700).
 // Si la migración aún no está aplicada, la RPC no existe y quedan solo coordinación y Administración.
 vvAccesoEditablesWeb=[]
 try{
  const editables=await client.rpc('vv_mis_paginas_editables_02700')
  if(!editables.error&&Array.isArray(editables.data))vvAccesoEditablesWeb=editables.data
 }catch{}
 if(vvAccesoEditablesWeb.length){
  const porId=new Map(proyectos.map(p=>[p.id,p]))
  for(const p of vvAccesoEditablesWeb)porId.set(p.id,p)
  proyectos=[...porId.values()].sort((a,b)=>a.nombre.localeCompare(b.nombre,'es'))
 }
 window.__vvEditorAuthorized=(data.permitido||vvAccesoEditablesWeb.length)?{user,rol:data.rol||'proyecto',proyectos,proyectoIds:[...new Set([...ids,...vvAccesoEditablesWeb.map(p=>p.id)])],coordina:data.coordina||[]}:null;
 window.__vvAccesoReal={user,rol:data.rol||'sin_acceso',permitido:!!data.permitido,institucional,errorInstitucional};
 vvAccesoProyectos=asignaciones;
 // Equipos de los proyectos que esta cuenta puede ver: todos para administración, los propios para las demás.
 const consulta=client.from('vv_asignaciones_proyecto').select('id,persona_id,rol,detalle,vence,proyecto_id,persona:vv_equipo(nombre),proyecto:vv_proyectos_equipo(nombre,slug)')
 const equipo=data.rol==='admin'?await consulta:equiposVigentes.length?await consulta.in('proyecto_id',equiposVigentes):{data:[]}
 vvAccesoEquipos=(equipo.data||[]).map(vvAsignacionEquipo).filter(a=>!a.vence||a.vence>=vvHoyPanel());
 vvSegIniciar();
 if(vvAccesoPersona){
  const actual=window.__vvAccesoReal
  actual.registro=client.rpc('vv_marcar_acceso').then(r=>r.error||null,e=>e)
  actual.registro.then(error=>{
   if(error&&actual===window.__vvAccesoReal)vvAvisarEnPagina('Entraste al panel, pero no se registró el acceso. '+error.message)
  })
 }
 await vvAccesoAbrirPanelInicial(user)
 // Contraseña temporal puesta por coordinación: se cambia antes de seguir.
 if(!user.user_metadata?.clave_propia)vvSegVentanaClave({obligatoria:true});
}
async function vvAccesoAbrirPanelInicial(user){
 vvAparienciaActivar();
 const rutaRecarga=location.hash.replace(/^#\//,'')
 vvNav30.inicio();
 if(user.user_metadata?.clave_propia&&await vvAyudaReanudarRecarga())return
 let guardada=null;try{guardada=JSON.parse(sessionStorage.getItem('vv-tablero-vista')||'null')}catch{}
 if(rutaRecarga&&rutaRecarga!=='inicio'&&guardada?.vista&&guardada.usuario===user.id){
  vvNav30.abrir(guardada.ruta||rutaRecarga,()=>vvTablero(guardada.vista,{proyecto:guardada.proyecto||null,pestana:guardada.pestana||'avance',soloMio:guardada.soloMio===true,restaurar:guardada}))
 }else vvAccesoInicio();
}
async function vvAccesoSalir(mensaje){
 vvAparienciaAplicar();
 vvAyudaCerrar(false);vvAyudaAbrirError='';vvNav30.salir();vvNav30.cerrarTablero()
 vvSegDetener();
 document.querySelectorAll('dialog[open]').forEach(d=>{try{d.close()}catch{}});
 document.getElementById('vv-tablero')?.remove();document.body.classList.remove('vv-tab-abierto');
 try{await vvAccesoCliente()?.auth.signOut()}catch{}
 window.__vvEditorAuthorized=null;window.__vvAccesoReal=null;vvAccesoPersona=null;vvAccesoProyectos=[];vvAccesoEquipos=[];vvAccesoEditablesWeb=[];
 vvAccesoPantallaLogin(typeof mensaje==='string'&&mensaje?mensaje:'Cerraste tu sesión.');
}
function vvAccesoCabecera(){
 el('account').replaceChildren();
 const who=add(el('account'),'span',vvEsCuentaAdministrativa()?'Administración · Volcán Vivo':vvAccesoPersona?.nombre_completo||vvAccesoPersona?.nombre||window.__vvAccesoReal?.user?.email||'','vv-acceso-quien');
 who.title='Cuenta con la que entraste';
 if(vvAparienciaClave())vvSoloIcono017(button(el('account'),'Apariencia',vvAparienciaAbrir,'soft vv-ap-abrir'),'Apariencia','palette');
 const clave=button(el('account'),'🔑 Contraseña',vvCambiarContrasena,'soft');vvSoloIcono017(clave,'Cambiar mi contraseña','key-round');
 const salir=button(el('account'),'⏻ Salir',vvAccesoSalir,'soft');vvSoloIcono017(salir,'Cerrar sesión','log-out');
}
function vvAccesoInicio(){
 // La barra de Inicio no conserva la selección de una vista que ya se cerró.
 const menu=document.getElementById('vv-inicio-nav-global017')
 if(menu)for(const n of menu.querySelectorAll('[data-vista]')){
  if(n.dataset.vista==='inicio')n.setAttribute('aria-current','page')
  else n.removeAttribute('aria-current')
 }
 window.scrollTo(0,0)
 vvAccesoLimpiar();vvAccesoCabecera();
 const real=window.__vvAccesoReal||{},rol=real.rol||'sin_acceso';
 const nombre=vvAccesoPersona?.nombre_completo?.trim()||vvAccesoPersona?.nombre||(rol==='admin'?'Volcán Vivo':String(real.user?.email||'').split('@')[0]||'equipo');
 const institucional=vvEsCuentaAdministrativa();
 // Saludo corto en una línea; la etiqueta de rol solo queda para la cuenta institucional.
 el('mode').textContent=institucional?(vvAccesoRoles[rol]||'Integrante del equipo').toUpperCase():'';el('mode').hidden=!institucional
 el('heading').textContent=institucional?'Inicio · Administración':'Hola, '+(vvAccesoPersona?.nombre?.trim()||nombre);
 if(real.errorInstitucional){const p=add(root,'p','No se pudo verificar el tipo de cuenta. '+real.errorInstitucional.message,'err28');p.role='alert'}
 if(!vvAccesoPersona&&!real.permitido){
  const s=add(root,'section','','vv-acceso-card');
  add(s,'h2','Tu cuenta todavía no está vinculada');
  add(s,'p','Entraste correctamente, pero tu cuenta aún no tiene un perfil activo en el equipo. Pide a coordinación general que vincule tu correo. No crees otra cuenta.');
  return;
 }

 if(vvBorrador28?.usuario&&vvBorrador28.usuario===real.user?.id&&vvBorrador28.hasta>Date.now())add(root,'p','Hay un borrador de '+vvBorrador28.tipo.split('|')[0]+'. Abre el mismo formulario en esta pestaña antes de 30 minutos para recuperarlo.')
 const soloAliada=vvAccesoProyectos.length>0&&vvAccesoProyectos.every(a=>a.rol==='aliada')
 vvAyudaMarca(el('heading'),'inicio')
 vvAyudaOfrecer(root)
 const accesosDiarios=add(root,'nav','','vv-acceso-diarios');accesosDiarios.setAttribute('aria-label','Accesos rápidos de Inicio')
 if(vvAccesoPersona&&!institucional&&!soloAliada){
  const enf=add(accesosDiarios,'button','Modo Enfoque','vv-enfoque-entrada');enf.type='button';vvRotularIcono(enf,'Modo Enfoque','focus')
  enf.onclick=()=>vvNav30.abrir('mis-tareas',()=>vvTablero('mio',{enfoque:true}))
  // Sin texto fijo: el globito lo explica al pasar el cursor o enfocar, y el lector de pantalla lo anuncia.
  vvGloboSiempre017(enf,'Elige una tarea y un tiempo para concentrarte.')
 }
 if(institucional){const resumen=add(root,'div','','vv-resumen');vvResumenInicio(resumen,{admin:true,cliente:vvAccesoCliente(),real})}
 const accesos=institucional?add(root,'details','','vv-resumen-herramientas'):root
 if(institucional)add(accesos,'summary','Herramientas de Administración')
 const seccion=(id,titulo)=>{
  const box=add(accesos,'div','','inicio30 '+id);box.hidden=true
  add(box,'h2',titulo,'vv-acceso-titulo')
  return add(box,'div','','vv-acceso-opciones')
 }
 const grid=seccion('trabajo30',institucional?'Trabajo del colectivo':'Mi trabajo'),recursos=seccion('recursos30','Equipo y recursos'),cuenta=seccion('cuenta30','Sitio y cuenta')
 if(!institucional&&!soloAliada){
  const resumen=add(root,'div','','vv-resumen');grid.parentNode.after(resumen);
  vvResumenInicio(resumen,{admin:false,general:rol==='general'||!!vvAccesoPersona?.es_coordinacion_general,cliente:vvAccesoCliente(),real});
 }
 const opcion=(padre,ruta,titulo,texto,fn,etiqueta='')=>{
  padre.parentNode.hidden=false
  const b=add(padre,'button','','vv-acceso-opcion');b.type='button'
  const head=add(b,'div','','titulo30');const nombre=add(head,'strong',titulo);vvRotularIcono(nombre,titulo,vvIconosRuta[ruta])
  if(etiqueta)add(head,'small',etiqueta,'rol30')
  add(b,'span',texto)
  b.dataset.seccion017=ruta;b.onclick=()=>vvNav30.abrir(ruta,fn);return b
 }
 if(soloAliada){
  opcion(grid,'tablero','Proyecto en colaboración','Actividades, calendario, documentos compartidos y tus tareas del proyecto con el que colaboras.',()=>vvTablero('resumen'))
  return
 }
 // Acción principal: la siguiente tarea real con nombre, proyecto y fecha; Modo Enfoque va al lado, secundario.
 if(vvAccesoPersona){
  const sig=add(grid.parentNode,'section','','vv-inicio-siguiente017');grid.parentNode.before(sig);sig.setAttribute('aria-label','Tu siguiente tarea')
  add(sig,'span','Siguiente','vv-siguiente-etiqueta017')
  const cuerpo=add(sig,'div','','vv-inicio-sig-cuerpo017');const t1=add(cuerpo,'strong','Buscando tu siguiente tarea…');const t2=add(cuerpo,'small','','vv-inicio-sig-dato017')
  const acciones=add(sig,'div','','vv-inicio-sig-acciones017')
  const ab=add(acciones,'button','Abrir tarea','vv-inicio-siguiente-btn017');ab.type='button';vvRotularIcono(ab,'Abrir tarea','arrow-right');ab.hidden=true
  if(accesosDiarios.querySelector('.vv-enfoque-entrada'))acciones.append(accesosDiarios.querySelector('.vv-enfoque-entrada'))
  vvInicioSiguienteTarea017(t1,t2,ab).catch(()=>{t1.textContent='No se pudo cargar tu siguiente tarea.';t2.textContent='Ábrela desde Mis tareas.'})
 }
 if(vvAccesoPersona)vvInicioConteo017(opcion(grid,'mis-tareas','Mis tareas','Tus pendientes y avances.',()=>vvTablero('mio')),'mis')
 if(vvAccesoPersona||['admin','general','proyecto'].includes(rol))opcion(grid,'tablero','Tablero del equipo','Calendario y reparto por proyecto.',()=>vvTablero('resumen'))
 if(rol==='admin'||vvAccesoProyectos.some(a=>a.rol!=='aliada'))vvInicioConteo017(opcion(grid,'porAsignar','Tareas por asignar','Tareas libres para tomar.',()=>vvTablero('porAsignar')),'libres')
 if(vvAccesoPersona?.es_coordinacion_general||rol==='general')opcion(grid,'colectivo','Co-coordinación','Convocatorias y tareas del colectivo.',()=>vvTablero('colectivo')).classList.add('cgInicio31')
 if(vvAccesoPersona||rol==='admin')opcion(recursos,'documentacion','Documentación','Plantillas de proyectos y documentos según tus permisos.',()=>vvTablero('documentacion'))
 if(vvAccesoPersona||rol==='admin')opcion(recursos,'inventario','Inventario','Busca materiales, consulta su disponibilidad y revisa préstamos.',()=>vvTablero('inventario'))
 if(['admin','general'].includes(rol))opcion(recursos,'perfiles','Perfiles del equipo','Revisa las semblanzas y su visibilidad en el sitio.',vvPerfilesEquipo,'Coordinación')
 if(rol==='admin'||vvAccesoPersona?.es_coordinacion_general||vvProyectosCoordinados().length){
  opcion(recursos,'ultimos-accesos','Últimos accesos','Consulta la última entrada al panel sin mostrar correos.',vvUltimosAccesos,'Coordinación')
 }
 if(rol==='admin')vvAyudaMarca(opcion(recursos,'permisos','Equipo y permisos','Registra integrantes, asigna roles y administra accesos.',()=>vvAccesoAbrir('Equipo y permisos',vvEquipoAdmin),'Administración'),'permisos')
 if(rol==='general'){
  opcion(recursos,'coordinacion','Coordinación de proyectos','Gestiona tus equipos y revisa las coordinaciones de otros proyectos.',()=>vvAccesoAbrir('Coordinación de proyectos',vvEquipoAmbito),'Coordinación')
  opcion(recursos,'responsabilidades','Responsabilidades especiales','Define y asigna funciones del colectivo.',()=>vvAccesoAbrir('Responsabilidades especiales',vvEquipoEspeciales),'Coordinación')
 }
 if(rol==='proyecto'&&vvProyectosCoordinados().length)opcion(recursos,'coordinacion','Mi equipo de proyecto','Organiza a quienes participan en los proyectos que coordinas.',()=>vvAccesoAbrir('Mi equipo de proyecto',vvEquipoAmbito),'Coordinación')
 if(real.permitido&&rol!=='proyecto'){
  const titulo=rol==='revisa'?'Revisar páginas del sitio':'Editar páginas del sitio'
  opcion(cuenta,'editor',titulo,rol==='revisa'?'Consulta los borradores del sitio.':'Abre el editor visual para trabajar en los borradores.',()=>vvAccesoAbrir(titulo,()=>editorVisual()),rol==='revisa'?'Revisión':'Edición web')
 }
 if(vvAccesoPersona)opcion(cuenta,'perfil','Mi perfil','Actualiza tu semblanza, foto y visibilidad.',()=>vvMiPerfil())
}
const vvAccesoFecha=d=>d?new Date(d+'T12:00:00').toLocaleDateString('es-MX',{day:'2-digit',month:'2-digit',year:'numeric'}):''
async function vvAccesoProyecto(id,nombre,slug){
 if(window.__vvAccesoReal?.rol!=='admin'&&!vvAccesoProyectos.some(a=>a.proyecto_id===id))return vvAccesoInicio()
 vvAccesoLimpiar();vvAccesoCabecera();document.body.classList.add('vv-acceso-pagina');
 el('mode').textContent='TU PROYECTO';el('heading').textContent=nombre;
 button(el('nav'),'⌂ Mi inicio',vvNav30.casa,'soft');
 const client=vvAccesoCliente(),real=window.__vvAccesoReal||{};
 const mios=vvAccesoProyectos.filter(a=>a.proyecto_id===id).map(a=>vvAccesoRolProyecto[a.rol]||a.rol);
 // Portada del proyecto: franja de color con el nombre, sin ilustraciones.
 const hero=add(root,'section','','vv-pro-hero');hero.dataset.proyecto=slug||'';
 const texto=add(hero,'div','','vv-pro-texto');
 add(texto,'p','TU PROYECTO ✳ VOLCÁN VIVO','vv-pro-ceja');
 add(texto,'h2',nombre);
 add(texto,'p',mios.length?'Aquí participas en '+mios.join(' y ').toLowerCase()+'.':(real.rol==='admin'?'Lo ves con la cuenta general de Volcán Vivo, solo para administración. Cada coordinación entra con su cuenta personal.':'Puedes consultar este proyecto.'),'vv-pro-rol');
 // ¿Qué sigue?: próxima actividad y cómo van las tareas, con datos reales.
 const sigue=add(root,'section','','vv-pro-sigue');add(sigue,'h2','¿Qué sigue?');
 const tarjetas=add(sigue,'div','','vv-pro-tarjetas');
 const act=add(tarjetas,'article','','vv-pro-tarjeta vv-pro-amarilla');add(act,'p','Próxima actividad','vv-pro-etiqueta');const actTxt=add(act,'p','Cargando…','vv-pro-dato');const actSub=add(act,'p','','vv-pro-sub');
 const tar=add(tarjetas,'article','','vv-pro-tarjeta vv-pro-lima');add(tar,'p','Tareas','vv-pro-etiqueta');const tarTxt=add(tar,'p','Cargando…','vv-pro-dato');const tarSub=add(tar,'p','','vv-pro-sub');
 // Atajos: solo lo que esta cuenta puede usar.
 const hacer=add(root,'section','','vv-pro-hacer');add(hacer,'h2','¿Qué quieres hacer?');
 const atajos=add(hacer,'div','','vv-pro-atajos');
 const atajo=(t,d,fn)=>{const b=add(atajos,'button','','vv-pro-atajo');b.type='button';vvRotularIcono(add(b,'strong',t),t);add(b,'span',d);b.onclick=()=>vvAccesoAbrir(t,fn)};
 const rol=real.rol||'sin_acceso',coordina=(window.__vvEditorAuthorized?.coordina||[]).includes(id)||vvAccesoProyectos.some(a=>a.proyecto_id===id&&vvRolEquipo(a.rol)==='coordinacion');
 if(['admin','general','proyecto'].includes(rol)&&(coordina||rol==='admin'))atajo('Tablero de actividades y tareas del equipo','Planea actividades y reparte tareas.',()=>vvTablero('resumen'));
 if(vvAccesoPersona)atajo('Tareas asignadas a mí','Lo que tienes asignado y tus avances.',()=>vvTablero('mio'));
 const fichaWeb={id,nombre,slug};
 if(rol==='admin'||coordina||vvAccesoEditablesWeb.some(p=>p.id===id))atajo('Editar mi página','Borrador, vista previa e historial de este proyecto.',()=>editorVisual({proyecto:fichaWeb}));
 else {
  const teaser=()=>vvTablero('misproyectos',{proyecto:id,pestana:'avance'});
  client.rpc('vv_web_proyecto',{p_proyecto:id,p_accion:'listar'}).then(({data,error})=>{if(!error&&atajos.isConnected&&Array.isArray(data)&&data.length)atajo('Editar mi página','Cambios de texto que te autorizó coordinación.',teaser)}).catch(()=>{});
 }
 add(hacer,'p','Próximamente aquí: logos de organizaciones aliadas, materiales y voluntariado del proyecto.','vv-pro-pronto');
 // Equipo del proyecto.
 const eq=add(root,'section','','vv-pro-equipo');add(eq,'h2','Quiénes hacen '+nombre);
 const lista=add(eq,'div','','vv-pro-personas');
 const delProyecto=vvAccesoEquipos.filter(a=>a.proyecto_id===id);
 if(!delProyecto.length)add(lista,'p','Todavía no hay personas asignadas.');
 for(const r of ['coordinacion','edicion','colaboracion','voluntariado']){
  const gente=delProyecto.filter(a=>a.rol===r);if(!gente.length)continue;
  const g=add(lista,'div','','vv-pro-grupo');add(g,'h3',vvAccesoRolProyecto[r]);
  const ul=add(g,'ul');for(const a of gente.sort((x,y)=>(x.persona?.nombre||'').localeCompare(y.persona?.nombre||'','es'))){const li=add(ul,'li',a.persona?.nombre||'Integrante');if(vvDetalleRol(a.detalle))add(li,'span',' · '+vvDetalleRol(a.detalle),'vv-pro-detalle')}
 }
 // Datos de actividades y tareas (los permisos de Supabase deciden qué se ve).
 try{
  const iso=vvHoyPanel()
  const [a,t]=await Promise.all([
   client.from('vv_actividades_proyecto').select('titulo,fecha_inicio,ubicacion,estado').eq('proyecto_id',id).gte('fecha_inicio',iso).order('fecha_inicio').not('estado','in','(cancelada,completada)').limit(1),
   client.from('vv_tareas_proyecto').select('estado,asignado_a,fecha_limite').eq('proyecto_id',id)]);
  if(a.error)throw a.error;if(t.error)throw t.error;
  const prox=vvProximas(a.data||[],iso)[0];
  if(prox){actTxt.textContent=prox.titulo;actSub.textContent=[vvAccesoFecha(prox.fecha_inicio),prox.ubicacion].filter(Boolean).join(' · ')}
  else{actTxt.textContent='Sin actividades próximas';actSub.textContent='Cuando coordinación agende una, aparecerá aquí.'}
  const abiertas=(t.data||[]).filter(x=>!['completada','cancelada'].includes(x.estado));
  const sin=abiertas.filter(x=>!x.asignado_a).length,venc=abiertas.filter(x=>x.fecha_limite&&x.fecha_limite<iso).length;
  tarTxt.textContent='Avance · '+vvAvancePanel(t.data||[]);
  tarSub.textContent=abiertas.length?[sin?sin+' sin asignar':'todas asignadas',venc?venc+' vencidas':'ninguna vencida'].join(' · '):'Todo al día.';
 }catch(error){actTxt.textContent='No se pudo cargar';actSub.textContent=vvNetworkHint(error)||'Intenta de nuevo más tarde.';tarTxt.textContent='No se pudo cargar';tarSub.textContent=''}
}
function vvAccesoAbrir(titulo,fn){
 vvAccesoLimpiar();vvAccesoCabecera();
 el('heading').textContent=titulo;
 button(el('nav'),'← Volver a mi inicio',vvNav30.casa,'soft');
 perform(fn);
}

// Arranque: acceso.js va al final de orden.json para que todo el código del panel ya esté definido.
const vvDM28=s=>s?s.slice(0,10).split('-').reverse().join('/'):''
const vvLarga28=s=>s?new Date(s+'T12:00:00').toLocaleDateString('es-MX',{dateStyle:'full'}):''
const vvSel28=s=>s.selectedOptions[0]?.text||''
// Confirmación dentro de la página. La ventanita del navegador a veces no aparece
// y el guardado se detenía sin avisar. Esta sí se ve siempre y espera tu respuesta.
function vvPreguntarEnPagina(mensaje,confirmarTexto='Sí, guardar',titulo='Confirma antes de guardar'){
 return new Promise(resolver=>{
  const d=document.createElement('dialog');d.className='vv-confirmar-pagina'
  d.setAttribute('aria-label',titulo)
  const h=document.createElement('h2');h.textContent=titulo
  const p=document.createElement('p');p.textContent=mensaje
  const acc=document.createElement('div');acc.className='vv-confirmar-acciones'
  const cancelar=document.createElement('button');cancelar.type='button';cancelar.textContent='Cancelar'
  const confirmar=document.createElement('button');confirmar.type='button';confirmar.textContent=confirmarTexto;confirmar.className='vv-confirmar-si'
  acc.append(cancelar,confirmar);d.append(h,p,acc)
  const estilo=document.createElement('style')
  estilo.textContent='.vv-confirmar-pagina{width:min(520px,calc(100vw - 32px));border:1px solid #b7c8bd;border-radius:16px;padding:22px;color:#20352d}.vv-confirmar-pagina::backdrop{background:rgba(20,45,35,.55)}.vv-confirmar-pagina h2{margin:0 0 10px}.vv-confirmar-pagina p{white-space:pre-line;line-height:1.5}.vv-confirmar-acciones{display:flex;gap:12px;justify-content:flex-end;flex-wrap:wrap;margin-top:18px}.vv-confirmar-acciones button{border:1px solid #b7c8bd;border-radius:9px;padding:10px 16px;background:#fff;color:#214a3b;cursor:pointer;font:inherit}.vv-confirmar-acciones .vv-confirmar-si{background:#1d6048;color:#fff;border-color:#1d6048}'
  d.append(estilo)
  let hecho=false
  const cerrar=valor=>{if(hecho)return;hecho=true;d.close();d.remove();resolver(valor)}
  cancelar.onclick=()=>cerrar(false)
  confirmar.onclick=()=>cerrar(true)
  d.addEventListener('cancel',e=>{e.preventDefault();cerrar(false)})
  document.body.append(d);d.showModal();cancelar.focus()
 })
}
function vvAvisarEnPagina(mensaje,titulo='Aviso del panel'){
 return vvPreguntarEnPagina(mensaje,'Entendido',titulo).then(()=>{})
}
async function vvConfirmar28(q,r,t,p){
 if(!q.value||!r.value)return false
 return vvPreguntarEnPagina('¿Guardar la asignación de '+vvSel28(q)+' en '+p+'?\n'+vvSel28(r)+(vvDetalleRol(t.value)?' · '+vvDetalleRol(t.value):''),'Sí, guardar asignación')
}
function vvErrorReal(e){return [e?.message,e?.code].filter(Boolean).map(v=>' · '+v).join('')}
function vvAsignar28(q,r,t,b){
 for(const [s,label] of [[q,'Elige a la persona integrante'],[r,'Elige la responsabilidad']]){
 if(s.options[0]?.value!=='')s.prepend(new Option(label,''));s.value='';s.required=true}
 t.required=false
 const validar=()=>b.disabled=!(q.value&&r.value)
 for(const x of [q,r,t])x.addEventListener('input',validar)
 validar()
}
let vvBorrador28=null
function vvCopia28(){
 const f=document.querySelector('dialog[open] form[data-copia]')
 if(!f||!window.__vvAccesoReal?.user?.id)return
 vvBorrador28={usuario:window.__vvAccesoReal.user.id,tipo:f.dataset.copia,ids:[...f.querySelectorAll('.personas33 input:checked')].map(c=>c.value),valores:[...f.elements].filter(x=>x.matches('select,textarea,input:not(.fecha28):not(.personas33 input)')).map(x=>x.value),hasta:Date.now()+1800000}
 setTimeout(()=>{if(vvBorrador28?.hasta<=Date.now())vvBorrador28=null},1800100)
}
async function vvRecuperar28(f,tipo){
 f.dataset.copia=tipo
 const b=vvBorrador28
 if(!b||b.usuario!==window.__vvAccesoReal?.user?.id||b.tipo!==tipo||b.hasta<Date.now())return
 const xs=[...f.elements].filter(x=>x.matches('select,textarea,input:not(.fecha28):not(.personas33 input)'))
 if(![...xs[0].options].some(o=>o.value===b.valores[0])||xs[0].disabled&&xs[0].value!==b.valores[0])return
 if(await vvPreguntarEnPagina('¿Recuperar el borrador que quedó al cerrarse tu sesión?','Sí, recuperar borrador','Borrador guardado')){
 xs.forEach((x,i)=>{x.value=b.valores[i]||'';x.dispatchEvent(new Event('change'))})
 for(const c of f.querySelectorAll('.personas33 input'))c.checked=b.ids?.includes(c.value);f.dispatchEvent(new Event('change'))
 f.querySelector('details')?.setAttribute('open','')
 vvBorrador28=null
 }
}
document.documentElement.lang='es-MX'
let vvCont28=0
function vvFecha28(x){
 if(x.dataset.lista28)return
 x.dataset.lista28='1'
 const l=x.closest('label'),name=x.getAttribute('aria-label')||l?.firstChild?.textContent?.trim()||'Fecha'
 const y=document.createElement('input'),nota=document.createElement('small'),b=document.createElement('button'),wrap=document.createElement('span')
 y.type='text';y.className='fecha28';y.placeholder='dd/mm/aaaa';y.maxLength=10;y.inputMode='numeric';y.required=x.required;y.disabled=x.disabled;y.autocomplete='off'
 y.setAttribute('aria-label',name+' (día, mes, año)');nota.id='fecha28-'+(++vvCont28);nota.setAttribute('aria-live','polite');y.setAttribute('aria-describedby',nota.id)
 b.type='button';b.textContent='Calendario';b.className='cal28';b.disabled=x.disabled;b.setAttribute('aria-label','Abrir calendario · '+name)
 wrap.className='fechas28';x.before(wrap);wrap.append(y,b,x);wrap.after(nota)
 x.required=false;x.tabIndex=-1;x.classList.add('original28');x.setAttribute('aria-label',name);x.setAttribute('aria-hidden','true')
 const sync=()=>{y.value=vvDM28(x.value);nota.textContent=vvLarga28(x.value);y.setCustomValidity(x.value&&!x.validity.valid?'Revisa el intervalo permitido.':'')}
 const prop=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value')
 Object.defineProperty(x,'value',{get(){return prop.get.call(x)},set(v){prop.set.call(x,v);sync()}})
 x.addEventListener('input',sync);x.addEventListener('change',sync);sync()
 b.onclick=e=>{e.preventDefault();try{x.showPicker()}catch{y.focus()}}
 y.oninput=()=>{
 let v=y.value.replace(/\D/g,'').slice(0,8)
 y.value=[v.slice(0,2),v.slice(2,4),v.slice(4)].filter(Boolean).join('/')
 const iso=v.slice(4)+'-'+v.slice(2,4)+'-'+v.slice(0,2)
 prop.set.call(x,v.length===8?iso:'')
 y.setCustomValidity(v&&(!x.value||!x.validity.valid)?'Escribe una fecha válida en dd/mm/aaaa.'+(x.min?' Desde '+vvDM28(x.min)+'.':''):'')
 nota.textContent=vvLarga28(x.value)
 if(!x.value&&v&&x.closest('.vv-tab-tres'))x.dispatchEvent(new Event('change',{bubbles:true}))
 if(x.value||!v)x.dispatchEvent(new Event('change',{bubbles:true}))
 }
 y.onchange=e=>{e.stopPropagation();if(!y.validity.valid)y.reportValidity()}
}
function vvAnotar28(n){
 if(n.nodeType===3){
 if(n.parentElement?.closest('#vv-tablero,.vv-team-card,.vv-special-card,.vv-org-card,.vv-acceso')&&!n.parentElement.closest('textarea,script,style,option,code,[contenteditable]')&&/\b\d{4}-\d\d-\d\d\b/.test(n.data))n.data=n.data.replace(/\b(\d{4})-(\d\d)-(\d\d)\b/g,'$3/$2/$1')
 return}
 if(n.nodeType!==1||n.closest('#vv-gjs,script,style'))return
 if(n.matches('input[type=date]'))vvFecha28(n)
 if(n.matches('input,textarea,select')&&n.required&&!n.classList.contains('original28')&&!n.dataset.ob28){
 n.dataset.ob28='1';const m=document.createElement('small');m.className='ob28';m.textContent=' * obligatorio'
 const l=n.closest('label');if(l)l.insertBefore(m,l.firstElementChild);else n.before(m)
 }
 if(n.matches('dialog')&&!n.hasAttribute('aria-label'))n.setAttribute('aria-label',n.querySelector('h2')?.textContent||'Formulario')
}
new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes){
 if(!n.isConnected)continue;vvAnotar28(n)
 if(n.nodeType===1&&!n.closest('#vv-gjs,script,style')){
 const w=document.createTreeWalker(n,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);while(w.nextNode())vvAnotar28(w.currentNode)
 }
}}).observe(document.body,{childList:true,subtree:true})
document.addEventListener('input',e=>{const x=e.target;if(x.matches('textarea[required],input[type=text][required]:not(.fecha28)'))x.setCustomValidity(x.value&&!x.value.trim()?'Escribe algo además de espacios.':'')},true)
document.addEventListener('invalid',e=>{
 const x=e.target;if(!x.matches('select,input,textarea')||x.classList.contains('original28'))return
 e.preventDefault()
 const f=x.form||x.closest('dialog')||x.parentElement
 const error=x.validity.valueMissing?'Completa este campo.':x.validity.tooShort?'Escribe al menos '+x.minLength+' caracteres.':x.validity.customError?x.validationMessage:x.type==='email'?'Escribe un correo válido.':x.type==='url'?'Escribe el enlace completo con https://.':'Revisa el valor y los límites permitidos.'
 if(!x.err28){const msg=document.createElement('span');msg.id='err28-'+(++vvCont28);msg.className='err28';x.err28=msg;(x.closest('.fechas28')||x).after(msg);x.setAttribute('aria-errormessage',msg.id);x.setAttribute('aria-invalid','true')
 x.addEventListener('input',()=>{msg.remove();x.err28=null;x.removeAttribute('aria-invalid');x.removeAttribute('aria-errormessage');f.querySelector('.res28')?.remove()},{once:true})}
 x.err28.textContent=error
 if(!f.focus28){f.focus28=true;let a=f.querySelector('.res28');if(!a){a=document.createElement('div');a.className='res28 err28';a.setAttribute('role','alert');f.prepend(a)}
 a.textContent='Revisa los campos marcados. '+error
 setTimeout(()=>{f.focus28=false;x.closest('details')?.setAttribute('open','');x.focus()},0)}
},true)


if(demo&&!mapOnly)vvAcceso()

// Cambiar la propia contraseña sin salir del panel (reglas en seguridad.js).
function vvCambiarContrasena(){vvSegVentanaClave()}


async function vvUltimosAccesos({sinVincular=false}={}){
 const real=window.__vvAccesoReal
 const d=vvDialogoEquipo(sinVincular?'Cuentas sin vincular':'Últimos accesos')




 const todos=real.rol==='admin'||vvAccesoPersona?.es_coordinacion_general
 const proyectos=todos?[{proyecto_id:null,proyecto:{nombre:'Equipo activo'}}]:vvAccesoProyectos.filter(a=>vvRolEquipo(a.rol)==='coordinacion')
 const escribir=(tag,t)=>{const n=document.createElement(tag);n.textContent=String(t).replace(/[^\s]+@[^\s]+/g,'[dato privado]');d.append(n)}
 await real.registro
 for(const p of proyectos){
  if(!d.open||window.__vvAccesoReal!==real)return d
  escribir('h3',p.proyecto.nombre)
  try{
   const r=await vvAccesoCliente().rpc('vv_estado_cuentas_equipo',{p_proyecto:p.proyecto_id})
   if(r.error)throw r.error
   const filas=sinVincular?r.data.filter(x=>x.cuenta_vinculada===false):r.data
   if(!filas.length)escribir('p',sinVincular?'No hay cuentas sin vincular.':'Sin integrantes vigentes.')
   for(const x of filas){
    const fecha=x.ultimo_acceso_en?new Date(x.ultimo_acceso_en).toLocaleString('es-MX',{timeZone:'America/Mexico_City',day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'}):x.cuenta_vinculada?'Sin acceso registrado':'Sin cuenta vinculada'
    escribir('p',x.nombre+' · '+fecha)
   }
  }catch(e){escribir('p','No se pudo consultar el último acceso. '+e.message)}
 }
 return d
}
// La edición conserva el id, la persona, el proyecto y la vigencia de la asignación.
function vvDetalleRol(valor){
 const texto=String(valor??'').trim()
 return /^[.\s]*$/.test(texto)?'':texto
}
function vvPuedeEditarRol(proyecto,fila){
 if(fila&&(!fila.id||fila.proyecto_id!==proyecto||!['coordinacion','colaboracion','edicion','voluntariado'].includes(vvRolEquipo(fila.rol))))return false
 if(window.__vvAccesoReal?.rol==='admin')return true
 if(!vvAccesoPersona||fila?.persona_id===vvAccesoPersona.id)return false
 if(fila&&vvRolEquipo(fila.rol)==='coordinacion')return !!vvAccesoPersona.es_coordinacion_general
 return vvProyectosCoordinados().includes(proyecto)
}
function vvDialogoEquipo(titulo){
 const d=document.createElement('dialog');d.className='vv-dialogo-equipo';d.setAttribute('aria-label',titulo)
 const cab=add(d,'div','','vv-dialogo-cab')
 add(cab,'h2',titulo)
 const cerrar=add(cab,'button','Cerrar');cerrar.type='button';cerrar.onclick=()=>d.close()
 document.body.append(d);d.addEventListener('close',()=>d.remove(),{once:true});d.showModal()
 return d
}
async function vvEditarRol(proyecto,fila,recargar){
 if(!vvPuedeEditarRol(proyecto.id,fila))return
 const sesion=window.__vvAccesoReal,client=vvAccesoCliente()
 const d=vvDialogoEquipo(fila?'Editar rol':'Agregar integrante')
 add(d,'h3',proyecto.nombre)
 const f=add(d,'form','','vv-form-rol'),mensaje=add(d,'p','','vv-resultado-rol')
 mensaje.setAttribute('role','status')
 const elegir=(etiqueta,opciones)=>{
  const l=add(f,'label',etiqueta),s=add(l,'select');s.required=true
  for(const [id,t] of opciones)s.append(new Option(t,id))
  return s
 }
 const persona=elegir('Integrante',[['','Elige una persona']])
 const rol=elegir('Rol',[['','Elige un rol'],['coordinacion','Coordinación'],['colaboracion','Colaboración'],['voluntariado','Voluntariado']])
 const permiso=add(f,'label','','vv-edicion-rol'),editar=add(permiso,'input')
 editar.type='checkbox';add(permiso,'span','Permitir edición de contenidos')
 const detalle=add(add(f,'label','Responsabilidad específica (opcional)'),'textarea')
 detalle.rows=3;detalle.value=vvDetalleRol(fila?.detalle)
 const guardar=add(f,'button',fila?'Guardar cambios':'Guardar asignación');guardar.type='submit'
 const inicial=vvRolEquipo(fila?.rol)
 rol.value=inicial==='edicion'?'colaboracion':inicial||''
 if(inicial==='coordinacion'&&!vvPuedeEditarRol(proyecto.id,null)){
  rol.querySelector('[value="coordinacion"]').remove()
  rol.value=''
 }
 editar.checked=inicial==='edicion'
 const ajustar=()=>{permiso.hidden=rol.value!=='colaboracion';guardar.disabled=!persona.value||!rol.value}
 rol.onchange=persona.onchange=ajustar;ajustar()
 if(fila){
  persona.append(new Option(fila.persona?.nombre||'Integrante',fila.persona_id));persona.value=fila.persona_id;persona.disabled=true
 }else{
  mensaje.textContent='Cargando integrantes…'
  try{
   const {data,error}=await client.rpc('vv_directorio_proyecto',{p_proyecto:proyecto.id})
   if(error)throw error
   for(const p of data||[])if(sesion.rol==='admin'||p.persona_id!==vvAccesoPersona?.id)persona.append(new Option(p.nombre,p.persona_id))
   mensaje.textContent=persona.options.length>1?'':'No hay integrantes disponibles.'
  }catch(e){mensaje.textContent='No se pudo cargar el directorio.'+vvErrorReal(e);return}
 }
 ajustar()
 f.onsubmit=async e=>{
  e.preventDefault()
  if(guardar.disabled||sesion!==window.__vvAccesoReal||!vvPuedeEditarRol(proyecto.id,fila))return
  const nuevo=rol.value==='colaboracion'&&editar.checked?'edicion':rol.value
  const datos={rol:nuevo,detalle:vvDetalleRol(detalle.value)||null}
  const pid=persona.value
  guardar.disabled=true;mensaje.textContent='Guardando…'
  f.inert=true
  try{
   const tabla=client.from('vv_asignaciones_proyecto')
   let q
   if(fila){
    const anterior=fila.rolOriginal||fila.rol
    // El filtro conserva el alias leído. La escritura usa el rol canónico.
    q=tabla.update(datos).eq('id',fila.id).eq('proyecto_id',proyecto.id).eq('persona_id',pid).eq('rol',anterior)
    q=fila.detalle==null?q.is('detalle',null):q.eq('detalle',fila.detalle)
   }else q=tabla.insert({...datos,proyecto_id:proyecto.id,persona_id:pid})
   const {data,error}=await q.select('id,proyecto_id,persona_id,rol,detalle').single()
   if(error)throw error
   if(!data||data.proyecto_id!==proyecto.id||data.persona_id!==pid||fila&&data.id!==fila.id||vvRolEquipo(data.rol)!==nuevo||vvDetalleRol(data.detalle)!==vvDetalleRol(datos.detalle))throw Error('Los datos devueltos no coinciden. Actualiza el equipo.')
   if(sesion!==window.__vvAccesoReal)return
   const actualizado=vvAsignacionEquipo({...data,persona:{nombre:persona.selectedOptions[0].text},proyecto})
   vvAccesoEquipos=vvAccesoEquipos.filter(a=>a.id!==data.id)
   if(!fila?.vence||fila.vence>=vvHoyPanel())vvAccesoEquipos.push(actualizado)
   if(pid===vvAccesoPersona?.id)vvAccesoProyectos=vvAccesoProyectos.filter(a=>a.id!==data.id).concat(actualizado)
   d.close();await recargar()
  }catch(err){
   mensaje.textContent=(err.code==='23505'?'Ese rol ya existe. Edita la asignación actual.':err.code==='PGRST116'?'Cambió la asignación o no tienes permiso.':'No se pudo guardar el rol.')+vvErrorReal(err)
  }finally{f.inert=false;ajustar()}
 }
 return d
}
// Siguiente tarea real de la persona: vencida primero, luego la fecha más próxima, al final sin fecha.
const vvInicioTareas017={mis:null,libres:null}
async function vvInicioCargar017(){
 const c=vvAccesoCliente(),id=vvAccesoPersona?.id;if(!c||!id)return {mis:[],libres:[]}
 const r=await c.from('vv_tareas_proyecto').select('id,titulo,proyecto_id,fecha_limite,estado,asignado_a,responsables,proyecto:vv_proyectos_equipo(nombre)').in('estado',['pendiente','aceptada','en_curso'])
 const todas=(r?.data||[]).filter(t=>['pendiente','aceptada','en_curso'].includes(t.estado))
 const ids=t=>[t.asignado_a,...(Array.isArray(t.responsables)?t.responsables:[])].filter(Boolean)
 const orden=(a,b)=>(a.fecha_limite||'9999').localeCompare(b.fecha_limite||'9999')
 vvInicioTareas017.mis=todas.filter(t=>ids(t).includes(id)).sort(orden);vvInicioTareas017.libres=todas.filter(t=>!ids(t).length)
 return vvInicioTareas017
}
let vvInicioPromesa017=null
const vvInicioDatos017=()=>vvInicioPromesa017||(vvInicioPromesa017=vvInicioCargar017().finally(()=>setTimeout(()=>vvInicioPromesa017=null,500)))
function vvInicioFecha017(f){if(!f)return 'Sin fecha';const d=new Date(f+'T12:00:00'),hoy=new Date();hoy.setHours(0,0,0,0);const txt=d.toLocaleDateString('es-MX',{day:'numeric',month:'short'});return d<hoy?'Venció el '+txt:'Para el '+txt}
async function vvInicioSiguienteTarea017(t1,t2,ab){
 const {mis}=await vvInicioDatos017(),t=mis[0]
 if(!t){t1.textContent='No tienes tareas abiertas.';t2.textContent='Puedes tomar una en Tareas por asignar.';return}
 const proyecto=t.proyecto?.nombre||(vvAccesoProyectos.find(p=>p.proyecto_id===t.proyecto_id||p.id===t.proyecto_id)?.proyecto?.nombre||vvAccesoProyectos.find(p=>p.id===t.proyecto_id)?.nombre)||'Proyecto'
 t1.textContent=t.titulo;t2.textContent=proyecto+' · '+vvInicioFecha017(t.fecha_limite)
 ab.hidden=false;ab.setAttribute('aria-label','Abrir tarea '+t.titulo);ab.onclick=()=>vvNav30.abrir('mis-tareas',()=>vvTablero('mio',{tarea:t.id}))
}
// Conteo y siguiente dato útil en cada tarjeta de Mi trabajo.
function vvInicioConteo017(b,tipo){
 const n=document.createElement('b');n.className='vv-inicio-conteo017';n.textContent='·';b.querySelector('.titulo30')?.append(n)
 const dato=b.querySelector(':scope>span')
 vvInicioDatos017().then(d=>{const l=d[tipo]||[];n.textContent=String(l.length);n.setAttribute('aria-label',l.length+(tipo==='mis'?' abiertas':' libres'))
  if(dato)dato.textContent=tipo==='mis'?(l.length?'Próxima: '+vvInicioFecha017(l[0].fecha_limite).toLowerCase():'Nada pendiente.'):(l.length?l.length===1?'Una tarea lista para tomar.':l.length+' tareas listas para tomar.':'No hay tareas libres.')
 }).catch(()=>{n.remove()})
}
// Aviso de versión nueva: Codeberg deja que el navegador use una copia guardada hasta una hora.
// El panel compara su versión con version.json (sin caché) y, si hay una más nueva, ofrece recargar.
(()=>{
 const mia=document.querySelector('meta[name="vv-version"]')?.content;if(!mia||location.protocol==='file:')return;
 let avisado=false;try{avisado=sessionStorage.getItem('vv-version-luego')===mia}catch{}
 const revisar=async()=>{
  if(avisado||document.hidden)return;
  try{
   const r=await fetch('version.json?t='+Date.now(),{cache:'no-store'});if(!r.ok)return;
   const {v}=await r.json();if(!v||v===mia||document.querySelector('dialog[open],form:focus-within,[contenteditable=true]:focus'))return;
   avisado=true;
   const a=document.createElement('div');a.className='vv-version-nueva';a.setAttribute('role','status');
   const t=document.createElement('span');t.textContent='Hay una versión nueva del panel.';
   const b=document.createElement('button');b.type='button';b.textContent='Recargar ahora';b.onclick=()=>location.reload();
   const x=document.createElement('button');x.type='button';x.textContent='Más tarde';x.className='vv-version-luego';x.onclick=()=>{try{sessionStorage.setItem('vv-version-luego',mia)}catch{}a.remove()};
   a.append(t,b,x);document.body.append(a);
  }catch{}
 };
 setTimeout(revisar,4000);setInterval(revisar,30*60*1000);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)revisar()});
 const s=document.createElement('style');
 s.textContent='.vv-version-nueva{position:fixed;left:50%;bottom:20px;transform:translateX(-50%);z-index:2147483000;display:flex;align-items:center;gap:12px;flex-wrap:wrap;max-width:94vw;padding:12px 16px;border-radius:18px;background:#26215c;color:#fff;font:600 15px Inter,system-ui,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.25)}.vv-version-nueva button{border:0;border-radius:99px;padding:8px 14px;font:700 14px Inter,system-ui,sans-serif;background:#f4cf6e;color:#26215c;cursor:pointer}.vv-version-nueva .vv-version-luego{background:transparent;color:#fff;text-decoration:underline}';
 document.head.append(s);
})();