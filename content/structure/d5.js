/*@course-data kind=structure id=d5 lang=- */ (window.__CD = window.__CD || []).push(
{
  "day": "d5",
  "band": "advanced",
  "modules": [
    {
      "id": "d5-m1",
      "session": 1,
      "objectives": [
        {
          "n": 1,
          "bloom": "create",
          "competencies": [
            "C8"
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
          "min": 55,
          "localRegulatoryMinutes": 5
        }
      ],
      "topics": [
        {
          "id": "ioc",
          "level": "core",
          "terms": [
            "ioc",
            "tampering",
            "tms",
            "transaction-monitoring"
          ],
          "refs": [
            "R15",
            "R01"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 12.10.5",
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
                "mode": "pair",
                "exampleFictional": true
              }
            }
          ]
        },
        {
          "id": "ir-lifecycle",
          "level": "core",
          "diagrams": [
            "dg-20",
            "an-07"
          ],
          "terms": [
            "incident-response",
            "containment"
          ],
          "refs": [
            "R15",
            "R14",
            "R01"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 12.10.1",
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
              "ref": "PCI DSS v4.0.1 Req. 12.10.2",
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
              "ref": "PCI DSS v4.0.1 Req. 12.10.6",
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
          "id": "containment",
          "level": "core",
          "terms": [
            "containment",
            "forensics",
            "tampering"
          ],
          "refs": [
            "R15",
            "R01"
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
                "bloom": "apply",
                "complexity": "low",
                "min": 15,
                "mode": "pair",
                "exampleFictional": true
              }
            },
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 12.10.4",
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
          "id": "forensics",
          "level": "core",
          "terms": [
            "forensics",
            "chain-of-custody",
            "pfi"
          ],
          "refs": [
            "R15",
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
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 10.5.1",
              "task": {
                "bloom": "apply",
                "complexity": "low",
                "min": 15,
                "mode": "pair",
                "exampleFictional": true
              }
            }
          ],
          "diagrams": [
            "dg-29"
          ]
        },
        {
          "id": "notification",
          "level": "core",
          "localRegulatorySlot": true,
          "terms": [
            "incident-response",
            "acquirer",
            "scheme"
          ],
          "refs": [
            "R01",
            "R15"
          ],
          "exampleFictional": true,
          "recs": [
            {
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 12.10.1",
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
        },
        {
          "id": "recovery",
          "level": "core",
          "terms": [
            "key-management",
            "bdk",
            "incident-response"
          ],
          "refs": [
            "R01",
            "R15"
          ],
          "exampleFictional": true,
          "recs": [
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
              "label": "mandatory",
              "ref": "PCI DSS v4.0.1 Req. 12.10.6",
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
        "dg-20"
      ],
      "animations": [
        "an-07"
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
          "key": "s-recap"
        },
        {
          "layout": "bullets",
          "key": "s-ioc"
        },
        {
          "layout": "bullets",
          "key": "s-lifecycle",
          "topic": "ir-lifecycle"
        },
        {
          "layout": "diagram",
          "key": "s-dg20",
          "diagram": "dg-20"
        },
        {
          "layout": "diagram",
          "key": "s-an07",
          "diagram": "an-07"
        },
        {
          "layout": "bullets",
          "key": "s-containment"
        },
        {
          "layout": "bullets",
          "key": "s-forensics"
        },
        {
          "layout": "bullets",
          "key": "s-notification"
        },
        {
          "layout": "bullets",
          "key": "s-local",
          "topic": "notification"
        },
        {
          "layout": "bullets",
          "key": "s-recovery"
        },
        {
          "layout": "summary",
          "key": "s-summary"
        }
      ]
    },
    {
      "id": "d5-m2",
      "session": 2,
      "objectives": [
        {
          "n": 1,
          "bloom": "analyze",
          "competencies": [
            "C3",
            "C8"
          ]
        },
        {
          "n": 2,
          "bloom": "analyze",
          "competencies": [
            "C8"
          ]
        }
      ],
      "blocks": [
        {
          "id": "b1",
          "kind": "case",
          "min": 30
        },
        {
          "id": "b2",
          "kind": "exercise",
          "min": 30,
          "exercise": "d5-ex1"
        }
      ],
      "topics": [],
      "diagrams": [
        "dg-21"
      ],
      "animations": [],
      "cases": [
        "cs-01",
        "cs-02",
        "cs-03",
        "cs-04",
        "cs-05"
      ],
      "scenarios": [
        "fs-03"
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
          "key": "s-compare"
        },
        {
          "layout": "diagram",
          "key": "s-dg21",
          "diagram": "dg-21"
        },
        {
          "layout": "bullets",
          "key": "s-patterns"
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
      "id": "d5-m3",
      "session": 3,
      "objectives": [
        {
          "n": 1,
          "bloom": "create",
          "competencies": [
            "C1",
            "C2",
            "C3",
            "C4",
            "C5",
            "C6",
            "C7",
            "C8"
          ]
        }
      ],
      "blocks": [
        {
          "id": "b1",
          "kind": "topics",
          "min": 10
        },
        {
          "id": "b2",
          "kind": "capstone",
          "min": 25
        },
        {
          "id": "b3",
          "kind": "test",
          "min": 25
        }
      ],
      "topics": [
        {
          "id": "future-trends",
          "level": "core",
          "terms": [
            "softpos",
            "mpoc",
            "tokenisation",
            "fraud"
          ],
          "refs": [
            "R06",
            "R07",
            "R27",
            "R21"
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
                "complexity": "low",
                "min": 20,
                "mode": "individual",
                "exampleFictional": true
              }
            }
          ]
        }
      ],
      "diagrams": [],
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
          "key": "s-trends",
          "topic": "future-trends"
        },
        {
          "layout": "bullets",
          "key": "s-trends2",
          "topic": "future-trends"
        },
        {
          "layout": "bullets",
          "key": "s-capstone"
        },
        {
          "layout": "bullets",
          "key": "s-test"
        },
        {
          "layout": "summary",
          "key": "s-summary"
        }
      ]
    },
    {
      "id": "d5-m4",
      "session": 4,
      "objectives": [
        {
          "n": 1,
          "bloom": "evaluate",
          "competencies": [
            "C6",
            "C7",
            "C8"
          ]
        }
      ],
      "blocks": [
        {
          "id": "b1",
          "kind": "presentations",
          "min": 48
        },
        {
          "id": "b2",
          "kind": "close",
          "min": 12
        }
      ],
      "topics": [],
      "diagrams": [],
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
          "key": "s-presentations"
        },
        {
          "layout": "bullets",
          "key": "s-rubric"
        },
        {
          "layout": "bullets",
          "key": "s-close"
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
      "id": "d5-ex1",
      "module": "d5-m2",
      "min": 30,
      "mode": "teams",
      "scenario": "fs-03",
      "fictional": true,
      "capstone": "S5",
      "drops": 3
    }
  ]
}
);
