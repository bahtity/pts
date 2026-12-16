/*@course-data kind=structure id=d3 lang=- */ (window.__CD = window.__CD || []).push(
{
  "day": "d3",
  "band": "intermediate",
  "modules": [
    {
      "id": "d3-m1",
      "session": 1,
      "objectives": [
        {
          "n": 1,
          "bloom": "apply",
          "competencies": [
            "C4"
          ]
        },
        {
          "n": 2,
          "bloom": "understand",
          "competencies": [
            "C4"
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
          "min": 45
        },
        {
          "id": "b3",
          "kind": "activity",
          "min": 10
        }
      ],
      "topics": [
        {
          "id": "pci-family",
          "level": "core",
          "diagrams": [
            "dg-10"
          ],
          "terms": [
            "pci-dss",
            "pts-poi",
            "mpoc",
            "p2pe"
          ],
          "refs": [
            "R01",
            "R02",
            "R03",
            "R04",
            "R05",
            "R06",
            "R07",
            "R20"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 12.8.4",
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
              "ref": "PCI DSS v4.0.1 Req. 12.8.5",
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
          "id": "data-classes",
          "level": "core",
          "diagrams": [
            "dg-11"
          ],
          "terms": [
            "chd",
            "sad",
            "pan",
            "tokenisation"
          ],
          "refs": [
            "R01"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 3.3.1",
              "task": {
                "bloom": "evaluate",
                "complexity": "low",
                "min": 15,
                "mode": "pair",
                "exampleFictional": true
              }
            },
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 3.4.1",
              "task": {
                "bloom": "apply",
                "complexity": "low",
                "min": 20,
                "mode": "pair",
                "exampleFictional": true
              }
            },
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 3.5.1",
              "task": {
                "bloom": "analyze",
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
                "complexity": "medium",
                "min": 20,
                "mode": "pair",
                "exampleFictional": true
              }
            }
          ]
        },
        {
          "id": "labels",
          "level": "core",
          "terms": [
            "mandatory",
            "compensating-control",
            "pci-dss"
          ],
          "refs": [
            "R01"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 12.3.2",
              "task": {
                "bloom": "create",
                "complexity": "high",
                "min": 30,
                "mode": "team",
                "exampleFictional": true
              }
            },
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 12.5.2",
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
                "bloom": "understand",
                "complexity": "low",
                "min": 15,
                "mode": "pair",
                "exampleFictional": true
              }
            }
          ]
        },
        {
          "id": "emv-security",
          "level": "app",
          "terms": [
            "emv",
            "cryptogram",
            "asymmetric"
          ],
          "refs": [
            "R09"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "recommended",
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
                "bloom": "analyze",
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
        "dg-10",
        "dg-11"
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
          "key": "s-recap"
        },
        {
          "layout": "bullets",
          "key": "s-family",
          "topic": "pci-family"
        },
        {
          "layout": "bullets",
          "key": "s-2026",
          "topic": "pci-family"
        },
        {
          "layout": "diagram",
          "key": "s-dg10",
          "diagram": "dg-10"
        },
        {
          "layout": "bullets",
          "key": "s-data",
          "topic": "data-classes"
        },
        {
          "layout": "diagram",
          "key": "s-dg11",
          "diagram": "dg-11"
        },
        {
          "layout": "bullets",
          "key": "s-unreadable",
          "topic": "data-classes"
        },
        {
          "layout": "bullets",
          "key": "s-labels"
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
      "id": "d3-m2",
      "session": 2,
      "objectives": [
        {
          "n": 1,
          "bloom": "understand",
          "competencies": [
            "C5"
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
          "id": "crypto-basics",
          "level": "core",
          "terms": [
            "symmetric",
            "asymmetric",
            "encryption",
            "key-management"
          ],
          "refs": [
            "R01",
            "R22"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 12.3.3",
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
              "ref": "PCI DSS v4.0.1 Req. 3.6.1",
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
                "bloom": "analyze",
                "complexity": "medium",
                "min": 20,
                "mode": "pair",
                "exampleFictional": true
              }
            }
          ],
          "diagrams": [
            "dg-26"
          ]
        },
        {
          "id": "pin-protection",
          "level": "core",
          "diagrams": [
            "an-04"
          ],
          "terms": [
            "pin",
            "pin-block",
            "hsm",
            "scd",
            "dukpt"
          ],
          "refs": [
            "R03",
            "R12",
            "R02"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 3.3.1.3",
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
                "bloom": "evaluate",
                "complexity": "high",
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
        },
        {
          "id": "tls",
          "level": "core",
          "terms": [
            "mtls",
            "encryption",
            "asymmetric"
          ],
          "refs": [
            "R01",
            "R23"
          ],
          "exampleFictional": true,
          "recs": [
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
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 4.2.1.1",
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
                "min": 20,
                "mode": "team",
                "exampleFictional": true
              }
            }
          ]
        },
        {
          "id": "pqc",
          "level": "app",
          "terms": [
            "asymmetric",
            "key-management"
          ],
          "refs": [
            "R21",
            "R01"
          ],
          "exampleFictional": true,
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
      "diagrams": [],
      "animations": [
        "an-04"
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
          "key": "s-tools",
          "topic": "crypto-basics"
        },
        {
          "layout": "bullets",
          "key": "s-tdes",
          "topic": "crypto-basics"
        },
        {
          "layout": "bullets",
          "key": "s-pinblock",
          "topic": "pin-protection"
        },
        {
          "layout": "diagram",
          "key": "s-an04",
          "diagram": "an-04"
        },
        {
          "layout": "bullets",
          "key": "s-translation",
          "topic": "pin-protection"
        },
        {
          "layout": "bullets",
          "key": "s-tls"
        },
        {
          "layout": "bullets",
          "key": "s-pqc"
        },
        {
          "layout": "bullets",
          "key": "s-check"
        },
        {
          "layout": "summary",
          "key": "s-summary"
        }
      ]
    },
    {
      "id": "d3-m3",
      "session": 3,
      "objectives": [
        {
          "n": 1,
          "bloom": "understand",
          "competencies": [
            "C5"
          ]
        },
        {
          "n": 2,
          "bloom": "create",
          "competencies": [
            "C5"
          ]
        }
      ],
      "blocks": [
        {
          "id": "b1",
          "kind": "topics",
          "min": 40
        },
        {
          "id": "b2",
          "kind": "exercise",
          "min": 20,
          "exercise": "d3-ex1"
        }
      ],
      "topics": [
        {
          "id": "key-lifecycle",
          "level": "core",
          "terms": [
            "key-management",
            "key-ceremony",
            "scd"
          ],
          "refs": [
            "R01",
            "R03",
            "R20"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 3.7.4",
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
              "ref": "PCI DSS v4.0.1 Req. 3.7.5",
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
                "min": 20,
                "mode": "pair",
                "exampleFictional": true
              }
            }
          ],
          "diagrams": [
            "dg-27"
          ]
        },
        {
          "id": "key-hierarchy",
          "level": "core",
          "diagrams": [
            "dg-12"
          ],
          "terms": [
            "kek",
            "key-management",
            "hsm"
          ],
          "refs": [
            "R01",
            "R03"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 3.6.1.2",
              "task": {
                "bloom": "analyze",
                "complexity": "medium",
                "min": 20,
                "mode": "pair",
                "exampleFictional": true
              }
            },
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 3.6.1.3",
              "task": {
                "bloom": "apply",
                "complexity": "low",
                "min": 15,
                "mode": "pair",
                "exampleFictional": true
              }
            },
            {
              "label": "design",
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
          "id": "dukpt",
          "level": "core",
          "diagrams": [
            "dg-13",
            "an-05"
          ],
          "terms": [
            "dukpt",
            "bdk",
            "ksn",
            "initial-key",
            "key-injection"
          ],
          "refs": [
            "R10",
            "R03"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "design",
              "task": {
                "bloom": "create",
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
                "complexity": "medium",
                "min": 20,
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
            }
          ]
        },
        {
          "id": "key-blocks",
          "level": "core",
          "terms": [
            "key-block",
            "kek"
          ],
          "refs": [
            "R11",
            "R03",
            "R24"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "mandatory",
              "ref": "PCI PIN Security v3.1 Req. 18-3",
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
                "complexity": "medium",
                "min": 25,
                "mode": "team",
                "exampleFictional": true
              }
            },
            {
              "label": "design",
              "task": {
                "bloom": "analyze",
                "complexity": "high",
                "min": 25,
                "mode": "team",
                "exampleFictional": true
              }
            }
          ]
        },
        {
          "id": "hsm",
          "level": "core",
          "diagrams": [
            "dg-14"
          ],
          "terms": [
            "hsm",
            "key-injection",
            "key-ceremony",
            "dual-control",
            "split-knowledge"
          ],
          "refs": [
            "R08",
            "R18",
            "R03",
            "R20"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 3.7.6",
              "task": {
                "bloom": "create",
                "complexity": "high",
                "min": 30,
                "mode": "team",
                "exampleFictional": true
              }
            },
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 3.7.8",
              "task": {
                "bloom": "apply",
                "complexity": "low",
                "min": 15,
                "mode": "individual",
                "exampleFictional": true
              }
            },
            {
              "label": "recommended",
              "task": {
                "bloom": "evaluate",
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
        "dg-12",
        "dg-13",
        "dg-14"
      ],
      "animations": [
        "an-05"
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
          "key": "s-lifecycle",
          "topic": "key-lifecycle"
        },
        {
          "layout": "bullets",
          "key": "s-hierarchy",
          "topic": "key-hierarchy"
        },
        {
          "layout": "diagram",
          "key": "s-dg12",
          "diagram": "dg-12"
        },
        {
          "layout": "bullets",
          "key": "s-dukpt"
        },
        {
          "layout": "diagram",
          "key": "s-dg13",
          "diagram": "dg-13"
        },
        {
          "layout": "diagram",
          "key": "s-an05",
          "diagram": "an-05"
        },
        {
          "layout": "bullets",
          "key": "s-dukpt-risks",
          "topic": "dukpt"
        },
        {
          "layout": "bullets",
          "key": "s-keyblocks"
        },
        {
          "layout": "bullets",
          "key": "s-hsm"
        },
        {
          "layout": "diagram",
          "key": "s-dg14",
          "diagram": "dg-14"
        },
        {
          "layout": "bullets",
          "key": "s-ceremony",
          "topic": "hsm"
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
      "id": "d3-m4",
      "session": 4,
      "objectives": [
        {
          "n": 1,
          "bloom": "analyze",
          "competencies": [
            "C5"
          ]
        },
        {
          "n": 2,
          "bloom": "evaluate",
          "competencies": [
            "C4",
            "C7"
          ]
        }
      ],
      "blocks": [
        {
          "id": "b1",
          "kind": "topics",
          "min": 25,
          "case": "cs-04"
        },
        {
          "id": "b2",
          "kind": "exercise",
          "min": 25,
          "exercise": "d3-ex2"
        },
        {
          "id": "b3",
          "kind": "quiz",
          "min": 10
        }
      ],
      "topics": [
        {
          "id": "tokenisation",
          "level": "core",
          "diagrams": [
            "dg-15"
          ],
          "terms": [
            "tokenisation",
            "pan",
            "chd"
          ],
          "refs": [
            "R26",
            "R27",
            "R01"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "design",
              "task": {
                "bloom": "analyze",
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
                "complexity": "medium",
                "min": 20,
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
            }
          ]
        },
        {
          "id": "p2pe",
          "level": "core",
          "terms": [
            "p2pe",
            "sred",
            "scd",
            "pts-poi"
          ],
          "refs": [
            "R05",
            "R01",
            "R25"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "recommended",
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
              "ref": "PCI DSS v4.0.1 Req. 9.5.1.1",
              "task": {
                "bloom": "apply",
                "complexity": "low",
                "min": 15,
                "mode": "pair",
                "exampleFictional": true
              }
            },
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 9.5.1.2",
              "task": {
                "bloom": "apply",
                "complexity": "medium",
                "min": 20,
                "mode": "team",
                "exampleFictional": true
              }
            }
          ],
          "diagrams": [
            "dg-28"
          ]
        },
        {
          "id": "crypto-failures",
          "level": "core",
          "terms": [
            "key-management",
            "encryption",
            "mtls"
          ],
          "refs": [
            "R01",
            "R22"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "recommended",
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
              "ref": "PCI DSS v4.0.1 Req. 3.6.1.2",
              "task": {
                "bloom": "apply",
                "complexity": "high",
                "min": 25,
                "mode": "team",
                "exampleFictional": true
              }
            },
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 12.3.3",
              "task": {
                "bloom": "apply",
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
        "dg-15"
      ],
      "animations": [],
      "cases": [
        "cs-04"
      ],
      "scenarios": [
        "fs-06"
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
          "key": "s-tokens",
          "topic": "tokenisation"
        },
        {
          "layout": "bullets",
          "key": "s-p2pe"
        },
        {
          "layout": "diagram",
          "key": "s-dg15",
          "diagram": "dg-15"
        },
        {
          "layout": "bullets",
          "key": "s-case"
        },
        {
          "layout": "bullets",
          "key": "s-failures",
          "topic": "crypto-failures"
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
      "id": "d3-ex1",
      "module": "d3-m3",
      "min": 20,
      "mode": "teams",
      "scenario": null,
      "fictional": true,
      "capstone": "S3"
    },
    {
      "id": "d3-ex2",
      "module": "d3-m4",
      "min": 25,
      "mode": "teams",
      "scenario": "fs-06",
      "fictional": true,
      "capstone": "S3"
    }
  ]
}
);
