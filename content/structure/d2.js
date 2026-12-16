/*@course-data kind=structure id=d2 lang=- */ (window.__CD = window.__CD || []).push(
{
  "day": "d2",
  "band": "intermediate",
  "modules": [
    {
      "id": "d2-m1",
      "session": 1,
      "objectives": [
        {
          "n": 1,
          "bloom": "analyze",
          "competencies": [
            "C3"
          ]
        },
        {
          "n": 2,
          "bloom": "apply",
          "competencies": [
            "C3"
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
          "min": 40
        },
        {
          "id": "b3",
          "kind": "activity",
          "min": 15
        }
      ],
      "topics": [
        {
          "id": "objectives",
          "level": "core",
          "terms": [
            "encryption",
            "scd",
            "attestation",
            "account-data-security",
            "confidentiality",
            "integrity",
            "availability",
            "device-software-authenticity"
          ],
          "refs": [
            "R01",
            "R02",
            "R31",
            "R32",
            "R04"
          ],
          "recs": [
            {
              "label": "design",
              "task": {
                "bloom": "analyze",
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
                "mode": "team",
                "exampleFictional": true
              }
            }
          ]
        },
        {
          "id": "risk-terms",
          "level": "core",
          "terms": [
            "risk-assessment",
            "attack-surface",
            "threat-model"
          ],
          "refs": [
            "R14"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "recommended",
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
                "bloom": "analyze",
                "complexity": "medium",
                "min": 20,
                "mode": "team",
                "exampleFictional": true
              }
            }
          ],
          "diagrams": [
            "dg-24"
          ]
        },
        {
          "id": "stride",
          "level": "core",
          "terms": [
            "stride",
            "threat-model"
          ],
          "refs": [
            "R14"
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
                "bloom": "create",
                "complexity": "medium",
                "min": 20,
                "mode": "pair",
                "exampleFictional": true
              }
            },
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 12.5.2",
              "task": {
                "bloom": "apply",
                "complexity": "high",
                "min": 30,
                "mode": "team",
                "exampleFictional": true
              }
            }
          ],
          "diagrams": [
            "dg-25"
          ]
        },
        {
          "id": "surfaces",
          "level": "core",
          "diagrams": [
            "dg-07"
          ],
          "terms": [
            "attack-surface",
            "supply-chain",
            "tms",
            "tampering"
          ],
          "refs": [
            "R01",
            "R02"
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
                "mode": "team",
                "exampleFictional": true
              }
            }
          ]
        }
      ],
      "diagrams": [
        "dg-07"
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
          "key": "s-goals",
          "topic": "objectives"
        },
        {
          "layout": "bullets",
          "key": "s-terms",
          "topic": "risk-terms"
        },
        {
          "layout": "bullets",
          "key": "s-stride",
          "topic": "stride"
        },
        {
          "layout": "bullets",
          "key": "s-dfd",
          "topic": "stride"
        },
        {
          "layout": "diagram",
          "key": "s-dg07",
          "diagram": "dg-07"
        },
        {
          "layout": "bullets",
          "key": "s-rank",
          "topic": "surfaces"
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
      "id": "d2-m2",
      "session": 2,
      "objectives": [
        {
          "n": 1,
          "bloom": "remember",
          "competencies": [
            "C3"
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
          "kind": "activity",
          "min": 15,
          "scenario": "fs-01"
        }
      ],
      "topics": [
        {
          "id": "tampering",
          "level": "core",
          "diagrams": [
            "dg-08"
          ],
          "terms": [
            "tampering",
            "scd",
            "pts-poi"
          ],
          "refs": [
            "R02",
            "R01"
          ],
          "recs": [
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 9.5.1.2",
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
              "ref": "PCI DSS v4.0.1 Req. 9.5.1.3",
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
                "complexity": "medium",
                "min": 20,
                "mode": "team",
                "exampleFictional": true
              }
            }
          ]
        },
        {
          "id": "skimming",
          "level": "core",
          "terms": [
            "skimming",
            "fallback",
            "pin"
          ],
          "refs": [
            "R01",
            "R02"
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
          "id": "supply-chain",
          "level": "core",
          "terms": [
            "supply-chain",
            "key-injection",
            "tampering"
          ],
          "refs": [
            "R01",
            "R03",
            "R02"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 9.5.1.1",
              "task": {
                "bloom": "apply",
                "complexity": "low",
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
          "id": "inspection",
          "level": "app",
          "terms": [
            "tampering",
            "poi"
          ],
          "refs": [
            "R01"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 9.5.1.2.1",
              "task": {
                "bloom": "analyze",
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
        "dg-08"
      ],
      "animations": [],
      "cases": [],
      "scenarios": [
        "fs-01"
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
          "key": "s-tamper",
          "topic": "tampering"
        },
        {
          "layout": "bullets",
          "key": "s-response",
          "topic": "tampering"
        },
        {
          "layout": "diagram",
          "key": "s-dg08",
          "diagram": "dg-08"
        },
        {
          "layout": "bullets",
          "key": "s-skim",
          "topic": "skimming"
        },
        {
          "layout": "bullets",
          "key": "s-unattended",
          "topic": "skimming"
        },
        {
          "layout": "bullets",
          "key": "s-supply",
          "topic": "supply-chain"
        },
        {
          "layout": "bullets",
          "key": "s-inspect",
          "topic": "inspection"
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
      "id": "d2-m3",
      "session": 3,
      "objectives": [
        {
          "n": 1,
          "bloom": "understand",
          "competencies": [
            "C3"
          ]
        },
        {
          "n": 2,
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
          "kind": "case",
          "min": 10,
          "case": "cs-01"
        }
      ],
      "topics": [
        {
          "id": "pos-malware",
          "level": "core",
          "diagrams": [
            "an-03"
          ],
          "terms": [
            "malware",
            "ram-scraping",
            "p2pe",
            "sred",
            "emv"
          ],
          "refs": [
            "R01",
            "R05",
            "R09"
          ],
          "recs": [
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 5.2.1",
              "task": {
                "bloom": "evaluate",
                "complexity": "medium",
                "min": 20,
                "mode": "pair",
                "exampleFictional": true
              }
            },
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 11.5.1",
              "task": {
                "bloom": "apply",
                "complexity": "high",
                "min": 25,
                "mode": "team",
                "exampleFictional": true
              }
            },
            {
              "label": "design",
              "task": {
                "bloom": "evaluate",
                "complexity": "high",
                "min": 30,
                "mode": "team",
                "exampleFictional": true
              }
            }
          ]
        },
        {
          "id": "android-apps",
          "level": "core",
          "terms": [
            "pos",
            "malware",
            "attack-surface"
          ],
          "refs": [
            "R02",
            "R04",
            "R01"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "design",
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
                "bloom": "analyze",
                "complexity": "medium",
                "min": 20,
                "mode": "pair",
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
                "mode": "team",
                "exampleFictional": true
              }
            }
          ]
        },
        {
          "id": "tms-threats",
          "level": "core",
          "terms": [
            "tms",
            "firmware",
            "dual-control"
          ],
          "refs": [
            "R01",
            "R02"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 8.4.3",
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
                "bloom": "evaluate",
                "complexity": "high",
                "min": 25,
                "mode": "team",
                "exampleFictional": true
              }
            }
          ]
        },
        {
          "id": "network",
          "level": "core",
          "terms": [
            "mtls",
            "encryption",
            "segmentation",
            "cde"
          ],
          "refs": [
            "R01"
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
              "ref": "PCI DSS v4.0.1 Req. 1.3.1",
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
          ],
          "diagrams": [
            "dg-30"
          ]
        },
        {
          "id": "softpos",
          "level": "core",
          "terms": [
            "softpos",
            "cots",
            "attestation",
            "mpoc"
          ],
          "refs": [
            "R06",
            "R07",
            "R17"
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
                "complexity": "low",
                "min": 15,
                "mode": "individual",
                "exampleFictional": true
              }
            }
          ]
        },
        {
          "id": "contactless-threats",
          "level": "app",
          "terms": [
            "contactless",
            "fallback",
            "malware"
          ],
          "refs": [
            "R09"
          ],
          "recs": [
            {
              "label": "recommended",
              "task": {
                "bloom": "analyze",
                "complexity": "medium",
                "min": 20,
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
        }
      ],
      "diagrams": [],
      "animations": [
        "an-03"
      ],
      "cases": [
        "cs-01",
        "cs-06"
      ],
      "scenarios": [
        "fs-07"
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
          "key": "s-malware",
          "topic": "pos-malware"
        },
        {
          "layout": "bullets",
          "key": "s-p2pe",
          "topic": "pos-malware"
        },
        {
          "layout": "diagram",
          "key": "s-an03",
          "diagram": "an-03"
        },
        {
          "layout": "bullets",
          "key": "s-android",
          "topic": "android-apps"
        },
        {
          "layout": "bullets",
          "key": "s-tms",
          "topic": "tms-threats"
        },
        {
          "layout": "bullets",
          "key": "s-network"
        },
        {
          "layout": "bullets",
          "key": "s-softpos"
        },
        {
          "layout": "bullets",
          "key": "s-contactless",
          "topic": "contactless-threats"
        },
        {
          "layout": "bullets",
          "key": "s-case"
        },
        {
          "layout": "summary",
          "key": "s-summary"
        }
      ]
    },
    {
      "id": "d2-m4",
      "session": 4,
      "objectives": [
        {
          "n": 1,
          "bloom": "apply",
          "competencies": [
            "C3",
            "C6"
          ]
        }
      ],
      "blocks": [
        {
          "id": "b1",
          "kind": "topics",
          "min": 25
        },
        {
          "id": "b2",
          "kind": "exercise",
          "min": 25,
          "exercise": "d2-ex1"
        },
        {
          "id": "b3",
          "kind": "quiz",
          "min": 10
        }
      ],
      "topics": [
        {
          "id": "secure-boot",
          "level": "core",
          "diagrams": [
            "dg-09"
          ],
          "terms": [
            "secure-boot",
            "firmware",
            "hsm"
          ],
          "refs": [
            "R02",
            "R18"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "design",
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
          "id": "device-identity",
          "level": "core",
          "terms": [
            "mtls",
            "asymmetric",
            "encryption"
          ],
          "refs": [
            "R01",
            "R02"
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
              "ref": "PCI DSS v4.0.1 Req. 4.2.1",
              "task": {
                "bloom": "apply",
                "complexity": "low",
                "min": 15,
                "mode": "individual",
                "exampleFictional": true
              }
            },
            {
              "label": "design",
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
          "id": "hardening",
          "level": "core",
          "terms": [
            "hardening",
            "attack-surface",
            "pos"
          ],
          "refs": [
            "R01",
            "R02"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 2.2.2",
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
              "ref": "PCI DSS v4.0.1 Req. 2.2.4",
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
            }
          ]
        },
        {
          "id": "logging",
          "level": "core",
          "terms": [
            "transaction-monitoring",
            "ioc",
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
              "ref": "PCI DSS v4.0.1 Req. 10.2.1",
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
              "ref": "PCI DSS v4.0.1 Req. 10.4.1.1",
              "task": {
                "bloom": "create",
                "complexity": "medium",
                "min": 25,
                "mode": "team",
                "exampleFictional": true
              }
            },
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 10.7.2",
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
        "dg-09"
      ],
      "animations": [],
      "cases": [],
      "scenarios": [
        "fs-02"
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
          "key": "s-boot",
          "topic": "secure-boot"
        },
        {
          "layout": "diagram",
          "key": "s-dg09",
          "diagram": "dg-09"
        },
        {
          "layout": "bullets",
          "key": "s-identity",
          "topic": "device-identity"
        },
        {
          "layout": "bullets",
          "key": "s-hardening"
        },
        {
          "layout": "bullets",
          "key": "s-logging"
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
      "id": "d2-ex1",
      "module": "d2-m4",
      "min": 25,
      "mode": "teams",
      "scenario": "fs-02",
      "fictional": true,
      "capstone": "S2"
    }
  ]
}
);
