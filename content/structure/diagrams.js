/*@course-data kind=structure id=diagrams lang=- */ (window.__CD = window.__CD || []).push(
{
  "dg-01": {
    "type": "graph",
    "w": 940,
    "h": 470,
    "mirror": true,
    "nodes": [
      {
        "id": "cardholder",
        "x": 10,
        "y": 200,
        "w": 130,
        "h": 64,
        "tone": "neutral"
      },
      {
        "id": "merchant",
        "x": 250,
        "y": 200,
        "w": 150,
        "h": 64,
        "tone": "flow"
      },
      {
        "id": "acquirer",
        "x": 510,
        "y": 200,
        "w": 150,
        "h": 64,
        "tone": "flow"
      },
      {
        "id": "scheme",
        "x": 510,
        "y": 24,
        "w": 150,
        "h": 60,
        "tone": "accent"
      },
      {
        "id": "issuer",
        "x": 780,
        "y": 200,
        "w": 150,
        "h": 64,
        "tone": "flow"
      },
      {
        "id": "psp",
        "x": 250,
        "y": 382,
        "w": 160,
        "h": 58,
        "tone": "neutral"
      },
      {
        "id": "processor",
        "x": 420,
        "y": 382,
        "w": 160,
        "h": 58,
        "tone": "neutral"
      },
      {
        "id": "tms",
        "x": 590,
        "y": 382,
        "w": 160,
        "h": 58,
        "tone": "neutral"
      },
      {
        "id": "vendor",
        "x": 760,
        "y": 382,
        "w": 170,
        "h": 58,
        "tone": "neutral"
      }
    ],
    "groups": [
      {
        "id": "providers",
        "x": 236,
        "y": 340,
        "w": 700,
        "h": 116,
        "tone": "neutral"
      }
    ],
    "edges": [
      {
        "from": "cardholder",
        "to": "merchant",
        "tone": "flow",
        "label": true
      },
      {
        "from": "merchant",
        "to": "acquirer",
        "tone": "flow",
        "label": true
      },
      {
        "from": "acquirer",
        "to": "scheme",
        "tone": "flow",
        "label": true,
        "fromSide": "t",
        "toSide": "b",
        "labelOffset": [
          0,
          -14
        ]
      },
      {
        "from": "scheme",
        "to": "issuer",
        "tone": "flow",
        "label": true,
        "fromSide": "r",
        "toSide": "t",
        "via": [
          [
            855,
            54
          ]
        ]
      },
      {
        "id": "issuer-cardholder",
        "from": "issuer",
        "to": "cardholder",
        "tone": "neutral",
        "dashed": true,
        "label": true,
        "fromSide": "t",
        "toSide": "t",
        "via": [
          [
            855,
            170
          ],
          [
            75,
            170
          ]
        ],
        "labelOffset": [
          -120,
          0
        ]
      }
    ]
  },
  "dg-02": {
    "type": "graph",
    "w": 940,
    "h": 490,
    "mirror": true,
    "groups": [
      {
        "id": "lane-merchant",
        "x": 6,
        "y": 8,
        "w": 928,
        "h": 112,
        "tone": "neutral"
      },
      {
        "id": "lane-acquirer",
        "x": 6,
        "y": 128,
        "w": 928,
        "h": 112,
        "tone": "flow"
      },
      {
        "id": "lane-scheme",
        "x": 6,
        "y": 248,
        "w": 928,
        "h": 112,
        "tone": "accent"
      },
      {
        "id": "lane-issuer",
        "x": 6,
        "y": 368,
        "w": 928,
        "h": 112,
        "tone": "control"
      }
    ],
    "nodes": [
      {
        "id": "m-req",
        "x": 20,
        "y": 50,
        "w": 118,
        "h": 58,
        "tone": "flow"
      },
      {
        "id": "a-fwd",
        "x": 150,
        "y": 170,
        "w": 118,
        "h": 58,
        "tone": "flow"
      },
      {
        "id": "s-route",
        "x": 280,
        "y": 290,
        "w": 118,
        "h": 58,
        "tone": "flow"
      },
      {
        "id": "i-dec",
        "x": 410,
        "y": 410,
        "w": 118,
        "h": 58,
        "tone": "control"
      },
      {
        "id": "m-ok",
        "x": 540,
        "y": 50,
        "w": 118,
        "h": 58,
        "tone": "control"
      },
      {
        "id": "m-batch",
        "x": 670,
        "y": 50,
        "w": 118,
        "h": 58,
        "tone": "risk"
      },
      {
        "id": "a-clear",
        "x": 670,
        "y": 170,
        "w": 118,
        "h": 58,
        "tone": "risk"
      },
      {
        "id": "s-clear",
        "x": 670,
        "y": 290,
        "w": 118,
        "h": 58,
        "tone": "risk"
      },
      {
        "id": "i-post",
        "x": 670,
        "y": 410,
        "w": 118,
        "h": 58,
        "tone": "risk"
      },
      {
        "id": "s-settle",
        "x": 806,
        "y": 290,
        "w": 118,
        "h": 58,
        "tone": "crypto"
      },
      {
        "id": "a-pay",
        "x": 806,
        "y": 170,
        "w": 118,
        "h": 58,
        "tone": "crypto"
      },
      {
        "id": "m-paid",
        "x": 806,
        "y": 50,
        "w": 118,
        "h": 58,
        "tone": "crypto"
      }
    ],
    "edges": [
      {
        "from": "m-req",
        "to": "a-fwd",
        "tone": "flow"
      },
      {
        "from": "a-fwd",
        "to": "s-route",
        "tone": "flow"
      },
      {
        "from": "s-route",
        "to": "i-dec",
        "tone": "flow"
      },
      {
        "from": "i-dec",
        "to": "m-ok",
        "tone": "control",
        "dashed": true,
        "fromSide": "r",
        "toSide": "b"
      },
      {
        "from": "m-ok",
        "to": "m-batch",
        "tone": "risk"
      },
      {
        "from": "m-batch",
        "to": "a-clear",
        "tone": "risk"
      },
      {
        "from": "a-clear",
        "to": "s-clear",
        "tone": "risk"
      },
      {
        "from": "s-clear",
        "to": "i-post",
        "tone": "risk"
      },
      {
        "from": "s-clear",
        "to": "s-settle",
        "tone": "crypto"
      },
      {
        "from": "s-settle",
        "to": "a-pay",
        "tone": "crypto"
      },
      {
        "from": "a-pay",
        "to": "m-paid",
        "tone": "crypto"
      }
    ]
  },
  "dg-03": {
    "type": "graph",
    "w": 940,
    "h": 340,
    "mirror": true,
    "nodes": [
      {
        "id": "tms",
        "x": 10,
        "y": 14,
        "w": 150,
        "h": 58,
        "tone": "neutral"
      },
      {
        "id": "terminal",
        "x": 10,
        "y": 150,
        "w": 150,
        "h": 64,
        "tone": "flow"
      },
      {
        "id": "gateway",
        "x": 280,
        "y": 150,
        "w": 140,
        "h": 64,
        "tone": "flow"
      },
      {
        "id": "switch",
        "x": 460,
        "y": 150,
        "w": 130,
        "h": 64,
        "tone": "flow"
      },
      {
        "id": "scheme",
        "x": 630,
        "y": 150,
        "w": 130,
        "h": 64,
        "tone": "accent"
      },
      {
        "id": "issuer",
        "x": 800,
        "y": 150,
        "w": 130,
        "h": 64,
        "tone": "control"
      },
      {
        "id": "hsm",
        "x": 370,
        "y": 262,
        "w": 150,
        "h": 58,
        "tone": "crypto"
      }
    ],
    "edges": [
      {
        "from": "tms",
        "to": "terminal",
        "tone": "neutral",
        "dashed": true,
        "label": true,
        "fromSide": "b",
        "toSide": "t"
      },
      {
        "from": "terminal",
        "to": "gateway",
        "tone": "flow",
        "label": true,
        "bi": true
      },
      {
        "from": "gateway",
        "to": "switch",
        "tone": "flow",
        "bi": true
      },
      {
        "from": "switch",
        "to": "scheme",
        "tone": "flow",
        "bi": true
      },
      {
        "from": "scheme",
        "to": "issuer",
        "tone": "flow",
        "bi": true
      },
      {
        "from": "gateway",
        "to": "hsm",
        "tone": "crypto",
        "dashed": true,
        "fromSide": "b",
        "toSide": "l"
      },
      {
        "from": "switch",
        "to": "hsm",
        "tone": "crypto",
        "dashed": true,
        "fromSide": "b",
        "toSide": "r"
      }
    ]
  },
  "an-01": {
    "type": "animation",
    "diagram": "dg-03",
    "steps": [
      {
        "nodes": [
          "terminal"
        ]
      },
      {
        "nodes": [
          "terminal",
          "gateway"
        ],
        "edges": [
          "terminal-gateway"
        ],
        "token": "terminal-gateway"
      },
      {
        "nodes": [
          "gateway",
          "switch",
          "hsm"
        ],
        "edges": [
          "gateway-switch",
          "gateway-hsm",
          "switch-hsm"
        ],
        "token": "gateway-switch"
      },
      {
        "nodes": [
          "switch",
          "scheme"
        ],
        "edges": [
          "switch-scheme"
        ],
        "token": "switch-scheme"
      },
      {
        "nodes": [
          "scheme",
          "issuer"
        ],
        "edges": [
          "scheme-issuer"
        ],
        "token": "scheme-issuer"
      },
      {
        "nodes": [
          "issuer"
        ]
      },
      {
        "nodes": [
          "issuer",
          "scheme",
          "switch",
          "gateway",
          "terminal"
        ],
        "edges": [
          "scheme-issuer",
          "switch-scheme",
          "gateway-switch",
          "terminal-gateway"
        ],
        "token": "terminal-gateway",
        "reverse": true
      },
      {
        "nodes": [
          "terminal"
        ]
      }
    ]
  },
  "dg-04": {
    "type": "graph",
    "w": 900,
    "h": 460,
    "mirror": false,
    "groups": [
      {
        "id": "secure",
        "x": 10,
        "y": 30,
        "w": 400,
        "h": 420,
        "tone": "crypto"
      },
      {
        "id": "open",
        "x": 490,
        "y": 30,
        "w": 400,
        "h": 420,
        "tone": "neutral"
      }
    ],
    "nodes": [
      {
        "id": "sp",
        "x": 30,
        "y": 70,
        "w": 170,
        "h": 62,
        "tone": "crypto"
      },
      {
        "id": "keys",
        "x": 220,
        "y": 70,
        "w": 170,
        "h": 62,
        "tone": "crypto"
      },
      {
        "id": "pinpad",
        "x": 30,
        "y": 165,
        "w": 170,
        "h": 62,
        "tone": "crypto"
      },
      {
        "id": "readers",
        "x": 220,
        "y": 165,
        "w": 170,
        "h": 62,
        "tone": "crypto"
      },
      {
        "id": "tamper",
        "x": 30,
        "y": 260,
        "w": 170,
        "h": 62,
        "tone": "control"
      },
      {
        "id": "display",
        "x": 220,
        "y": 260,
        "w": 170,
        "h": 62,
        "tone": "crypto"
      },
      {
        "id": "kernels",
        "x": 125,
        "y": 360,
        "w": 170,
        "h": 62,
        "tone": "crypto"
      },
      {
        "id": "ap",
        "x": 510,
        "y": 70,
        "w": 170,
        "h": 62,
        "tone": "neutral"
      },
      {
        "id": "os",
        "x": 700,
        "y": 70,
        "w": 170,
        "h": 62,
        "tone": "neutral"
      },
      {
        "id": "payapp",
        "x": 510,
        "y": 165,
        "w": 170,
        "h": 62,
        "tone": "flow"
      },
      {
        "id": "thirdparty",
        "x": 700,
        "y": 165,
        "w": 170,
        "h": 62,
        "tone": "risk"
      },
      {
        "id": "tmsagent",
        "x": 510,
        "y": 260,
        "w": 170,
        "h": 62,
        "tone": "neutral"
      },
      {
        "id": "comms",
        "x": 700,
        "y": 260,
        "w": 170,
        "h": 62,
        "tone": "neutral"
      }
    ],
    "edges": [
      {
        "id": "payapp-readers",
        "from": "payapp",
        "to": "readers",
        "tone": "crypto",
        "label": true,
        "bi": true
      },
      {
        "from": "comms",
        "to": "payapp",
        "tone": "flow",
        "bi": true
      }
    ]
  },
  "dg-05": {
    "type": "matrix",
    "rows": [
      "classic",
      "android",
      "mpos",
      "softpos",
      "unattended"
    ],
    "cols": [
      "cert",
      "pin",
      "apps",
      "trust",
      "risk"
    ],
    "cells": {
      "classic": {
        "cert": "text",
        "pin": "text",
        "apps": "text",
        "trust": "text",
        "risk": "text"
      },
      "android": {
        "cert": "text",
        "pin": "text",
        "apps": "text",
        "trust": "text",
        "risk": "text"
      },
      "mpos": {
        "cert": "text",
        "pin": "text",
        "apps": "text",
        "trust": "text",
        "risk": "text"
      },
      "softpos": {
        "cert": "text",
        "pin": "text",
        "apps": "text",
        "trust": "text",
        "risk": "text"
      },
      "unattended": {
        "cert": "text",
        "pin": "text",
        "apps": "text",
        "trust": "text",
        "risk": "text"
      }
    }
  },
  "dg-06": {
    "type": "graph",
    "w": 940,
    "h": 640,
    "mirror": true,
    "groups": [
      {
        "id": "lane-card",
        "x": 10,
        "y": 10,
        "w": 240,
        "h": 620,
        "tone": "crypto"
      },
      {
        "id": "lane-terminal",
        "x": 350,
        "y": 10,
        "w": 240,
        "h": 620,
        "tone": "flow"
      },
      {
        "id": "lane-issuer",
        "x": 690,
        "y": 10,
        "w": 240,
        "h": 620,
        "tone": "control"
      }
    ],
    "nodes": [
      {
        "id": "t-select",
        "x": 370,
        "y": 48,
        "w": 200,
        "h": 56,
        "tone": "flow"
      },
      {
        "id": "c-data",
        "x": 30,
        "y": 118,
        "w": 200,
        "h": 56,
        "tone": "crypto"
      },
      {
        "id": "t-oda",
        "x": 370,
        "y": 188,
        "w": 200,
        "h": 56,
        "tone": "flow"
      },
      {
        "id": "t-cvm",
        "x": 370,
        "y": 258,
        "w": 200,
        "h": 56,
        "tone": "flow"
      },
      {
        "id": "t-trm",
        "x": 370,
        "y": 328,
        "w": 200,
        "h": 56,
        "tone": "flow"
      },
      {
        "id": "c-arqc",
        "x": 30,
        "y": 398,
        "w": 200,
        "h": 56,
        "tone": "crypto"
      },
      {
        "id": "t-online",
        "x": 370,
        "y": 468,
        "w": 200,
        "h": 56,
        "tone": "flow"
      },
      {
        "id": "i-verify",
        "x": 710,
        "y": 468,
        "w": 200,
        "h": 56,
        "tone": "control"
      },
      {
        "id": "c-final",
        "x": 30,
        "y": 560,
        "w": 200,
        "h": 56,
        "tone": "crypto"
      }
    ],
    "edges": [
      {
        "from": "t-select",
        "to": "c-data",
        "tone": "flow"
      },
      {
        "from": "c-data",
        "to": "t-oda",
        "tone": "flow"
      },
      {
        "from": "t-oda",
        "to": "t-cvm",
        "tone": "flow"
      },
      {
        "from": "t-cvm",
        "to": "t-trm",
        "tone": "flow"
      },
      {
        "from": "t-trm",
        "to": "c-arqc",
        "tone": "flow"
      },
      {
        "from": "c-arqc",
        "to": "t-online",
        "tone": "crypto"
      },
      {
        "from": "t-online",
        "to": "i-verify",
        "tone": "crypto"
      },
      {
        "id": "i-verify-c-final",
        "from": "i-verify",
        "to": "c-final",
        "tone": "control",
        "dashed": true,
        "label": true,
        "fromSide": "b",
        "toSide": "r",
        "via": [
          [
            810,
            588
          ]
        ]
      }
    ]
  },
  "an-02": {
    "type": "animation",
    "w": 920,
    "h": 200,
    "mirror": true,
    "nodes": [
      {
        "id": "card",
        "x": 10,
        "y": 70,
        "w": 150,
        "h": 64,
        "tone": "crypto"
      },
      {
        "id": "terminal",
        "x": 270,
        "y": 70,
        "w": 160,
        "h": 64,
        "tone": "flow"
      },
      {
        "id": "acquirer",
        "x": 520,
        "y": 70,
        "w": 160,
        "h": 64,
        "tone": "flow"
      },
      {
        "id": "issuer",
        "x": 760,
        "y": 70,
        "w": 150,
        "h": 64,
        "tone": "control"
      }
    ],
    "edges": [
      {
        "from": "card",
        "to": "terminal",
        "tone": "crypto",
        "label": true,
        "bi": true
      },
      {
        "from": "terminal",
        "to": "acquirer",
        "tone": "flow",
        "bi": true
      },
      {
        "from": "acquirer",
        "to": "issuer",
        "tone": "flow",
        "bi": true
      }
    ],
    "steps": [
      {
        "nodes": [
          "card",
          "terminal"
        ],
        "edges": [
          "card-terminal"
        ]
      },
      {
        "nodes": [
          "card",
          "terminal"
        ],
        "edges": [
          "card-terminal"
        ],
        "token": "card-terminal",
        "reverse": true
      },
      {
        "nodes": [
          "card"
        ]
      },
      {
        "nodes": [
          "card",
          "terminal"
        ],
        "edges": [
          "card-terminal"
        ],
        "token": "card-terminal"
      },
      {
        "nodes": [
          "terminal",
          "acquirer",
          "issuer"
        ],
        "edges": [
          "terminal-acquirer",
          "acquirer-issuer"
        ],
        "token": "terminal-acquirer"
      },
      {
        "nodes": [
          "issuer"
        ]
      },
      {
        "nodes": [
          "issuer",
          "acquirer",
          "terminal"
        ],
        "edges": [
          "acquirer-issuer",
          "terminal-acquirer"
        ],
        "token": "terminal-acquirer",
        "reverse": true
      }
    ]
  },
  "dg-07": {
    "type": "graph",
    "w": 920,
    "h": 440,
    "mirror": false,
    "groups": [
      {
        "id": "store",
        "x": 10,
        "y": 150,
        "w": 420,
        "h": 110,
        "tone": "neutral"
      },
      {
        "id": "dc",
        "x": 450,
        "y": 150,
        "w": 460,
        "h": 110,
        "tone": "flow"
      }
    ],
    "nodes": [
      {
        "id": "terminal",
        "x": 30,
        "y": 178,
        "w": 160,
        "h": 62,
        "tone": "flow"
      },
      {
        "id": "storenet",
        "x": 250,
        "y": 178,
        "w": 160,
        "h": 62,
        "tone": "neutral"
      },
      {
        "id": "gateway",
        "x": 480,
        "y": 178,
        "w": 170,
        "h": 62,
        "tone": "flow"
      },
      {
        "id": "hsm",
        "x": 720,
        "y": 178,
        "w": 170,
        "h": 62,
        "tone": "crypto"
      },
      {
        "id": "tms",
        "x": 480,
        "y": 30,
        "w": 170,
        "h": 62,
        "tone": "neutral"
      },
      {
        "id": "a-apps",
        "x": 230,
        "y": 30,
        "w": 180,
        "h": 58,
        "tone": "threat",
        "shape": "pill"
      },
      {
        "id": "a-remote",
        "x": 720,
        "y": 30,
        "w": 170,
        "h": 58,
        "tone": "threat",
        "shape": "pill"
      },
      {
        "id": "a-phys",
        "x": 20,
        "y": 350,
        "w": 180,
        "h": 58,
        "tone": "threat",
        "shape": "pill"
      },
      {
        "id": "a-net",
        "x": 245,
        "y": 350,
        "w": 180,
        "h": 58,
        "tone": "threat",
        "shape": "pill"
      },
      {
        "id": "a-supply",
        "x": 470,
        "y": 350,
        "w": 180,
        "h": 58,
        "tone": "threat",
        "shape": "pill"
      },
      {
        "id": "a-people",
        "x": 710,
        "y": 350,
        "w": 180,
        "h": 58,
        "tone": "threat",
        "shape": "pill"
      }
    ],
    "edges": [
      {
        "from": "terminal",
        "to": "storenet",
        "tone": "flow",
        "bi": true
      },
      {
        "from": "storenet",
        "to": "gateway",
        "tone": "flow",
        "bi": true
      },
      {
        "from": "gateway",
        "to": "hsm",
        "tone": "crypto",
        "bi": true
      },
      {
        "from": "tms",
        "to": "storenet",
        "tone": "neutral",
        "dashed": true,
        "fromSide": "b",
        "toSide": "t"
      },
      {
        "from": "a-apps",
        "to": "terminal",
        "tone": "threat",
        "dashed": true,
        "fromSide": "b",
        "toSide": "t"
      },
      {
        "from": "a-remote",
        "to": "tms",
        "tone": "threat",
        "dashed": true
      },
      {
        "from": "a-phys",
        "to": "terminal",
        "tone": "threat",
        "dashed": true,
        "fromSide": "t",
        "toSide": "b"
      },
      {
        "from": "a-net",
        "to": "storenet",
        "tone": "threat",
        "dashed": true,
        "fromSide": "t",
        "toSide": "b"
      },
      {
        "from": "a-supply",
        "to": "terminal",
        "tone": "threat",
        "dashed": true,
        "fromSide": "t",
        "toSide": "b",
        "via": [
          [
            560,
            305
          ],
          [
            150,
            305
          ]
        ]
      },
      {
        "from": "a-people",
        "to": "hsm",
        "tone": "threat",
        "dashed": true,
        "fromSide": "t",
        "toSide": "b"
      }
    ]
  },
  "dg-08": {
    "type": "graph",
    "w": 920,
    "h": 420,
    "mirror": false,
    "nodes": [
      {
        "id": "device",
        "x": 330,
        "y": 20,
        "w": 260,
        "h": 380,
        "tone": "neutral"
      },
      {
        "id": "slot",
        "x": 360,
        "y": 70,
        "w": 200,
        "h": 56,
        "tone": "flow"
      },
      {
        "id": "screen",
        "x": 360,
        "y": 145,
        "w": 200,
        "h": 56,
        "tone": "flow"
      },
      {
        "id": "keypad",
        "x": 360,
        "y": 220,
        "w": 200,
        "h": 80,
        "tone": "flow"
      },
      {
        "id": "label",
        "x": 360,
        "y": 320,
        "w": 200,
        "h": 56,
        "tone": "flow"
      },
      {
        "id": "c-overlay",
        "x": 10,
        "y": 200,
        "w": 230,
        "h": 64,
        "tone": "risk"
      },
      {
        "id": "c-slot",
        "x": 10,
        "y": 60,
        "w": 230,
        "h": 64,
        "tone": "risk"
      },
      {
        "id": "c-weight",
        "x": 10,
        "y": 330,
        "w": 230,
        "h": 64,
        "tone": "risk"
      },
      {
        "id": "c-seal",
        "x": 680,
        "y": 320,
        "w": 230,
        "h": 64,
        "tone": "risk"
      },
      {
        "id": "c-cable",
        "x": 680,
        "y": 190,
        "w": 230,
        "h": 64,
        "tone": "risk"
      },
      {
        "id": "c-msg",
        "x": 680,
        "y": 60,
        "w": 230,
        "h": 64,
        "tone": "risk"
      }
    ],
    "edges": [
      {
        "from": "c-slot",
        "to": "slot",
        "tone": "risk",
        "dashed": true
      },
      {
        "from": "c-overlay",
        "to": "keypad",
        "tone": "risk",
        "dashed": true
      },
      {
        "from": "c-weight",
        "to": "device",
        "tone": "risk",
        "dashed": true,
        "fromSide": "r",
        "toSide": "l"
      },
      {
        "from": "c-msg",
        "to": "screen",
        "tone": "risk",
        "dashed": true
      },
      {
        "from": "c-cable",
        "to": "device",
        "tone": "risk",
        "dashed": true,
        "fromSide": "l",
        "toSide": "r"
      },
      {
        "from": "c-seal",
        "to": "label",
        "tone": "risk",
        "dashed": true
      }
    ]
  },
  "an-03": {
    "type": "animation",
    "w": 940,
    "h": 290,
    "mirror": true,
    "nodes": [
      {
        "id": "vendor",
        "x": 10,
        "y": 30,
        "w": 200,
        "h": 70,
        "tone": "threat",
        "shape": "pill"
      },
      {
        "id": "portal",
        "x": 250,
        "y": 30,
        "w": 190,
        "h": 70,
        "tone": "neutral"
      },
      {
        "id": "corp",
        "x": 480,
        "y": 30,
        "w": 190,
        "h": 70,
        "tone": "neutral"
      },
      {
        "id": "pos",
        "x": 720,
        "y": 30,
        "w": 210,
        "h": 70,
        "tone": "flow"
      },
      {
        "id": "exfil",
        "x": 10,
        "y": 200,
        "w": 200,
        "h": 70,
        "tone": "threat",
        "shape": "pill"
      },
      {
        "id": "stage",
        "x": 480,
        "y": 200,
        "w": 190,
        "h": 70,
        "tone": "neutral"
      },
      {
        "id": "alert",
        "x": 720,
        "y": 200,
        "w": 210,
        "h": 70,
        "tone": "control"
      }
    ],
    "edges": [
      {
        "from": "vendor",
        "to": "portal",
        "tone": "threat"
      },
      {
        "from": "portal",
        "to": "corp",
        "tone": "threat"
      },
      {
        "from": "corp",
        "to": "pos",
        "tone": "threat"
      },
      {
        "from": "pos",
        "to": "stage",
        "tone": "threat",
        "fromSide": "b",
        "toSide": "t"
      },
      {
        "from": "stage",
        "to": "exfil",
        "tone": "threat"
      },
      {
        "from": "pos",
        "to": "alert",
        "tone": "control",
        "dashed": true,
        "fromSide": "b",
        "toSide": "t"
      }
    ],
    "steps": [
      {
        "nodes": [
          "vendor"
        ],
        "tone": "threat"
      },
      {
        "nodes": [
          "vendor",
          "portal"
        ],
        "edges": [
          "vendor-portal"
        ],
        "token": "vendor-portal",
        "tone": "threat"
      },
      {
        "nodes": [
          "portal",
          "corp"
        ],
        "edges": [
          "portal-corp"
        ],
        "token": "portal-corp",
        "tone": "threat"
      },
      {
        "nodes": [
          "corp",
          "pos"
        ],
        "edges": [
          "corp-pos"
        ],
        "token": "corp-pos",
        "tone": "threat"
      },
      {
        "nodes": [
          "pos"
        ],
        "tone": "threat"
      },
      {
        "nodes": [
          "pos",
          "stage"
        ],
        "edges": [
          "pos-stage"
        ],
        "token": "pos-stage",
        "tone": "threat"
      },
      {
        "nodes": [
          "pos",
          "alert"
        ],
        "edges": [
          "pos-alert"
        ],
        "token": "pos-alert"
      },
      {
        "nodes": [
          "stage",
          "exfil"
        ],
        "edges": [
          "stage-exfil"
        ],
        "token": "stage-exfil",
        "tone": "threat"
      },
      {
        "nodes": [
          "portal",
          "corp",
          "pos",
          "alert"
        ]
      }
    ]
  },
  "dg-09": {
    "type": "graph",
    "w": 940,
    "h": 370,
    "mirror": true,
    "groups": [
      {
        "id": "device",
        "x": 10,
        "y": 92,
        "w": 920,
        "h": 150,
        "tone": "neutral"
      }
    ],
    "nodes": [
      {
        "id": "signer",
        "x": 300,
        "y": 8,
        "w": 340,
        "h": 60,
        "tone": "crypto"
      },
      {
        "id": "rom",
        "x": 30,
        "y": 120,
        "w": 180,
        "h": 70,
        "tone": "crypto"
      },
      {
        "id": "boot",
        "x": 270,
        "y": 120,
        "w": 180,
        "h": 70,
        "tone": "control"
      },
      {
        "id": "os",
        "x": 510,
        "y": 120,
        "w": 180,
        "h": 70,
        "tone": "control"
      },
      {
        "id": "app",
        "x": 740,
        "y": 120,
        "w": 170,
        "h": 70,
        "tone": "flow"
      },
      {
        "id": "fail",
        "x": 330,
        "y": 290,
        "w": 280,
        "h": 66,
        "tone": "risk"
      }
    ],
    "edges": [
      {
        "from": "rom",
        "to": "boot",
        "tone": "control",
        "label": true,
        "labelOffset": [
          0,
          44
        ]
      },
      {
        "from": "boot",
        "to": "os",
        "tone": "control",
        "label": true,
        "labelOffset": [
          0,
          44
        ]
      },
      {
        "from": "os",
        "to": "app",
        "tone": "control",
        "label": true,
        "labelOffset": [
          0,
          44
        ]
      },
      {
        "from": "signer",
        "to": "boot",
        "tone": "crypto",
        "dashed": true,
        "fromSide": "b",
        "toSide": "t"
      },
      {
        "from": "signer",
        "to": "os",
        "tone": "crypto",
        "dashed": true,
        "fromSide": "b",
        "toSide": "t"
      },
      {
        "from": "signer",
        "to": "app",
        "tone": "crypto",
        "dashed": true,
        "fromSide": "b",
        "toSide": "t"
      },
      {
        "from": "boot",
        "to": "fail",
        "tone": "threat",
        "dashed": true,
        "fromSide": "b",
        "toSide": "t"
      },
      {
        "from": "os",
        "to": "fail",
        "tone": "threat",
        "dashed": true,
        "fromSide": "b",
        "toSide": "t"
      }
    ]
  },
  "dg-10": {
    "type": "matrix",
    "rows": [
      "dss",
      "pts",
      "pin",
      "kmo",
      "sss",
      "p2pe",
      "mpoc",
      "spoc"
    ],
    "cols": [
      "who",
      "covers",
      "assessor",
      "example"
    ],
    "cells": {
      "dss": {
        "who": "text",
        "covers": "text",
        "assessor": "text",
        "example": "text"
      },
      "pts": {
        "who": "text",
        "covers": "text",
        "assessor": "text",
        "example": "text"
      },
      "pin": {
        "who": "text",
        "covers": "text",
        "assessor": "text",
        "example": "text"
      },
      "kmo": {
        "who": "text",
        "covers": "text",
        "assessor": "text",
        "example": "text"
      },
      "sss": {
        "who": "text",
        "covers": "text",
        "assessor": "text",
        "example": "text"
      },
      "p2pe": {
        "who": "text",
        "covers": "text",
        "assessor": "text",
        "example": "text"
      },
      "mpoc": {
        "who": "text",
        "covers": "text",
        "assessor": "text",
        "example": "text"
      },
      "spoc": {
        "who": "text",
        "covers": "text",
        "assessor": "text",
        "example": "text"
      }
    }
  },
  "dg-11": {
    "type": "matrix",
    "rows": [
      "pan",
      "name",
      "expiry",
      "service",
      "track",
      "cvv",
      "pin"
    ],
    "cols": [
      "class",
      "store",
      "rule"
    ],
    "cells": {
      "pan": {
        "class": "text",
        "store": "yes",
        "rule": "text"
      },
      "name": {
        "class": "text",
        "store": "yes",
        "rule": "text"
      },
      "expiry": {
        "class": "text",
        "store": "yes",
        "rule": "text"
      },
      "service": {
        "class": "text",
        "store": "yes",
        "rule": "text"
      },
      "track": {
        "class": "text",
        "store": "no",
        "rule": "text"
      },
      "cvv": {
        "class": "text",
        "store": "no",
        "rule": "text"
      },
      "pin": {
        "class": "text",
        "store": "no",
        "rule": "text"
      }
    }
  },
  "an-04": {
    "type": "animation",
    "w": 940,
    "h": 300,
    "mirror": true,
    "nodes": [
      {
        "id": "pinpad",
        "x": 10,
        "y": 40,
        "w": 200,
        "h": 72,
        "tone": "crypto"
      },
      {
        "id": "host",
        "x": 260,
        "y": 40,
        "w": 190,
        "h": 72,
        "tone": "flow"
      },
      {
        "id": "network",
        "x": 500,
        "y": 40,
        "w": 190,
        "h": 72,
        "tone": "flow"
      },
      {
        "id": "hsmi",
        "x": 740,
        "y": 40,
        "w": 190,
        "h": 72,
        "tone": "control"
      },
      {
        "id": "hsma",
        "x": 260,
        "y": 210,
        "w": 190,
        "h": 72,
        "tone": "control"
      }
    ],
    "edges": [
      {
        "from": "pinpad",
        "to": "host",
        "tone": "crypto"
      },
      {
        "from": "host",
        "to": "hsma",
        "tone": "crypto",
        "bi": true,
        "fromSide": "b",
        "toSide": "t"
      },
      {
        "from": "host",
        "to": "network",
        "tone": "crypto"
      },
      {
        "from": "network",
        "to": "hsmi",
        "tone": "crypto"
      }
    ],
    "steps": [
      {
        "nodes": [
          "pinpad"
        ]
      },
      {
        "nodes": [
          "pinpad"
        ]
      },
      {
        "nodes": [
          "pinpad",
          "host"
        ],
        "edges": [
          "pinpad-host"
        ],
        "token": "pinpad-host"
      },
      {
        "nodes": [
          "host",
          "hsma"
        ],
        "edges": [
          "host-hsma"
        ],
        "token": "host-hsma"
      },
      {
        "nodes": [
          "hsma"
        ]
      },
      {
        "nodes": [
          "host",
          "hsma"
        ],
        "edges": [
          "host-hsma"
        ],
        "token": "host-hsma",
        "reverse": true
      },
      {
        "nodes": [
          "host",
          "network"
        ],
        "edges": [
          "host-network"
        ],
        "token": "host-network"
      },
      {
        "nodes": [
          "network",
          "hsmi"
        ],
        "edges": [
          "network-hsmi"
        ],
        "token": "network-hsmi"
      },
      {
        "nodes": [
          "pinpad",
          "hsma",
          "hsmi"
        ]
      }
    ]
  },
  "dg-12": {
    "type": "graph",
    "w": 940,
    "h": 410,
    "mirror": false,
    "groups": [
      {
        "id": "hsm",
        "x": 300,
        "y": 8,
        "w": 340,
        "h": 112,
        "tone": "crypto",
        "solid": true
      }
    ],
    "nodes": [
      {
        "id": "lmk",
        "x": 360,
        "y": 42,
        "w": 220,
        "h": 62,
        "tone": "crypto"
      },
      {
        "id": "kek",
        "x": 60,
        "y": 180,
        "w": 220,
        "h": 64,
        "tone": "control"
      },
      {
        "id": "tmk",
        "x": 360,
        "y": 180,
        "w": 220,
        "h": 64,
        "tone": "control"
      },
      {
        "id": "bdk",
        "x": 660,
        "y": 180,
        "w": 220,
        "h": 64,
        "tone": "control"
      },
      {
        "id": "zpk",
        "x": 60,
        "y": 330,
        "w": 220,
        "h": 64,
        "tone": "flow"
      },
      {
        "id": "mak",
        "x": 300,
        "y": 330,
        "w": 160,
        "h": 64,
        "tone": "flow"
      },
      {
        "id": "dek",
        "x": 480,
        "y": 330,
        "w": 160,
        "h": 64,
        "tone": "flow"
      },
      {
        "id": "tk",
        "x": 660,
        "y": 330,
        "w": 220,
        "h": 64,
        "tone": "flow"
      }
    ],
    "edges": [
      {
        "from": "lmk",
        "to": "kek",
        "tone": "crypto",
        "fromSide": "b",
        "toSide": "t",
        "via": [
          [
            470,
            150
          ],
          [
            170,
            150
          ]
        ]
      },
      {
        "from": "lmk",
        "to": "tmk",
        "tone": "crypto",
        "fromSide": "b",
        "toSide": "t"
      },
      {
        "from": "lmk",
        "to": "bdk",
        "tone": "crypto",
        "fromSide": "b",
        "toSide": "t",
        "via": [
          [
            470,
            150
          ],
          [
            770,
            150
          ]
        ]
      },
      {
        "from": "kek",
        "to": "zpk",
        "tone": "control",
        "fromSide": "b",
        "toSide": "t"
      },
      {
        "from": "tmk",
        "to": "mak",
        "tone": "control",
        "fromSide": "b",
        "toSide": "t",
        "via": [
          [
            470,
            290
          ],
          [
            380,
            290
          ]
        ]
      },
      {
        "from": "tmk",
        "to": "dek",
        "tone": "control",
        "fromSide": "b",
        "toSide": "t",
        "via": [
          [
            470,
            290
          ],
          [
            560,
            290
          ]
        ]
      },
      {
        "from": "bdk",
        "to": "tk",
        "tone": "control",
        "dashed": true,
        "fromSide": "b",
        "toSide": "t",
        "label": true,
        "labelOffset": [
          52,
          0
        ]
      }
    ]
  },
  "dg-13": {
    "type": "graph",
    "w": 940,
    "h": 380,
    "mirror": true,
    "groups": [
      {
        "id": "hsm",
        "x": 10,
        "y": 20,
        "w": 250,
        "h": 340,
        "tone": "crypto"
      },
      {
        "id": "device",
        "x": 680,
        "y": 20,
        "w": 250,
        "h": 340,
        "tone": "neutral"
      }
    ],
    "nodes": [
      {
        "id": "bdk",
        "x": 25,
        "y": 70,
        "w": 220,
        "h": 64,
        "tone": "crypto"
      },
      {
        "id": "hderive",
        "x": 25,
        "y": 270,
        "w": 220,
        "h": 70,
        "tone": "control"
      },
      {
        "id": "ik",
        "x": 370,
        "y": 70,
        "w": 200,
        "h": 64,
        "tone": "crypto"
      },
      {
        "id": "future",
        "x": 695,
        "y": 70,
        "w": 220,
        "h": 64,
        "tone": "crypto"
      },
      {
        "id": "txkey",
        "x": 695,
        "y": 170,
        "w": 220,
        "h": 64,
        "tone": "flow"
      },
      {
        "id": "ksn",
        "x": 695,
        "y": 270,
        "w": 220,
        "h": 70,
        "tone": "neutral"
      }
    ],
    "edges": [
      {
        "from": "bdk",
        "to": "ik",
        "tone": "crypto",
        "label": true,
        "labelOffset": [
          0,
          -18
        ]
      },
      {
        "from": "ik",
        "to": "future",
        "tone": "crypto",
        "label": true,
        "labelOffset": [
          0,
          -18
        ]
      },
      {
        "from": "future",
        "to": "txkey",
        "tone": "flow",
        "fromSide": "b",
        "toSide": "t"
      },
      {
        "from": "bdk",
        "to": "hderive",
        "tone": "crypto",
        "fromSide": "b",
        "toSide": "t"
      },
      {
        "from": "ksn",
        "to": "hderive",
        "tone": "neutral",
        "dashed": true,
        "label": true,
        "labelOffset": [
          0,
          -16
        ]
      }
    ]
  },
  "dg-14": {
    "type": "graph",
    "w": 940,
    "h": 380,
    "mirror": false,
    "groups": [
      {
        "id": "zone",
        "x": 330,
        "y": 14,
        "w": 600,
        "h": 356,
        "tone": "control"
      }
    ],
    "nodes": [
      {
        "id": "apps",
        "x": 10,
        "y": 150,
        "w": 260,
        "h": 80,
        "tone": "flow"
      },
      {
        "id": "hsm1",
        "x": 370,
        "y": 60,
        "w": 240,
        "h": 80,
        "tone": "crypto"
      },
      {
        "id": "hsm2",
        "x": 370,
        "y": 250,
        "w": 240,
        "h": 80,
        "tone": "crypto"
      },
      {
        "id": "mgmt",
        "x": 670,
        "y": 60,
        "w": 240,
        "h": 80,
        "tone": "neutral"
      },
      {
        "id": "logs",
        "x": 670,
        "y": 250,
        "w": 240,
        "h": 80,
        "tone": "neutral"
      }
    ],
    "edges": [
      {
        "from": "apps",
        "to": "hsm1",
        "tone": "flow",
        "label": true,
        "labelOffset": [
          0,
          -14
        ]
      },
      {
        "from": "apps",
        "to": "hsm2",
        "tone": "flow"
      },
      {
        "from": "hsm1",
        "to": "hsm2",
        "tone": "crypto",
        "dashed": true,
        "bi": true,
        "fromSide": "b",
        "toSide": "t"
      },
      {
        "from": "mgmt",
        "to": "hsm1",
        "tone": "neutral",
        "fromSide": "l",
        "toSide": "r"
      },
      {
        "from": "hsm2",
        "to": "logs",
        "tone": "neutral",
        "dashed": true,
        "fromSide": "r",
        "toSide": "l"
      },
      {
        "from": "hsm1",
        "to": "logs",
        "tone": "neutral",
        "dashed": true,
        "fromSide": "r",
        "toSide": "l",
        "via": [
          [
            640,
            100
          ],
          [
            640,
            290
          ]
        ]
      }
    ]
  },
  "dg-15": {
    "type": "matrix",
    "rows": [
      "protects",
      "when",
      "where",
      "scope",
      "keys",
      "limits",
      "ref"
    ],
    "cols": [
      "p2pe",
      "token",
      "network"
    ],
    "cells": {
      "protects": {
        "p2pe": "text",
        "token": "text",
        "network": "text"
      },
      "when": {
        "p2pe": "text",
        "token": "text",
        "network": "text"
      },
      "where": {
        "p2pe": "text",
        "token": "text",
        "network": "text"
      },
      "scope": {
        "p2pe": "text",
        "token": "text",
        "network": "text"
      },
      "keys": {
        "p2pe": "text",
        "token": "text",
        "network": "text"
      },
      "limits": {
        "p2pe": "text",
        "token": "text",
        "network": "text"
      },
      "ref": {
        "p2pe": "text",
        "token": "text",
        "network": "text"
      }
    }
  },
  "an-05": {
    "type": "animation",
    "w": 940,
    "h": 300,
    "mirror": true,
    "nodes": [
      {
        "id": "terminal",
        "x": 10,
        "y": 40,
        "w": 250,
        "h": 80,
        "tone": "crypto"
      },
      {
        "id": "ksn",
        "x": 10,
        "y": 210,
        "w": 250,
        "h": 70,
        "tone": "neutral"
      },
      {
        "id": "key",
        "x": 340,
        "y": 40,
        "w": 240,
        "h": 80,
        "tone": "flow"
      },
      {
        "id": "erased",
        "x": 340,
        "y": 210,
        "w": 240,
        "h": 70,
        "tone": "neutral"
      },
      {
        "id": "host",
        "x": 680,
        "y": 40,
        "w": 250,
        "h": 80,
        "tone": "control"
      }
    ],
    "edges": [
      {
        "from": "ksn",
        "to": "terminal",
        "tone": "neutral",
        "fromSide": "t",
        "toSide": "b"
      },
      {
        "from": "terminal",
        "to": "key",
        "tone": "crypto"
      },
      {
        "from": "key",
        "to": "host",
        "tone": "crypto"
      },
      {
        "from": "key",
        "to": "erased",
        "tone": "neutral",
        "dashed": true,
        "fromSide": "b",
        "toSide": "t"
      }
    ],
    "steps": [
      {
        "nodes": [
          "terminal"
        ]
      },
      {
        "nodes": [
          "terminal",
          "ksn"
        ],
        "edges": [
          "ksn-terminal"
        ],
        "token": "ksn-terminal"
      },
      {
        "nodes": [
          "terminal",
          "key"
        ],
        "edges": [
          "terminal-key"
        ],
        "token": "terminal-key"
      },
      {
        "nodes": [
          "key",
          "host"
        ],
        "edges": [
          "key-host"
        ],
        "token": "key-host"
      },
      {
        "nodes": [
          "host"
        ]
      },
      {
        "nodes": [
          "key",
          "erased"
        ],
        "edges": [
          "key-erased"
        ],
        "token": "key-erased"
      },
      {
        "nodes": [
          "ksn",
          "terminal",
          "key"
        ],
        "edges": [
          "ksn-terminal",
          "terminal-key"
        ],
        "token": "terminal-key"
      },
      {
        "nodes": [
          "ksn"
        ],
        "tone": "threat"
      },
      {
        "nodes": [
          "terminal",
          "ksn",
          "key",
          "host"
        ]
      }
    ]
  },
  "dg-16": {
    "type": "graph",
    "w": 940,
    "h": 400,
    "mirror": false,
    "groups": [
      {
        "id": "merchant",
        "x": 10,
        "y": 14,
        "w": 250,
        "h": 376,
        "tone": "neutral"
      },
      {
        "id": "cde",
        "x": 290,
        "y": 14,
        "w": 640,
        "h": 262,
        "tone": "control"
      }
    ],
    "nodes": [
      {
        "id": "terminals",
        "x": 30,
        "y": 50,
        "w": 210,
        "h": 70,
        "tone": "flow"
      },
      {
        "id": "guest",
        "x": 30,
        "y": 300,
        "w": 210,
        "h": 70,
        "tone": "neutral"
      },
      {
        "id": "host",
        "x": 320,
        "y": 50,
        "w": 180,
        "h": 70,
        "tone": "flow"
      },
      {
        "id": "switch",
        "x": 560,
        "y": 50,
        "w": 170,
        "h": 70,
        "tone": "flow"
      },
      {
        "id": "hsm",
        "x": 320,
        "y": 170,
        "w": 180,
        "h": 70,
        "tone": "crypto"
      },
      {
        "id": "tms",
        "x": 560,
        "y": 170,
        "w": 170,
        "h": 70,
        "tone": "control"
      },
      {
        "id": "siem",
        "x": 770,
        "y": 110,
        "w": 145,
        "h": 70,
        "tone": "neutral"
      },
      {
        "id": "corp",
        "x": 320,
        "y": 312,
        "w": 180,
        "h": 64,
        "tone": "neutral"
      },
      {
        "id": "jump",
        "x": 560,
        "y": 312,
        "w": 170,
        "h": 64,
        "tone": "control"
      },
      {
        "id": "vendor",
        "x": 770,
        "y": 312,
        "w": 145,
        "h": 64,
        "tone": "risk"
      }
    ],
    "edges": [
      {
        "from": "terminals",
        "to": "host",
        "tone": "crypto",
        "label": true,
        "labelOffset": [
          0,
          -14
        ]
      },
      {
        "from": "terminals",
        "to": "tms",
        "tone": "crypto",
        "fromSide": "b",
        "toSide": "l",
        "via": [
          [
            135,
            258
          ],
          [
            540,
            258
          ],
          [
            540,
            205
          ]
        ]
      },
      {
        "from": "host",
        "to": "switch",
        "tone": "flow"
      },
      {
        "from": "host",
        "to": "hsm",
        "tone": "crypto",
        "bi": true,
        "fromSide": "b",
        "toSide": "t"
      },
      {
        "from": "tms",
        "to": "siem",
        "tone": "neutral",
        "dashed": true,
        "fromSide": "r",
        "toSide": "b",
        "via": [
          [
            842,
            205
          ]
        ]
      },
      {
        "from": "switch",
        "to": "siem",
        "tone": "neutral",
        "dashed": true,
        "fromSide": "r",
        "toSide": "t",
        "via": [
          [
            842,
            85
          ]
        ]
      },
      {
        "from": "corp",
        "to": "jump",
        "tone": "neutral"
      },
      {
        "from": "vendor",
        "to": "jump",
        "tone": "neutral",
        "fromSide": "l",
        "toSide": "r"
      },
      {
        "from": "jump",
        "to": "tms",
        "tone": "control",
        "fromSide": "t",
        "toSide": "b",
        "label": true,
        "labelOffset": [
          30,
          0
        ]
      }
    ]
  },
  "dg-17": {
    "type": "graph",
    "w": 940,
    "h": 360,
    "mirror": true,
    "nodes": [
      {
        "id": "procure",
        "x": 10,
        "y": 40,
        "w": 200,
        "h": 70,
        "tone": "neutral"
      },
      {
        "id": "inject",
        "x": 250,
        "y": 40,
        "w": 200,
        "h": 70,
        "tone": "crypto"
      },
      {
        "id": "register",
        "x": 490,
        "y": 40,
        "w": 200,
        "h": 70,
        "tone": "control"
      },
      {
        "id": "deploy",
        "x": 730,
        "y": 40,
        "w": 200,
        "h": 70,
        "tone": "flow"
      },
      {
        "id": "operate",
        "x": 730,
        "y": 210,
        "w": 200,
        "h": 80,
        "tone": "control"
      },
      {
        "id": "maintain",
        "x": 400,
        "y": 210,
        "w": 200,
        "h": 80,
        "tone": "risk"
      },
      {
        "id": "decommission",
        "x": 10,
        "y": 210,
        "w": 200,
        "h": 80,
        "tone": "threat"
      }
    ],
    "edges": [
      {
        "from": "procure",
        "to": "inject",
        "tone": "neutral"
      },
      {
        "from": "inject",
        "to": "register",
        "tone": "neutral"
      },
      {
        "from": "register",
        "to": "deploy",
        "tone": "neutral"
      },
      {
        "from": "deploy",
        "to": "operate",
        "tone": "neutral",
        "fromSide": "b",
        "toSide": "t"
      },
      {
        "from": "operate",
        "to": "maintain",
        "tone": "risk",
        "bi": true,
        "fromSide": "l",
        "toSide": "r"
      },
      {
        "from": "operate",
        "to": "decommission",
        "tone": "threat",
        "dashed": true,
        "fromSide": "b",
        "toSide": "b",
        "via": [
          [
            830,
            330
          ],
          [
            110,
            330
          ]
        ]
      }
    ]
  },
  "an-06": {
    "type": "animation",
    "w": 940,
    "h": 300,
    "mirror": true,
    "nodes": [
      {
        "id": "vendor",
        "x": 10,
        "y": 40,
        "w": 200,
        "h": 76,
        "tone": "crypto"
      },
      {
        "id": "tms",
        "x": 270,
        "y": 40,
        "w": 200,
        "h": 76,
        "tone": "control"
      },
      {
        "id": "terminal",
        "x": 530,
        "y": 40,
        "w": 200,
        "h": 76,
        "tone": "flow"
      },
      {
        "id": "ok",
        "x": 790,
        "y": 14,
        "w": 140,
        "h": 56,
        "tone": "control"
      },
      {
        "id": "reject",
        "x": 790,
        "y": 96,
        "w": 140,
        "h": 70,
        "tone": "threat"
      },
      {
        "id": "attacker",
        "x": 270,
        "y": 210,
        "w": 200,
        "h": 76,
        "tone": "threat",
        "shape": "pill"
      }
    ],
    "edges": [
      {
        "from": "vendor",
        "to": "tms",
        "tone": "crypto"
      },
      {
        "from": "tms",
        "to": "terminal",
        "tone": "flow"
      },
      {
        "from": "terminal",
        "to": "ok",
        "tone": "control"
      },
      {
        "from": "terminal",
        "to": "reject",
        "tone": "threat"
      },
      {
        "from": "attacker",
        "to": "tms",
        "tone": "threat",
        "fromSide": "t",
        "toSide": "b"
      }
    ],
    "steps": [
      {
        "nodes": [
          "vendor"
        ]
      },
      {
        "nodes": [
          "vendor",
          "tms"
        ],
        "edges": [
          "vendor-tms"
        ],
        "token": "vendor-tms"
      },
      {
        "nodes": [
          "tms",
          "terminal"
        ],
        "edges": [
          "tms-terminal"
        ],
        "token": "tms-terminal"
      },
      {
        "nodes": [
          "terminal"
        ]
      },
      {
        "nodes": [
          "terminal",
          "ok"
        ],
        "edges": [
          "terminal-ok"
        ],
        "token": "terminal-ok"
      },
      {
        "nodes": [
          "attacker",
          "tms"
        ],
        "edges": [
          "attacker-tms"
        ],
        "token": "attacker-tms",
        "tone": "threat"
      },
      {
        "nodes": [
          "tms",
          "terminal"
        ],
        "edges": [
          "tms-terminal"
        ],
        "token": "tms-terminal",
        "tone": "threat"
      },
      {
        "nodes": [
          "terminal",
          "reject"
        ],
        "edges": [
          "terminal-reject"
        ],
        "token": "terminal-reject",
        "tone": "threat"
      },
      {
        "nodes": [
          "vendor",
          "tms",
          "terminal",
          "ok",
          "reject",
          "attacker"
        ]
      }
    ]
  },
  "dg-18": {
    "type": "graph",
    "w": 940,
    "h": 360,
    "mirror": true,
    "nodes": [
      {
        "id": "txn",
        "x": 10,
        "y": 140,
        "w": 190,
        "h": 80,
        "tone": "flow"
      },
      {
        "id": "rules",
        "x": 270,
        "y": 40,
        "w": 190,
        "h": 70,
        "tone": "control"
      },
      {
        "id": "model",
        "x": 270,
        "y": 250,
        "w": 190,
        "h": 70,
        "tone": "accent"
      },
      {
        "id": "decision",
        "x": 530,
        "y": 140,
        "w": 200,
        "h": 80,
        "tone": "risk"
      },
      {
        "id": "analyst",
        "x": 780,
        "y": 40,
        "w": 150,
        "h": 70,
        "tone": "neutral"
      },
      {
        "id": "action",
        "x": 780,
        "y": 250,
        "w": 150,
        "h": 70,
        "tone": "threat"
      }
    ],
    "edges": [
      {
        "from": "txn",
        "to": "rules",
        "tone": "flow"
      },
      {
        "from": "txn",
        "to": "model",
        "tone": "flow"
      },
      {
        "from": "rules",
        "to": "decision",
        "tone": "control"
      },
      {
        "from": "model",
        "to": "decision",
        "tone": "accent"
      },
      {
        "from": "decision",
        "to": "analyst",
        "tone": "neutral"
      },
      {
        "from": "decision",
        "to": "action",
        "tone": "threat"
      },
      {
        "from": "analyst",
        "to": "rules",
        "tone": "neutral",
        "dashed": true,
        "fromSide": "t",
        "toSide": "t",
        "via": [
          [
            855,
            16
          ],
          [
            365,
            16
          ]
        ],
        "label": true,
        "labelOffset": [
          0,
          -10
        ]
      }
    ]
  },
  "dg-19": {
    "type": "heatmap",
    "size": 5,
    "points": [
      {
        "id": "theft",
        "l": 4,
        "i": 2
      },
      {
        "id": "sharedpw",
        "l": 4,
        "i": 4
      },
      {
        "id": "tmsacct",
        "l": 2,
        "i": 5
      },
      {
        "id": "cert",
        "l": 3,
        "i": 3
      },
      {
        "id": "bdk",
        "l": 1,
        "i": 5
      }
    ]
  },
  "dg-20": {
    "type": "graph",
    "w": 940,
    "h": 430,
    "mirror": true,
    "nodes": [
      {
        "id": "detect",
        "x": 10,
        "y": 30,
        "w": 170,
        "h": 64,
        "tone": "neutral"
      },
      {
        "id": "triage",
        "x": 225,
        "y": 18,
        "w": 180,
        "h": 88,
        "tone": "risk",
        "shape": "diamond"
      },
      {
        "id": "contain",
        "x": 455,
        "y": 30,
        "w": 200,
        "h": 64,
        "tone": "threat"
      },
      {
        "id": "evidence",
        "x": 705,
        "y": 30,
        "w": 225,
        "h": 64,
        "tone": "control"
      },
      {
        "id": "close",
        "x": 230,
        "y": 178,
        "w": 170,
        "h": 56,
        "tone": "neutral"
      },
      {
        "id": "carddata",
        "x": 705,
        "y": 150,
        "w": 225,
        "h": 92,
        "tone": "risk",
        "shape": "diamond"
      },
      {
        "id": "notify",
        "x": 430,
        "y": 166,
        "w": 230,
        "h": 76,
        "tone": "risk"
      },
      {
        "id": "prepare",
        "x": 10,
        "y": 310,
        "w": 190,
        "h": 72,
        "tone": "neutral"
      },
      {
        "id": "lessons",
        "x": 250,
        "y": 310,
        "w": 190,
        "h": 72,
        "tone": "accent"
      },
      {
        "id": "recover",
        "x": 705,
        "y": 310,
        "w": 225,
        "h": 72,
        "tone": "control"
      }
    ],
    "edges": [
      {
        "from": "detect",
        "to": "triage",
        "tone": "neutral"
      },
      {
        "from": "triage",
        "to": "contain",
        "tone": "threat",
        "label": true,
        "labelOffset": [
          0,
          -14
        ]
      },
      {
        "from": "triage",
        "to": "close",
        "tone": "neutral",
        "fromSide": "b",
        "toSide": "t",
        "label": true,
        "labelOffset": [
          18,
          0
        ]
      },
      {
        "from": "contain",
        "to": "evidence",
        "tone": "control"
      },
      {
        "from": "evidence",
        "to": "carddata",
        "tone": "control",
        "fromSide": "b",
        "toSide": "t"
      },
      {
        "from": "carddata",
        "to": "notify",
        "tone": "risk",
        "fromSide": "l",
        "toSide": "r",
        "label": true,
        "labelOffset": [
          0,
          -14
        ]
      },
      {
        "from": "carddata",
        "to": "recover",
        "tone": "control",
        "fromSide": "b",
        "toSide": "t",
        "label": true,
        "labelOffset": [
          18,
          0
        ]
      },
      {
        "from": "notify",
        "to": "recover",
        "tone": "control",
        "fromSide": "b",
        "toSide": "l",
        "via": [
          [
            545,
            346
          ]
        ]
      },
      {
        "from": "recover",
        "to": "lessons",
        "tone": "accent",
        "fromSide": "b",
        "toSide": "b",
        "via": [
          [
            817,
            412
          ],
          [
            345,
            412
          ]
        ]
      },
      {
        "from": "lessons",
        "to": "prepare",
        "tone": "accent",
        "fromSide": "l",
        "toSide": "r"
      },
      {
        "from": "prepare",
        "to": "detect",
        "tone": "neutral",
        "dashed": true,
        "fromSide": "t",
        "toSide": "b",
        "label": true,
        "labelOffset": [
          24,
          0
        ]
      }
    ]
  },
  "an-07": {
    "type": "animation",
    "diagram": "dg-20",
    "steps": [
      {
        "nodes": [
          "detect"
        ]
      },
      {
        "nodes": [
          "detect",
          "triage"
        ],
        "edges": [
          "detect-triage"
        ],
        "token": "detect-triage"
      },
      {
        "nodes": [
          "triage",
          "contain"
        ],
        "edges": [
          "triage-contain"
        ],
        "token": "triage-contain",
        "tone": "threat"
      },
      {
        "nodes": [
          "contain",
          "evidence"
        ],
        "edges": [
          "contain-evidence"
        ],
        "token": "contain-evidence"
      },
      {
        "nodes": [
          "evidence",
          "carddata"
        ],
        "edges": [
          "evidence-carddata"
        ],
        "token": "evidence-carddata"
      },
      {
        "nodes": [
          "carddata",
          "notify"
        ],
        "edges": [
          "carddata-notify"
        ],
        "token": "carddata-notify"
      },
      {
        "nodes": [
          "notify",
          "recover"
        ],
        "edges": [
          "notify-recover"
        ],
        "token": "notify-recover"
      },
      {
        "nodes": [
          "recover",
          "lessons"
        ],
        "edges": [
          "recover-lessons"
        ],
        "token": "recover-lessons"
      },
      {
        "nodes": [
          "lessons",
          "prepare",
          "detect"
        ],
        "edges": [
          "lessons-prepare",
          "prepare-detect"
        ],
        "token": "prepare-detect"
      }
    ]
  },
  "dg-21": {
    "type": "matrix",
    "rows": [
      "skimming",
      "ramscraping",
      "tmsupdate",
      "mitm",
      "switch",
      "vendor",
      "keys",
      "fallback"
    ],
    "cols": [
      "p2pe",
      "signing",
      "mtls",
      "segmentation",
      "mfa",
      "keymgmt",
      "monitoring",
      "inspection"
    ],
    "cells": {
      "skimming": {
        "monitoring": "partial",
        "inspection": "yes"
      },
      "ramscraping": {
        "p2pe": "yes",
        "segmentation": "partial",
        "mfa": "partial",
        "monitoring": "partial"
      },
      "tmsupdate": {
        "signing": "yes",
        "mtls": "partial",
        "mfa": "yes",
        "monitoring": "partial"
      },
      "mitm": {
        "p2pe": "partial",
        "mtls": "yes",
        "segmentation": "partial"
      },
      "switch": {
        "segmentation": "partial",
        "mfa": "partial",
        "monitoring": "yes"
      },
      "vendor": {
        "segmentation": "yes",
        "mfa": "yes",
        "monitoring": "partial"
      },
      "keys": {
        "keymgmt": "yes",
        "monitoring": "partial"
      },
      "fallback": {
        "monitoring": "yes",
        "inspection": "partial"
      }
    }
  },
  "dg-22": {
    "type": "graph",
    "w": 940,
    "h": 340,
    "mirror": true,
    "nodes": [
      {
        "id": "holder",
        "x": 10,
        "y": 40,
        "w": 200,
        "h": 70,
        "tone": "neutral"
      },
      {
        "id": "issuer",
        "x": 250,
        "y": 40,
        "w": 200,
        "h": 70,
        "tone": "flow"
      },
      {
        "id": "network",
        "x": 490,
        "y": 40,
        "w": 200,
        "h": 70,
        "tone": "flow"
      },
      {
        "id": "acquirer",
        "x": 730,
        "y": 40,
        "w": 200,
        "h": 70,
        "tone": "flow"
      },
      {
        "id": "merchant",
        "x": 730,
        "y": 190,
        "w": 200,
        "h": 76,
        "tone": "risk"
      },
      {
        "id": "decide",
        "x": 480,
        "y": 178,
        "w": 210,
        "h": 100,
        "tone": "risk",
        "shape": "diamond"
      },
      {
        "id": "win",
        "x": 220,
        "y": 150,
        "w": 210,
        "h": 64,
        "tone": "control"
      },
      {
        "id": "lose",
        "x": 220,
        "y": 250,
        "w": 210,
        "h": 76,
        "tone": "threat"
      }
    ],
    "edges": [
      {
        "from": "holder",
        "to": "issuer",
        "tone": "neutral"
      },
      {
        "from": "issuer",
        "to": "network",
        "tone": "flow"
      },
      {
        "from": "network",
        "to": "acquirer",
        "tone": "flow"
      },
      {
        "from": "acquirer",
        "to": "merchant",
        "tone": "risk",
        "fromSide": "b",
        "toSide": "t"
      },
      {
        "from": "merchant",
        "to": "decide",
        "tone": "risk",
        "fromSide": "l",
        "toSide": "r"
      },
      {
        "from": "decide",
        "to": "win",
        "tone": "control",
        "fromSide": "l",
        "toSide": "r",
        "label": true,
        "labelOffset": [
          0,
          -12
        ]
      },
      {
        "from": "decide",
        "to": "lose",
        "tone": "threat",
        "fromSide": "b",
        "toSide": "r",
        "via": [
          [
            585,
            288
          ]
        ],
        "label": true,
        "labelOffset": [
          0,
          -12
        ]
      }
    ]
  },
  "dg-23": {
    "type": "graph",
    "w": 940,
    "h": 550,
    "mirror": true,
    "nodes": [
      {
        "id": "tx",
        "x": 10,
        "y": 190,
        "w": 180,
        "h": 64,
        "tone": "neutral"
      },
      {
        "id": "floor",
        "x": 215,
        "y": 170,
        "w": 210,
        "h": 108,
        "tone": "risk",
        "shape": "diamond"
      },
      {
        "id": "offline",
        "x": 455,
        "y": 40,
        "w": 220,
        "h": 70,
        "tone": "control"
      },
      {
        "id": "online",
        "x": 455,
        "y": 330,
        "w": 220,
        "h": 70,
        "tone": "flow"
      },
      {
        "id": "issuer",
        "x": 705,
        "y": 310,
        "w": 220,
        "h": 110,
        "tone": "risk",
        "shape": "diamond"
      },
      {
        "id": "decision",
        "x": 705,
        "y": 160,
        "w": 220,
        "h": 70,
        "tone": "control"
      },
      {
        "id": "standin",
        "x": 705,
        "y": 460,
        "w": 220,
        "h": 72,
        "tone": "risk"
      }
    ],
    "edges": [
      {
        "from": "tx",
        "to": "floor",
        "tone": "neutral"
      },
      {
        "from": "floor",
        "to": "offline",
        "tone": "control",
        "fromSide": "t",
        "toSide": "l",
        "via": [
          [
            320,
            75
          ]
        ],
        "label": true,
        "labelOffset": [
          -18,
          0
        ]
      },
      {
        "from": "floor",
        "to": "online",
        "tone": "flow",
        "fromSide": "b",
        "toSide": "l",
        "via": [
          [
            320,
            365
          ]
        ],
        "label": true,
        "labelOffset": [
          -18,
          0
        ]
      },
      {
        "from": "online",
        "to": "issuer",
        "tone": "flow"
      },
      {
        "from": "issuer",
        "to": "decision",
        "tone": "control",
        "fromSide": "t",
        "toSide": "b",
        "label": true,
        "labelOffset": [
          18,
          0
        ]
      },
      {
        "from": "issuer",
        "to": "standin",
        "tone": "risk",
        "fromSide": "b",
        "toSide": "t",
        "label": true,
        "labelOffset": [
          18,
          0
        ]
      }
    ]
  },
  "dg-24": {
    "type": "graph",
    "w": 940,
    "h": 300,
    "mirror": true,
    "nodes": [
      {
        "id": "threat",
        "x": 10,
        "y": 40,
        "w": 175,
        "h": 80,
        "tone": "threat"
      },
      {
        "id": "vuln",
        "x": 265,
        "y": 40,
        "w": 175,
        "h": 80,
        "tone": "risk"
      },
      {
        "id": "asset",
        "x": 520,
        "y": 40,
        "w": 175,
        "h": 80,
        "tone": "flow"
      },
      {
        "id": "risk",
        "x": 755,
        "y": 40,
        "w": 175,
        "h": 80,
        "tone": "accent"
      },
      {
        "id": "control",
        "x": 370,
        "y": 200,
        "w": 220,
        "h": 76,
        "tone": "control"
      }
    ],
    "edges": [
      {
        "from": "threat",
        "to": "vuln",
        "tone": "threat",
        "label": true,
        "labelOffset": [
          0,
          -14
        ]
      },
      {
        "from": "vuln",
        "to": "asset",
        "tone": "risk",
        "label": true,
        "labelOffset": [
          0,
          -14
        ]
      },
      {
        "from": "asset",
        "to": "risk",
        "tone": "accent",
        "label": true,
        "labelOffset": [
          0,
          -14
        ]
      },
      {
        "from": "control",
        "to": "vuln",
        "tone": "control",
        "dashed": true,
        "fromSide": "l",
        "toSide": "b",
        "via": [
          [
            352,
            238
          ]
        ],
        "label": true,
        "labelOffset": [
          0,
          14
        ]
      },
      {
        "from": "control",
        "to": "risk",
        "tone": "control",
        "dashed": true,
        "fromSide": "r",
        "toSide": "b",
        "via": [
          [
            842,
            238
          ]
        ],
        "label": true,
        "labelOffset": [
          0,
          14
        ]
      }
    ]
  },
  "dg-25": {
    "type": "matrix",
    "rows": [
      "S",
      "T",
      "R",
      "I",
      "D",
      "E"
    ],
    "cols": [
      "property",
      "example",
      "control"
    ],
    "cells": {
      "S": {
        "property": "text",
        "example": "text",
        "control": "text"
      },
      "T": {
        "property": "text",
        "example": "text",
        "control": "text"
      },
      "R": {
        "property": "text",
        "example": "text",
        "control": "text"
      },
      "I": {
        "property": "text",
        "example": "text",
        "control": "text"
      },
      "D": {
        "property": "text",
        "example": "text",
        "control": "text"
      },
      "E": {
        "property": "text",
        "example": "text",
        "control": "text"
      }
    }
  },
  "dg-26": {
    "type": "matrix",
    "rows": [
      "purpose",
      "keys",
      "speed",
      "examples",
      "use"
    ],
    "cols": [
      "sym",
      "asym",
      "hash",
      "mac"
    ],
    "cells": {
      "purpose": {
        "sym": "text",
        "asym": "text",
        "hash": "text",
        "mac": "text"
      },
      "keys": {
        "sym": "text",
        "asym": "text",
        "hash": "text",
        "mac": "text"
      },
      "speed": {
        "sym": "text",
        "asym": "text",
        "hash": "text",
        "mac": "text"
      },
      "examples": {
        "sym": "text",
        "asym": "text",
        "hash": "text",
        "mac": "text"
      },
      "use": {
        "sym": "text",
        "asym": "text",
        "hash": "text",
        "mac": "text"
      }
    }
  },
  "dg-27": {
    "type": "graph",
    "w": 940,
    "h": 380,
    "mirror": true,
    "nodes": [
      {
        "id": "generate",
        "x": 10,
        "y": 40,
        "w": 200,
        "h": 76,
        "tone": "crypto"
      },
      {
        "id": "distribute",
        "x": 250,
        "y": 40,
        "w": 200,
        "h": 76,
        "tone": "crypto"
      },
      {
        "id": "load",
        "x": 490,
        "y": 40,
        "w": 200,
        "h": 76,
        "tone": "crypto"
      },
      {
        "id": "use",
        "x": 730,
        "y": 40,
        "w": 200,
        "h": 76,
        "tone": "flow"
      },
      {
        "id": "rotate",
        "x": 730,
        "y": 200,
        "w": 200,
        "h": 76,
        "tone": "risk"
      },
      {
        "id": "destroy",
        "x": 370,
        "y": 200,
        "w": 220,
        "h": 76,
        "tone": "threat"
      }
    ],
    "edges": [
      {
        "from": "generate",
        "to": "distribute",
        "tone": "crypto"
      },
      {
        "from": "distribute",
        "to": "load",
        "tone": "crypto"
      },
      {
        "from": "load",
        "to": "use",
        "tone": "crypto"
      },
      {
        "from": "use",
        "to": "rotate",
        "tone": "risk",
        "fromSide": "b",
        "toSide": "t"
      },
      {
        "from": "rotate",
        "to": "destroy",
        "tone": "threat",
        "fromSide": "l",
        "toSide": "r",
        "label": true,
        "labelOffset": [
          0,
          -14
        ]
      },
      {
        "from": "rotate",
        "to": "generate",
        "tone": "crypto",
        "dashed": true,
        "fromSide": "b",
        "toSide": "b",
        "via": [
          [
            830,
            340
          ],
          [
            110,
            340
          ]
        ],
        "label": true,
        "labelOffset": [
          0,
          -12
        ]
      }
    ]
  },
  "dg-28": {
    "type": "graph",
    "w": 940,
    "h": 300,
    "mirror": true,
    "groups": [
      {
        "id": "merchant",
        "x": 140,
        "y": 14,
        "w": 480,
        "h": 270,
        "tone": "neutral"
      },
      {
        "id": "provider",
        "x": 640,
        "y": 14,
        "w": 290,
        "h": 140,
        "tone": "control"
      }
    ],
    "nodes": [
      {
        "id": "card",
        "x": 10,
        "y": 130,
        "w": 110,
        "h": 56,
        "tone": "neutral",
        "shape": "pill"
      },
      {
        "id": "terminal",
        "x": 160,
        "y": 110,
        "w": 180,
        "h": 96,
        "tone": "crypto"
      },
      {
        "id": "network",
        "x": 420,
        "y": 110,
        "w": 185,
        "h": 96,
        "tone": "neutral"
      },
      {
        "id": "decrypt",
        "x": 660,
        "y": 54,
        "w": 250,
        "h": 84,
        "tone": "control"
      },
      {
        "id": "processor",
        "x": 660,
        "y": 200,
        "w": 250,
        "h": 70,
        "tone": "flow"
      }
    ],
    "edges": [
      {
        "from": "card",
        "to": "terminal",
        "tone": "neutral"
      },
      {
        "from": "terminal",
        "to": "network",
        "tone": "crypto",
        "label": true,
        "labelOffset": [
          0,
          -14
        ]
      },
      {
        "from": "network",
        "to": "decrypt",
        "tone": "crypto",
        "fromSide": "r",
        "toSide": "l",
        "label": true,
        "labelOffset": [
          0,
          -14
        ]
      },
      {
        "from": "decrypt",
        "to": "processor",
        "tone": "flow",
        "fromSide": "b",
        "toSide": "t"
      }
    ]
  },
  "dg-29": {
    "type": "graph",
    "w": 940,
    "h": 270,
    "mirror": true,
    "nodes": [
      {
        "id": "isolate",
        "x": 10,
        "y": 30,
        "w": 270,
        "h": 76,
        "tone": "threat"
      },
      {
        "id": "seal",
        "x": 335,
        "y": 30,
        "w": 270,
        "h": 76,
        "tone": "risk"
      },
      {
        "id": "log",
        "x": 660,
        "y": 30,
        "w": 270,
        "h": 76,
        "tone": "accent"
      },
      {
        "id": "image",
        "x": 660,
        "y": 170,
        "w": 270,
        "h": 76,
        "tone": "crypto"
      },
      {
        "id": "analyse",
        "x": 335,
        "y": 170,
        "w": 270,
        "h": 76,
        "tone": "flow"
      },
      {
        "id": "report",
        "x": 10,
        "y": 170,
        "w": 270,
        "h": 76,
        "tone": "control"
      }
    ],
    "edges": [
      {
        "from": "isolate",
        "to": "seal",
        "tone": "risk"
      },
      {
        "from": "seal",
        "to": "log",
        "tone": "accent"
      },
      {
        "from": "log",
        "to": "image",
        "tone": "crypto",
        "fromSide": "b",
        "toSide": "t"
      },
      {
        "from": "image",
        "to": "analyse",
        "tone": "flow",
        "fromSide": "l",
        "toSide": "r"
      },
      {
        "from": "analyse",
        "to": "report",
        "tone": "control",
        "fromSide": "l",
        "toSide": "r"
      }
    ]
  },
  "dg-30": {
    "type": "graph",
    "w": 940,
    "h": 330,
    "mirror": true,
    "nodes": [
      {
        "id": "terminal",
        "x": 10,
        "y": 120,
        "w": 210,
        "h": 84,
        "tone": "flow"
      },
      {
        "id": "host",
        "x": 720,
        "y": 120,
        "w": 210,
        "h": 84,
        "tone": "flow"
      },
      {
        "id": "attacker",
        "x": 365,
        "y": 230,
        "w": 210,
        "h": 76,
        "tone": "threat",
        "shape": "pill"
      }
    ],
    "edges": [
      {
        "from": "terminal",
        "to": "host",
        "tone": "control",
        "fromSide": "t",
        "toSide": "t",
        "via": [
          [
            115,
            40
          ],
          [
            825,
            40
          ]
        ],
        "label": true,
        "labelOffset": [
          0,
          -14
        ]
      },
      {
        "from": "terminal",
        "to": "attacker",
        "tone": "threat",
        "dashed": true,
        "fromSide": "b",
        "toSide": "l",
        "via": [
          [
            115,
            268
          ]
        ],
        "label": true,
        "labelOffset": [
          0,
          16
        ]
      },
      {
        "from": "attacker",
        "to": "host",
        "tone": "threat",
        "dashed": true,
        "fromSide": "r",
        "toSide": "b",
        "via": [
          [
            825,
            268
          ]
        ],
        "label": true,
        "labelOffset": [
          0,
          16
        ]
      }
    ]
  }
}
);
