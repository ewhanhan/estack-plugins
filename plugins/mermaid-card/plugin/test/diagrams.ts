/**
 * A diagram of each type that Mermaid has, by the name that it gives the type. Each has a
 * word that has to be in its drawing.
 */
export const DIAGRAMS = [
  {
    source:
      "flowchart-elk LR\n A[Start] --> B{Ok?}\n B -->|yes| C[Done]\n B -->|no| A",
    type: "flowchart-elk",
    word: "Start",
  },
  {
    source: "mindmap\n  root((Resources))\n    Docs\n      Guide\n    Tools",
    type: "mindmap",
    word: "Resources",
  },
  {
    source:
      "architecture\n    service src1(server)[Source 1]\n    service src2(server)[Source 2]\n    service src3(server)[Source 3]\n    service proc(server)[Processor]\n    src1:B --> T:proc\n    src2:B --> T:proc\n    src3:B --> T:proc\n    align row src1 src2 src3",
    type: "architecture",
    word: "Processor",
  },
  {
    source:
      'agentflow TB\n  check["Tests pass?"]@{ shape: decision }\n  ship["Ship it"]@{ shape: action }\n  fix["Fix the build"]@{ shape: task }\n  logs["Build logs"]@{ shape: refdoc }\n\n  check -- yes --> ship\n  check -- no --> fix\n  fix --x check\n  fix -.- logs',
    type: "agentflow",
    word: "Ship it",
  },
  {
    source:
      'c4-beta\n  person user "User"\n  softwareSystem app "App"\n  user --> app : "Uses"',
    type: "c4beta",
    word: "User",
  },
  {
    source:
      'C4Context\n  title Banking\n  Person(customer, "Customer", "Has an account")\n  System(bank, "Bank", "Keeps accounts")\n  Rel(customer, bank, "Uses")',
    type: "c4",
    word: "Customer",
  },
  {
    source: "kanban\n  column1[Column Title]\n    task1[Task Description]",
    type: "kanban",
    word: "Task Description",
  },
  {
    source:
      "classDiagram\n  Vehicle <|-- Car\n  class Car {\n    +int doors\n    +drive()\n  }",
    type: "classDiagram",
    word: "Vehicle",
  },
  {
    source: "erDiagram\n  CUSTOMER ||--o{ ORDER : places",
    type: "er",
    word: "CUSTOMER",
  },
  {
    source:
      "gantt\n    apple :a, 2017-07-20, 1w\n    banana :crit, b, 2017-07-23, 1d\n    cherry :active, c, after b a, 1d\n    kiwi   :d, 2017-07-20, until b c",
    type: "gantt",
    word: "banana",
  },
  {
    source: "info",
    type: "info",
    word: "13",
  },
  {
    source:
      'pie title Pets adopted by volunteers\n    "Dogs" : 386\n    "Cats" : 85\n    "Rats" : 15',
    type: "pie",
    word: "Dogs",
  },
  {
    source:
      "requirementDiagram\n  requirement login {\n    id: 1\n    text: People can sign in\n    risk: high\n    verifymethod: test\n  }",
    type: "requirement",
    word: "login",
  },
  {
    source:
      "sequenceDiagram\n  Alice->>Bob: Send an order\n  Bob-->>Alice: Thanks",
    type: "sequence",
    word: "Alice",
  },
  {
    source:
      "swimlane\n  subgraph Sales\n    lead[Find lead] --> quote[Send quote]\n  end",
    type: "swimlane",
    word: "Sales",
  },
  {
    source: "flowchart LR\n  A[Start] --> B{Ready?}\n  B -->|yes| C[(Store)]",
    type: "flowchart-v2",
    word: "Ready?",
  },
  {
    source:
      "timeline\n    title History of Social Media Platform\n    2002 : LinkedIn\n    2004 : Facebook : Google\n    2005 : YouTube\n    2006 : Twitter",
    type: "timeline",
    word: "LinkedIn",
  },
  {
    source: "gitGraph\n       commit\n       commit\n       commit",
    type: "gitGraph",
    word: "main",
  },
  {
    source:
      "stateDiagram-v2\n  [*] --> Idle\n  Idle --> Charging: plug in\n  Charging --> [*]",
    type: "stateDiagram",
    word: "Charging",
  },
  {
    source:
      "journey\n    title My working day\n    section Go to work\n      Make tea: 5: Me\n      Go upstairs: 3: Me\n      Do work: 1: Me, Cat\n    section Go home\n      Go downstairs: 5: Me\n      Sit down: 5: Me",
    type: "journey",
    word: "Make tea",
  },
  {
    source:
      "quadrantChart\n  x-axis Low effort --> High effort\n  y-axis Low value --> High value\n  quadrant-1 Plan\n  quadrant-2 Do\n  quadrant-3 Delegate\n  quadrant-4 Drop\n  Tests: [0.3, 0.8]",
    type: "quadrantChart",
    word: "Delegate",
  },
  {
    source:
      "sankey\n\nBio-conversion,Losses,26.862\n\nBio-conversion,Solid,280.322\n\nBio-conversion,Gas,81.144",
    type: "sankey",
    word: "Losses",
  },
  {
    source:
      'packet\ntitle UDP Packet\n+16: "Source Port"\n+16: "Destination Port"\n32-47: "Length"\n48-63: "Checksum"\n64-95: "Data (variable length)"',
    type: "packet",
    word: "Source Port",
  },
  {
    source:
      'xychart\n  title "An Example Chart"\n  x-axis ["90d", "60d", "30d", "7d", "1d", "Current"]\n  y-axis "Seconds" 0 --> 198.2\n  line "avg" [48.1, 41.5, 45.7, 72.8, 67.7, 59.9]\n  line "p50" [38.2, 36.8, 39.7, 54.5, 49.0, 38.4]\n  line "p95" [112.2, 75.3, 103.0, 177.0, 180.2, 109.4]',
    type: "xychart",
    word: "Seconds",
  },
  {
    source: "block\n  one two three",
    type: "block",
    word: "two",
  },
  {
    source:
      "eventmodeling\n\ntf 01 ui CartUI\ntf 02 cmd AddItem\ntf 03 evt ItemAdded",
    type: "eventmodeling",
    word: "CartUI",
  },
  {
    source:
      "treeView\n├── src/\n│   ├── index.ts\n│   └── utils.ts\n├── package.json\n└── README.md",
    type: "treeView",
    word: "utils.ts",
  },
  {
    source:
      '---\ntitle: "Grades"\n---\nradar\n  axis m["Math"], s["Science"], e["English"]\n  axis h["History"], g["Geography"], a["Art"]\n  curve a["Alice"]{85, 90, 80, 70, 75, 90}\n  curve b["Bob"]{70, 75, 85, 80, 90, 85}\n\n  max 100\n  min 0',
    type: "radar",
    word: "Science",
  },
  {
    source:
      "ishikawa\n  Blurry photo\n  Process\n    Out of focus\n  User\n    Shaky hands",
    type: "ishikawa",
    word: "Shaky hands",
  },
  {
    source:
      'treemap\n"Category A"\n    "Item A1": 10\n    "Item A2": 20\n"Category B"\n    "Item B1": 15\n    "Item B2": 25',
    type: "treemap",
    word: "Item A1",
  },
  {
    source:
      'railroad\n  greeting = sequence(terminal("Hello"), nonterminal("name")) ;',
    type: "railroad",
    word: "Hello",
  },
  {
    source: 'railroad-ebnf\ngreeting = "Hello" " " "World" ;',
    type: "railroadEbnf",
    word: "Hello",
  },
  {
    source:
      'railroad-abnf\ntitle "Phone Number"\n\nphone = [ "+" country-code ] subscriber ;\ncountry-code = 1*DIGIT ;\nsubscriber = 1*( DIGIT / "-" / " " ) ;',
    type: "railroadAbnf",
    word: "DIGIT",
  },
  {
    source:
      'railroad-peg\ntitle "Identifiers (keywords excluded)"\n\nIdentifier <- !Keyword Letter Letter* ;\nKeyword <- "if" / "else" / "while" ;\nLetter <- "a" / "b" / "c" / "_" ;',
    type: "railroadPeg",
    word: "Keyword",
  },
  {
    source: 'venn\n  set A["Alpha"]\n  set B["Beta"]\n  union A,B["AB"]',
    type: "venn",
    word: "Alpha",
  },
  {
    source:
      "wardley\n  title Tea shop\n  anchor Public [0.95, 0.63]\n  component Kettle [0.43, 0.35]\n  Public -> Kettle",
    type: "wardley",
    word: "Kettle",
  },
  {
    source:
      "cynefin\n  title Cynefin Framework\n\n  complex\n  complicated\n  clear\n  chaotic",
    type: "cynefin",
    word: "Complicated",
  },
  {
    source:
      'usecase\ndirection LR\nactor Customer("Customer")\nsystemBoundary "Order system"\n  Checkout("Place order")\nend\nCustomer --> Checkout',
    type: "usecase",
    word: "Customer",
  },
  {
    source:
      'json\ndatabase@{ view: collapsed }\n\n{\n  "app": "billing",\n  "status": "healthy",\n  "database": {\n    "host": "db.internal",\n    "port": 5432,\n    "replicas": 3\n  }\n}',
    type: "json",
    word: "billing",
  },
  {
    source:
      "yaml\ndirection LR\n\nname: deploy-docs\non:\n  push:\n    branches:\n      - develop\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: pnpm build",
    type: "yaml",
    word: "deploy-docs",
  },
  {
    source:
      "zenuml\n    title Annotators\n    @Actor Alice\n    @Database Bob\n    Alice->Bob: Hi Bob\n    Bob->Alice: Hi Alice",
    type: "zenuml",
    word: "Hi Bob",
  },
] as const;
