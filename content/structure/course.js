/*@course-data kind=structure id=course lang=- */ (window.__CD = window.__CD || []).push(
{
  "courseId": "PTC-2026",
  "version": "1.0",
  "variant": "main",
  "contactHours": 20,
  "sessionMinutes": 60,
  "sessionsPerDay": 4,
  "days": [
    {
      "id": "d1",
      "n": 1,
      "band": "foundation",
      "file": "content/structure/d1.js"
    },
    {
      "id": "d2",
      "n": 2,
      "band": "intermediate",
      "file": "content/structure/d2.js"
    },
    {
      "id": "d3",
      "n": 3,
      "band": "intermediate",
      "file": "content/structure/d3.js"
    },
    {
      "id": "d4",
      "n": 4,
      "band": "advanced",
      "file": "content/structure/d4.js"
    },
    {
      "id": "d5",
      "n": 5,
      "band": "advanced",
      "file": "content/structure/d5.js"
    }
  ],
  "collections": [
    {
      "id": "diagrams",
      "file": "content/structure/diagrams.js"
    },
    {
      "id": "library",
      "file": "content/structure/library.js"
    },
    {
      "id": "assessment",
      "file": "content/structure/assessment.js"
    }
  ],
  "bands": [
    "foundation",
    "intermediate",
    "advanced"
  ],
  "schedule": [
    {
      "kind": "session",
      "n": 1,
      "min": 60
    },
    {
      "kind": "break",
      "min": 15
    },
    {
      "kind": "session",
      "n": 2,
      "min": 60
    },
    {
      "kind": "break",
      "min": 30
    },
    {
      "kind": "session",
      "n": 3,
      "min": 60
    },
    {
      "kind": "break",
      "min": 15
    },
    {
      "kind": "session",
      "n": 4,
      "min": 60
    }
  ],
  "competencies": [
    "C1",
    "C2",
    "C3",
    "C4",
    "C5",
    "C6",
    "C7",
    "C8"
  ],
  "outcomes": [
    {
      "n": 1,
      "bloom": "understand",
      "competencies": [
        "C1"
      ]
    },
    {
      "n": 2,
      "bloom": "analyze",
      "competencies": [
        "C2"
      ]
    },
    {
      "n": 3,
      "bloom": "analyze",
      "competencies": [
        "C3"
      ]
    },
    {
      "n": 4,
      "bloom": "apply",
      "competencies": [
        "C4"
      ]
    },
    {
      "n": 5,
      "bloom": "understand",
      "competencies": [
        "C5"
      ]
    },
    {
      "n": 6,
      "bloom": "evaluate",
      "competencies": [
        "C4",
        "C7"
      ]
    },
    {
      "n": 7,
      "bloom": "create",
      "competencies": [
        "C6"
      ]
    },
    {
      "n": 8,
      "bloom": "evaluate",
      "competencies": [
        "C7"
      ]
    },
    {
      "n": 9,
      "bloom": "analyze",
      "competencies": [
        "C3",
        "C8"
      ]
    },
    {
      "n": 10,
      "bloom": "create",
      "competencies": [
        "C8"
      ]
    }
  ],
  "assessment": {
    "preTest": {
      "items": 15,
      "perDay": 3,
      "mix": {
        "mcq": 12,
        "tf": 3
      },
      "graded": false
    },
    "moduleChecks": {
      "perModule": 3,
      "modules": [
        "d1-m1",
        "d1-m2",
        "d1-m3",
        "d1-m4",
        "d2-m1",
        "d2-m2",
        "d2-m3",
        "d2-m4",
        "d3-m1",
        "d3-m2",
        "d3-m3",
        "d3-m4",
        "d4-m1",
        "d4-m2",
        "d4-m3",
        "d4-m4",
        "d5-m1",
        "d5-m2"
      ]
    },
    "wrapUpQuiz": {
      "days": [
        "d1",
        "d2",
        "d3",
        "d4"
      ],
      "items": 6,
      "minutes": 10
    },
    "finalTest": {
      "items": 30,
      "minutes": 25,
      "perDay": 6,
      "mix": {
        "mcq": 18,
        "tf": 6,
        "scenario": 6
      },
      "passMark": 0.7,
      "module": "d5-m3"
    }
  },
  "capstone": {
    "sections": [
      {
        "id": "S1",
        "day": "d1",
        "exercises": [
          "d1-ex1"
        ],
        "weight": 15
      },
      {
        "id": "S2",
        "day": "d2",
        "exercises": [
          "d2-ex1"
        ],
        "weight": 20
      },
      {
        "id": "S3",
        "day": "d3",
        "exercises": [
          "d3-ex1",
          "d3-ex2"
        ],
        "weight": 20
      },
      {
        "id": "S4",
        "day": "d4",
        "exercises": [
          "d4-ex1",
          "d4-ex2"
        ],
        "weight": 20
      },
      {
        "id": "S5",
        "day": "d5",
        "exercises": [
          "d5-ex1"
        ],
        "weight": 15
      }
    ],
    "presentationWeight": 10,
    "scale": {
      "min": 0,
      "max": 4
    },
    "presentation": {
      "module": "d5-m4",
      "teams": 4,
      "minutesPerTeam": 12,
      "present": 8,
      "questions": 4
    }
  }
}
);
