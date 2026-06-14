from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"status": "PropEdge API Running"}

@app.get("/players")
def players():
    return [
        {
            "id": 1,
            "name": "Aaron Judge",
            "team": "Yankees",
            "last5": "4/5",
            "last10": "8/10",
            "last20": "15/20",
            "last30": "23/30",
            "homeRate": "82%",
            "awayRate": "61%",
            "bounceBack": "78%",
            "h2hAvg": ".333",
            "h2hHits": "12",
            "edge": "+12%",
            "pattern": "Hit → Miss → Hit → Miss"
        },
        {
            "id": 2,
            "name": "Lee Jung-hoo",
            "team": "Giants",
            "last5": "5/5",
            "last10": "9/10",
            "last20": "17/20",
            "last30": "25/30",
            "homeRate": "85%",
            "awayRate": "67%",
            "bounceBack": "81%",
            "h2hAvg": ".391",
            "h2hHits": "15",
            "edge": "+18%",
            "pattern": "Hot → Cold → Hot"
        }
    ]
@app.get("/player/{player_id}/gamelogs")
def player_gamelogs(player_id: int):

    if player_id == 1:

        return [
            {"date": "2026-05-01", "hits": 2, "homeAway": "home"},
            {"date": "2026-05-02", "hits": 0, "homeAway": "away"},
            {"date": "2026-05-03", "hits": 1, "homeAway": "home"},
            {"date": "2026-05-04", "hits": 3, "homeAway": "away"},
            {"date": "2026-05-05", "hits": 1, "homeAway": "home"},
            {"date": "2026-05-06", "hits": 0, "homeAway": "away"},
            {"date": "2026-05-07", "hits": 2, "homeAway": "home"},
            {"date": "2026-05-08", "hits": 1, "homeAway": "away"},
            {"date": "2026-05-09", "hits": 4, "homeAway": "home"},
            {"date": "2026-05-10", "hits": 2, "homeAway": "away"}
        ]

    if player_id == 2:

        return [
            {"date": "2026-05-01", "hits": 1, "homeAway": "away"},
            {"date": "2026-05-02", "hits": 1, "homeAway": "home"},
            {"date": "2026-05-03", "hits": 0, "homeAway": "away"},
            {"date": "2026-05-04", "hits": 0, "homeAway": "home"},
            {"date": "2026-05-05", "hits": 2, "homeAway": "away"},
            {"date": "2026-05-06", "hits": 3, "homeAway": "home"},
            {"date": "2026-05-07", "hits": 0, "homeAway": "away"},
            {"date": "2026-05-08", "hits": 1, "homeAway": "home"},
            {"date": "2026-05-09", "hits": 0, "homeAway": "away"},
            {"date": "2026-05-10", "hits": 2, "homeAway": "home"}
        ]

    return []
@app.get("/player/{player_id}/h2h")
def player_h2h(player_id: int):

    if player_id == 1:
        return {
            "pitcher": "Yamamoto",
            "atBats": 24,
            "hits": 9,
            "homeRuns": 2,
            "strikeouts": 5,
            "average": ".375"
        }

    if player_id == 2:
        return {
            "pitcher": "Kim",
            "atBats": 18,
            "hits": 4,
            "homeRuns": 1,
            "strikeouts": 7,
            "average": ".222"
        }

    return {}