/*@course-data kind=structure id=d1 lang=- */ (window.__CD = window.__CD || []).push(
{
  "day": "d1",
  "band": "foundation",
  "modules": [
    {
      "id": "d1-m1",
      "session": 1,
      "objectives": [
        {
          "n": 1,
          "bloom": "remember",
          "competencies": [
            "C1"
          ]
        },
        {
          "n": 2,
          "bloom": "understand",
          "competencies": [
            "C1"
          ]
        }
      ],
      "blocks": [
        {
          "id": "b1",
          "kind": "intro",
          "min": 10
        },
        {
          "id": "b2",
          "kind": "topics",
          "min": 40
        },
        {
          "id": "b3",
          "kind": "discussion",
          "min": 10
        }
      ],
      "topics": [
        {
          "id": "fintech",
          "level": "core",
          "terms": [
            "psp",
            "softpos",
            "tokenisation"
          ],
          "refs": [
            "R01",
            "R06"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "design",
              "task": {
                "bloom": "analyze",
                "complexity": "medium",
                "min": 25,
                "mode": "team",
                "exampleFictional": true
              }
            },
            {
              "label": "recommended",
              "task": {
                "bloom": "evaluate",
                "complexity": "medium",
                "min": 20,
                "mode": "team",
                "exampleFictional": true
              }
            }
          ]
        },
        {
          "id": "four-party",
          "level": "core",
          "diagrams": [
            "dg-01"
          ],
          "terms": [
            "issuer",
            "acquirer",
            "merchant",
            "scheme",
            "processor",
            "gateway",
            "psp",
            "tms",
            "liability-shift"
          ],
          "refs": [
            "R01",
            "R09"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 12.8",
              "task": {
                "bloom": "apply",
                "complexity": "medium",
                "min": 25,
                "mode": "team",
                "exampleFictional": true
              }
            },
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 12.8.5",
              "task": {
                "bloom": "apply",
                "complexity": "high",
                "min": 30,
                "mode": "team",
                "exampleFictional": true
              }
            },
            {
              "label": "design",
              "task": {
                "bloom": "analyze",
                "complexity": "high",
                "min": 30,
                "mode": "team",
                "exampleFictional": true
              }
            }
          ]
        },
        {
          "id": "cp-cnp",
          "level": "core",
          "terms": [
            "card-present",
            "card-not-present",
            "payment-terminal",
            "fraud"
          ],
          "refs": [
            "R01",
            "R09"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "design",
              "task": {
                "bloom": "understand",
                "complexity": "low",
                "min": 15,
                "mode": "pair",
                "exampleFictional": true
              }
            },
            {
              "label": "recommended",
              "task": {
                "bloom": "analyze",
                "complexity": "medium",
                "min": 20,
                "mode": "team",
                "exampleFictional": true
              }
            }
          ]
        },
        {
          "id": "evolution",
          "level": "app",
          "terms": [
            "contactless",
            "tokenisation",
            "softpos",
            "fallback"
          ],
          "refs": [
            "R06",
            "R09"
          ],
          "recs": [
            {
              "label": "recommended",
              "task": {
                "bloom": "apply",
                "complexity": "low",
                "min": 20,
                "mode": "pair",
                "exampleFictional": true
              }
            },
            {
              "label": "optional",
              "task": {
                "bloom": "evaluate",
                "complexity": "high",
                "min": 25,
                "mode": "team",
                "exampleFictional": true
              }
            }
          ]
        }
      ],
      "diagrams": [
        "dg-01"
      ],
      "animations": [],
      "cases": [],
      "scenarios": [],
      "slides": [
        {
          "layout": "title",
          "key": "s-title"
        },
        {
          "layout": "objectives",
          "key": "s-obj"
        },
        {
          "layout": "agenda",
          "key": "s-agenda"
        },
        {
          "layout": "bullets",
          "key": "s-capstone"
        },
        {
          "layout": "bullets",
          "key": "s-fintech"
        },
        {
          "layout": "diagram",
          "key": "s-dg01",
          "diagram": "dg-01"
        },
        {
          "layout": "bullets",
          "key": "s-roles"
        },
        {
          "layout": "bullets",
          "key": "s-support"
        },
        {
          "layout": "bullets",
          "key": "s-liability"
        },
        {
          "layout": "bullets",
          "key": "s-cpcnp"
        },
        {
          "layout": "bullets",
          "key": "s-world"
        },
        {
          "layout": "discussion",
          "key": "s-discuss",
          "block": "b3"
        },
        {
          "layout": "summary",
          "key": "s-summary"
        }
      ]
    },
    {
      "id": "d1-m2",
      "session": 2,
      "objectives": [
        {
          "n": 1,
          "bloom": "understand",
          "competencies": [
            "C1"
          ]
        },
        {
          "n": 2,
          "bloom": "understand",
          "competencies": [
            "C1"
          ]
        }
      ],
      "blocks": [
        {
          "id": "b1",
          "kind": "topics",
          "min": 50
        },
        {
          "id": "b2",
          "kind": "check",
          "min": 10
        }
      ],
      "topics": [
        {
          "id": "authorisation",
          "level": "core",
          "diagrams": [
            "dg-02",
            "an-01"
          ],
          "terms": [
            "authorisation",
            "pan",
            "pin-block",
            "cryptogram",
            "switch"
          ],
          "refs": [
            "R13",
            "R01"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 3.3.1",
              "task": {
                "bloom": "apply",
                "complexity": "medium",
                "min": 25,
                "mode": "team",
                "exampleFictional": true
              }
            },
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 4.2.1",
              "task": {
                "bloom": "apply",
                "complexity": "medium",
                "min": 20,
                "mode": "pair",
                "exampleFictional": true
              }
            },
            {
              "label": "design",
              "task": {
                "bloom": "apply",
                "complexity": "low",
                "min": 20,
                "mode": "pair",
                "exampleFictional": true
              }
            }
          ]
        },
        {
          "id": "clearing",
          "level": "core",
          "terms": [
            "clearing",
            "settlement",
            "fraud"
          ],
          "refs": [
            "R13",
            "R01"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 3.5.1",
              "task": {
                "bloom": "apply",
                "complexity": "medium",
                "min": 25,
                "mode": "team",
                "exampleFictional": true
              }
            },
            {
              "label": "recommended",
              "task": {
                "bloom": "analyze",
                "complexity": "medium",
                "min": 20,
                "mode": "team",
                "exampleFictional": true
              }
            }
          ],
          "diagrams": [
            "dg-22"
          ]
        },
        {
          "id": "online-offline",
          "level": "core",
          "terms": [
            "authorisation",
            "cryptogram",
            "fraud"
          ],
          "refs": [
            "R09"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "design",
              "task": {
                "bloom": "apply",
                "complexity": "medium",
                "min": 20,
                "mode": "team",
                "exampleFictional": true
              }
            },
            {
              "label": "recommended",
              "task": {
                "bloom": "evaluate",
                "complexity": "medium",
                "min": 20,
                "mode": "pair",
                "exampleFictional": true
              }
            }
          ],
          "diagrams": [
            "dg-23"
          ]
        },
        {
          "id": "infrastructure",
          "level": "app",
          "diagrams": [
            "dg-03"
          ],
          "terms": [
            "gateway",
            "switch",
            "hsm",
            "tms",
            "segmentation"
          ],
          "refs": [
            "R01",
            "R13"
          ],
          "recs": [
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 4.2.1",
              "task": {
                "bloom": "apply",
                "complexity": "low",
                "min": 20,
                "mode": "pair",
                "exampleFictional": true
              }
            },
            {
              "label": "design",
              "task": {
                "bloom": "create",
                "complexity": "high",
                "min": 30,
                "mode": "team",
                "exampleFictional": true
              }
            }
          ]
        }
      ],
      "diagrams": [
        "dg-02",
        "dg-03"
      ],
      "animations": [
        "an-01"
      ],
      "cases": [],
      "scenarios": [],
      "slides": [
        {
          "layout": "title",
          "key": "s-title"
        },
        {
          "layout": "objectives",
          "key": "s-obj"
        },
        {
          "layout": "agenda",
          "key": "s-agenda"
        },
        {
          "layout": "diagram",
          "key": "s-dg02",
          "diagram": "dg-02"
        },
        {
          "layout": "bullets",
          "key": "s-auth",
          "topic": "authorisation"
        },
        {
          "layout": "bullets",
          "key": "s-iso",
          "topic": "authorisation"
        },
        {
          "layout": "diagram",
          "key": "s-an01",
          "diagram": "dg-03"
        },
        {
          "layout": "bullets",
          "key": "s-clear",
          "topic": "clearing"
        },
        {
          "layout": "bullets",
          "key": "s-chargeback",
          "topic": "clearing"
        },
        {
          "layout": "bullets",
          "key": "s-offline",
          "topic": "online-offline"
        },
        {
          "layout": "bullets",
          "key": "s-controls",
          "topic": "infrastructure"
        },
        {
          "layout": "check",
          "key": "s-check",
          "block": "b2"
        },
        {
          "layout": "summary",
          "key": "s-summary"
        }
      ]
    },
    {
      "id": "d1-m3",
      "session": 3,
      "objectives": [
        {
          "n": 1,
          "bloom": "analyze",
          "competencies": [
            "C2"
          ]
        }
      ],
      "blocks": [
        {
          "id": "b1",
          "kind": "topics",
          "min": 50
        },
        {
          "id": "b2",
          "kind": "activity",
          "min": 10
        }
      ],
      "topics": [
        {
          "id": "types",
          "level": "core",
          "diagrams": [
            "dg-05"
          ],
          "terms": [
            "pos",
            "poi",
            "softpos",
            "cots",
            "pts-poi",
            "mpoc"
          ],
          "refs": [
            "R02",
            "R06",
            "R07"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "mandatory",
              "ref": "PCI PIN v3.1, Control Objective 1",
              "task": {
                "bloom": "apply",
                "complexity": "low",
                "min": 15,
                "mode": "pair",
                "exampleFictional": true
              }
            },
            {
              "label": "recommended",
              "task": {
                "bloom": "evaluate",
                "complexity": "medium",
                "min": 20,
                "mode": "team",
                "exampleFictional": true
              }
            },
            {
              "label": "design",
              "task": {
                "bloom": "analyze",
                "complexity": "medium",
                "min": 25,
                "mode": "team",
                "exampleFictional": true
              }
            }
          ]
        },
        {
          "id": "hardware",
          "level": "core",
          "diagrams": [
            "dg-04"
          ],
          "terms": [
            "scd",
            "tampering",
            "sred",
            "pin"
          ],
          "refs": [
            "R02"
          ],
          "recs": [
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 9.5.1",
              "task": {
                "bloom": "apply",
                "complexity": "medium",
                "min": 25,
                "mode": "team",
                "exampleFictional": true
              }
            },
            {
              "label": "recommended",
              "task": {
                "bloom": "apply",
                "complexity": "low",
                "min": 15,
                "mode": "individual",
                "exampleFictional": true
              }
            }
          ]
        },
        {
          "id": "software",
          "level": "core",
          "terms": [
            "firmware",
            "secure-boot",
            "tms",
            "emv"
          ],
          "refs": [
            "R02",
            "R04",
            "R09"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "design",
              "task": {
                "bloom": "evaluate",
                "complexity": "high",
                "min": 30,
                "mode": "team",
                "exampleFictional": true
              }
            },
            {
              "label": "recommended",
              "task": {
                "bloom": "apply",
                "complexity": "medium",
                "min": 20,
                "mode": "team",
                "exampleFictional": true
              }
            },
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 6.3.3",
              "task": {
                "bloom": "apply",
                "complexity": "medium",
                "min": 20,
                "mode": "pair",
                "exampleFictional": true
              }
            }
          ]
        },
        {
          "id": "atm",
          "level": "app",
          "terms": [
            "payment-terminal",
            "malware",
            "skimming"
          ],
          "refs": [
            "R03",
            "R01"
          ],
          "recs": [
            {
              "label": "recommended",
              "task": {
                "bloom": "apply",
                "complexity": "medium",
                "min": 25,
                "mode": "team",
                "exampleFictional": true
              }
            },
            {
              "label": "design",
              "task": {
                "bloom": "create",
                "complexity": "high",
                "min": 30,
                "mode": "team",
                "exampleFictional": true
              }
            }
          ]
        }
      ],
      "diagrams": [
        "dg-04",
        "dg-05"
      ],
      "animations": [],
      "cases": [],
      "scenarios": [],
      "slides": [
        {
          "layout": "title",
          "key": "s-title"
        },
        {
          "layout": "objectives",
          "key": "s-obj"
        },
        {
          "layout": "agenda",
          "key": "s-agenda"
        },
        {
          "layout": "bullets",
          "key": "s-types"
        },
        {
          "layout": "diagram",
          "key": "s-dg05",
          "diagram": "dg-05"
        },
        {
          "layout": "bullets",
          "key": "s-cert",
          "topic": "types"
        },
        {
          "layout": "diagram",
          "key": "s-dg04",
          "diagram": "dg-04"
        },
        {
          "layout": "bullets",
          "key": "s-hw",
          "topic": "hardware"
        },
        {
          "layout": "bullets",
          "key": "s-sw",
          "topic": "software"
        },
        {
          "layout": "bullets",
          "key": "s-android",
          "topic": "software"
        },
        {
          "layout": "bullets",
          "key": "s-activity"
        },
        {
          "layout": "summary",
          "key": "s-summary"
        }
      ]
    },
    {
      "id": "d1-m4",
      "session": 4,
      "objectives": [
        {
          "n": 1,
          "bloom": "understand",
          "competencies": [
            "C1",
            "C4"
          ]
        },
        {
          "n": 2,
          "bloom": "apply",
          "competencies": [
            "C1"
          ]
        }
      ],
      "blocks": [
        {
          "id": "b1",
          "kind": "topics",
          "min": 30
        },
        {
          "id": "b2",
          "kind": "exercise",
          "min": 20,
          "exercise": "d1-ex1"
        },
        {
          "id": "b3",
          "kind": "quiz",
          "min": 10
        }
      ],
      "topics": [
        {
          "id": "interfaces",
          "level": "core",
          "terms": [
            "contactless",
            "fallback",
            "emv",
            "liability-shift"
          ],
          "refs": [
            "R09"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "recommended",
              "task": {
                "bloom": "analyze",
                "complexity": "low",
                "min": 15,
                "mode": "pair",
                "exampleFictional": true
              }
            },
            {
              "label": "design",
              "task": {
                "bloom": "apply",
                "complexity": "medium",
                "min": 20,
                "mode": "team",
                "exampleFictional": true
              }
            }
          ]
        },
        {
          "id": "emv-flow",
          "level": "core",
          "diagrams": [
            "dg-06"
          ],
          "terms": [
            "emv",
            "cvm",
            "cryptogram",
            "pin",
            "issuer"
          ],
          "refs": [
            "R09"
          ],
          "recs": [
            {
              "label": "design",
              "task": {
                "bloom": "evaluate",
                "complexity": "medium",
                "min": 20,
                "mode": "team",
                "exampleFictional": true
              }
            },
            {
              "label": "recommended",
              "task": {
                "bloom": "evaluate",
                "complexity": "high",
                "min": 25,
                "mode": "team",
                "exampleFictional": true
              }
            },
            {
              "label": "recommended",
              "task": {
                "bloom": "apply",
                "complexity": "low",
                "min": 15,
                "mode": "pair",
                "exampleFictional": true
              }
            }
          ]
        },
        {
          "id": "contactless",
          "level": "app",
          "diagrams": [
            "an-02"
          ],
          "terms": [
            "contactless",
            "tokenisation",
            "cvm"
          ],
          "refs": [
            "R09"
          ],
          "recs": [
            {
              "label": "recommended",
              "task": {
                "bloom": "apply",
                "complexity": "medium",
                "min": 20,
                "mode": "team",
                "exampleFictional": true
              }
            },
            {
              "label": "optional",
              "task": {
                "bloom": "evaluate",
                "complexity": "medium",
                "min": 20,
                "mode": "team",
                "exampleFictional": true
              }
            }
          ]
        }
      ],
      "diagrams": [
        "dg-06"
      ],
      "animations": [
        "an-02"
      ],
      "cases": [],
      "scenarios": [],
      "slides": [
        {
          "layout": "title",
          "key": "s-title"
        },
        {
          "layout": "objectives",
          "key": "s-obj"
        },
        {
          "layout": "agenda",
          "key": "s-agenda"
        },
        {
          "layout": "bullets",
          "key": "s-why",
          "topic": "interfaces"
        },
        {
          "layout": "bullets",
          "key": "s-interfaces"
        },
        {
          "layout": "diagram",
          "key": "s-dg06",
          "diagram": "dg-06"
        },
        {
          "layout": "bullets",
          "key": "s-oda",
          "topic": "emv-flow"
        },
        {
          "layout": "bullets",
          "key": "s-cvm",
          "topic": "emv-flow"
        },
        {
          "layout": "bullets",
          "key": "s-crypto",
          "topic": "emv-flow"
        },
        {
          "layout": "exercise",
          "key": "s-ex",
          "exercise": "d1-ex1"
        },
        {
          "layout": "check",
          "key": "s-quiz",
          "block": "b3"
        },
        {
          "layout": "summary",
          "key": "s-summary"
        }
      ]
    }
  ],
  "exercises": [
    {
      "id": "d1-ex1",
      "module": "d1-m4",
      "min": 20,
      "mode": "teams",
      "scenario": null,
      "fictional": true,
      "capstone": "S1"
    }
  ]
}
);
