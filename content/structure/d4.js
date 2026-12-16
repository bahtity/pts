/*@course-data kind=structure id=d4 lang=- */ (window.__CD = window.__CD || []).push(
{
  "day": "d4",
  "band": "advanced",
  "modules": [
    {
      "id": "d4-m1",
      "session": 1,
      "objectives": [
        {
          "n": 1,
          "bloom": "create",
          "competencies": [
            "C6"
          ]
        }
      ],
      "blocks": [
        {
          "id": "b1",
          "kind": "recap",
          "min": 5
        },
        {
          "id": "b2",
          "kind": "topics",
          "min": 35,
          "case": "cs-05"
        },
        {
          "id": "b3",
          "kind": "exercise",
          "min": 20,
          "exercise": "d4-ex1"
        }
      ],
      "topics": [
        {
          "id": "gateway-switch",
          "level": "core",
          "terms": [
            "gateway",
            "switch",
            "processor",
            "hsm"
          ],
          "refs": [
            "R01",
            "R13",
            "R28"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 11.5.2",
              "task": {
                "bloom": "apply",
                "complexity": "medium",
                "min": 20,
                "mode": "pair",
                "exampleFictional": true
              }
            },
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 1.2.4",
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
                "bloom": "create",
                "complexity": "high",
                "min": 30,
                "mode": "team",
                "exampleFictional": true
              }
            }
          ]
        },
        {
          "id": "segmentation",
          "level": "core",
          "diagrams": [
            "dg-16"
          ],
          "terms": [
            "segmentation",
            "cde",
            "zero-trust",
            "tms"
          ],
          "refs": [
            "R01",
            "R14"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 11.4.5",
              "task": {
                "bloom": "evaluate",
                "complexity": "high",
                "min": 30,
                "mode": "team",
                "exampleFictional": true
              }
            },
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 8.4.2",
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
                "bloom": "create",
                "complexity": "high",
                "min": 30,
                "mode": "team",
                "exampleFictional": true
              }
            }
          ]
        },
        {
          "id": "api-security",
          "level": "core",
          "terms": [
            "card-not-present",
            "fraud",
            "mtls"
          ],
          "refs": [
            "R16",
            "R01"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 6.2.4",
              "task": {
                "bloom": "apply",
                "complexity": "high",
                "min": 30,
                "mode": "team",
                "exampleFictional": true
              }
            },
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 6.4.2",
              "task": {
                "bloom": "apply",
                "complexity": "medium",
                "min": 20,
                "mode": "pair",
                "exampleFictional": true
              }
            },
            {
              "label": "recommended",
              "task": {
                "bloom": "create",
                "complexity": "medium",
                "min": 25,
                "mode": "team",
                "exampleFictional": true
              }
            }
          ]
        }
      ],
      "diagrams": [
        "dg-16"
      ],
      "animations": [],
      "cases": [
        "cs-05"
      ],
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
          "key": "s-recap"
        },
        {
          "layout": "bullets",
          "key": "s-roles",
          "topic": "gateway-switch"
        },
        {
          "layout": "bullets",
          "key": "s-case",
          "topic": "gateway-switch"
        },
        {
          "layout": "bullets",
          "key": "s-segmentation"
        },
        {
          "layout": "diagram",
          "key": "s-dg16",
          "diagram": "dg-16"
        },
        {
          "layout": "bullets",
          "key": "s-zerotrust",
          "topic": "segmentation"
        },
        {
          "layout": "bullets",
          "key": "s-api",
          "topic": "api-security"
        },
        {
          "layout": "bullets",
          "key": "s-exercise"
        },
        {
          "layout": "summary",
          "key": "s-summary"
        }
      ]
    },
    {
      "id": "d4-m2",
      "session": 2,
      "objectives": [
        {
          "n": 1,
          "bloom": "apply",
          "competencies": [
            "C6"
          ]
        }
      ],
      "blocks": [
        {
          "id": "b1",
          "kind": "topics",
          "min": 45
        },
        {
          "id": "b2",
          "kind": "discussion",
          "min": 15,
          "scenario": "fs-04"
        }
      ],
      "topics": [
        {
          "id": "provisioning",
          "level": "core",
          "diagrams": [
            "dg-17"
          ],
          "terms": [
            "payment-terminal",
            "key-injection",
            "supply-chain",
            "tampering"
          ],
          "refs": [
            "R01",
            "R02"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 9.5.1.1",
              "task": {
                "bloom": "apply",
                "complexity": "medium",
                "min": 20,
                "mode": "pair",
                "exampleFictional": true
              }
            },
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 9.5.1.3",
              "task": {
                "bloom": "create",
                "complexity": "medium",
                "min": 20,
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
                "mode": "pair",
                "exampleFictional": true
              }
            }
          ]
        },
        {
          "id": "remote-management",
          "level": "core",
          "terms": [
            "tms",
            "mtls",
            "dual-control"
          ],
          "refs": [
            "R02",
            "R01"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 7.2.1",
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
              "ref": "PCI DSS v4.0.1 Req. 6.5.1",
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
                "bloom": "create",
                "complexity": "medium",
                "min": 20,
                "mode": "team",
                "exampleFictional": true
              }
            }
          ]
        },
        {
          "id": "updates",
          "level": "core",
          "diagrams": [
            "an-06"
          ],
          "terms": [
            "firmware",
            "secure-boot",
            "tms"
          ],
          "refs": [
            "R02",
            "R01"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 6.3.3",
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
                "bloom": "create",
                "complexity": "medium",
                "min": 25,
                "mode": "team",
                "exampleFictional": true
              }
            },
            {
              "label": "design",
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
          "id": "ssdlc",
          "level": "core",
          "terms": [
            "threat-model",
            "supply-chain",
            "attack-surface"
          ],
          "refs": [
            "R04",
            "R01",
            "R17"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 6.2.1",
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
              "ref": "PCI DSS v4.0.1 Req. 6.3.2",
              "task": {
                "bloom": "apply",
                "complexity": "medium",
                "min": 20,
                "mode": "pair",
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
        }
      ],
      "diagrams": [
        "dg-17"
      ],
      "animations": [
        "an-06"
      ],
      "cases": [],
      "scenarios": [
        "fs-04"
      ],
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
          "key": "s-lifecycle",
          "topic": "provisioning"
        },
        {
          "layout": "diagram",
          "key": "s-dg17",
          "diagram": "dg-17"
        },
        {
          "layout": "bullets",
          "key": "s-remote",
          "topic": "remote-management"
        },
        {
          "layout": "bullets",
          "key": "s-updates"
        },
        {
          "layout": "diagram",
          "key": "s-an06",
          "diagram": "an-06"
        },
        {
          "layout": "bullets",
          "key": "s-ssdlc"
        },
        {
          "layout": "bullets",
          "key": "s-vuln",
          "topic": "ssdlc"
        },
        {
          "layout": "bullets",
          "key": "s-discussion"
        },
        {
          "layout": "summary",
          "key": "s-summary"
        }
      ]
    },
    {
      "id": "d4-m3",
      "session": 3,
      "objectives": [
        {
          "n": 1,
          "bloom": "analyze",
          "competencies": [
            "C3",
            "C8"
          ]
        }
      ],
      "blocks": [
        {
          "id": "b1",
          "kind": "topics",
          "min": 35
        },
        {
          "id": "b2",
          "kind": "case",
          "min": 10,
          "case": "cs-03"
        },
        {
          "id": "b3",
          "kind": "activity",
          "min": 15,
          "scenario": "fs-05"
        }
      ],
      "topics": [
        {
          "id": "fraud-types",
          "level": "core",
          "terms": [
            "fraud",
            "skimming",
            "fallback",
            "card-not-present"
          ],
          "refs": [
            "R09",
            "R01"
          ],
          "exampleFictional": true,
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
              "label": "design",
              "task": {
                "bloom": "create",
                "complexity": "medium",
                "min": 20,
                "mode": "pair",
                "exampleFictional": true
              }
            },
            {
              "label": "recommended",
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
          "id": "monitoring",
          "level": "core",
          "diagrams": [
            "dg-18"
          ],
          "terms": [
            "transaction-monitoring",
            "fallback",
            "fraud"
          ],
          "refs": [
            "R14",
            "R29"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "recommended",
              "task": {
                "bloom": "create",
                "complexity": "high",
                "min": 30,
                "mode": "team",
                "exampleFictional": true
              }
            },
            {
              "label": "recommended",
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
                "mode": "pair",
                "exampleFictional": true
              }
            }
          ]
        },
        {
          "id": "cpp",
          "level": "core",
          "terms": [
            "cpp",
            "ioc",
            "tampering"
          ],
          "refs": [
            "R01",
            "R14"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "recommended",
              "task": {
                "bloom": "create",
                "complexity": "high",
                "min": 25,
                "mode": "team",
                "exampleFictional": true
              }
            },
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 10.4.1.1",
              "task": {
                "bloom": "apply",
                "complexity": "medium",
                "min": 20,
                "mode": "pair",
                "exampleFictional": true
              }
            },
            {
              "label": "recommended",
              "task": {
                "bloom": "create",
                "complexity": "medium",
                "min": 25,
                "mode": "team",
                "exampleFictional": true
              }
            }
          ]
        },
        {
          "id": "ai-fraud",
          "level": "app",
          "terms": [
            "transaction-monitoring",
            "fraud"
          ],
          "refs": [
            "R14"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "recommended",
              "task": {
                "bloom": "evaluate",
                "complexity": "high",
                "min": 30,
                "mode": "team",
                "exampleFictional": true
              }
            },
            {
              "label": "design",
              "task": {
                "bloom": "create",
                "complexity": "medium",
                "min": 20,
                "mode": "pair",
                "exampleFictional": true
              }
            }
          ]
        }
      ],
      "diagrams": [
        "dg-18"
      ],
      "animations": [],
      "cases": [
        "cs-03"
      ],
      "scenarios": [
        "fs-05"
      ],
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
          "key": "s-types",
          "topic": "fraud-types"
        },
        {
          "layout": "bullets",
          "key": "s-monitoring"
        },
        {
          "layout": "diagram",
          "key": "s-dg18",
          "diagram": "dg-18"
        },
        {
          "layout": "bullets",
          "key": "s-signals",
          "topic": "monitoring"
        },
        {
          "layout": "bullets",
          "key": "s-cpp"
        },
        {
          "layout": "bullets",
          "key": "s-ai",
          "topic": "ai-fraud"
        },
        {
          "layout": "bullets",
          "key": "s-case"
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
      "id": "d4-m4",
      "session": 4,
      "objectives": [
        {
          "n": 1,
          "bloom": "evaluate",
          "competencies": [
            "C7"
          ]
        }
      ],
      "blocks": [
        {
          "id": "b1",
          "kind": "topics",
          "min": 30,
          "case": "cs-02"
        },
        {
          "id": "b2",
          "kind": "exercise",
          "min": 20,
          "exercise": "d4-ex2"
        },
        {
          "id": "b3",
          "kind": "quiz",
          "min": 10
        }
      ],
      "topics": [
        {
          "id": "risk-method",
          "level": "core",
          "diagrams": [
            "dg-19"
          ],
          "terms": [
            "risk-assessment",
            "threat-model",
            "compensating-control"
          ],
          "refs": [
            "R01",
            "R14"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 12.3.1",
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
              "ref": "PCI DSS v4.0.1 Req. 9.5.1.2.1",
              "task": {
                "bloom": "evaluate",
                "complexity": "medium",
                "min": 20,
                "mode": "pair",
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
            }
          ]
        },
        {
          "id": "third-party",
          "level": "core",
          "terms": [
            "supply-chain",
            "tms",
            "psp"
          ],
          "refs": [
            "R01",
            "R30"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 12.8.2",
              "task": {
                "bloom": "apply",
                "complexity": "medium",
                "min": 20,
                "mode": "pair",
                "exampleFictional": true
              }
            },
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 8.2.7",
              "task": {
                "bloom": "create",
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
                "complexity": "medium",
                "min": 20,
                "mode": "pair",
                "exampleFictional": true
              }
            }
          ]
        },
        {
          "id": "continuity",
          "level": "core",
          "terms": [
            "incident-response",
            "authorisation"
          ],
          "refs": [
            "R01",
            "R14"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 12.10.1",
              "task": {
                "bloom": "create",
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
                "min": 25,
                "mode": "team",
                "exampleFictional": true
              }
            },
            {
              "label": "design",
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
          "id": "governance",
          "level": "app",
          "localRegulatorySlot": true,
          "terms": [
            "pci-dss",
            "mandatory",
            "risk-assessment"
          ],
          "refs": [
            "R01",
            "R19",
            "R14"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 12.1.1",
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
              "ref": "PCI DSS v4.0.1 Req. 12.1.2",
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
                "bloom": "create",
                "complexity": "medium",
                "min": 20,
                "mode": "individual",
                "exampleFictional": true
              }
            }
          ]
        }
      ],
      "diagrams": [
        "dg-19"
      ],
      "animations": [],
      "cases": [
        "cs-02"
      ],
      "scenarios": [
        "fs-08"
      ],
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
          "key": "s-method",
          "topic": "risk-method"
        },
        {
          "layout": "diagram",
          "key": "s-dg19",
          "diagram": "dg-19"
        },
        {
          "layout": "bullets",
          "key": "s-tra",
          "topic": "risk-method"
        },
        {
          "layout": "bullets",
          "key": "s-thirdparty"
        },
        {
          "layout": "bullets",
          "key": "s-case"
        },
        {
          "layout": "bullets",
          "key": "s-continuity"
        },
        {
          "layout": "bullets",
          "key": "s-governance"
        },
        {
          "layout": "bullets",
          "key": "s-exercise"
        },
        {
          "layout": "bullets",
          "key": "s-quiz"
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
      "id": "d4-ex1",
      "module": "d4-m1",
      "min": 20,
      "mode": "teams",
      "scenario": null,
      "fictional": true,
      "capstone": "S4"
    },
    {
      "id": "d4-ex2",
      "module": "d4-m4",
      "min": 20,
      "mode": "teams",
      "scenario": "fs-08",
      "fictional": true,
      "capstone": "S4"
    }
  ]
}
);
