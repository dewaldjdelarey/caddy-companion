# Future golf data foundation

Phase 1 persists only golfer profiles and settings. The following typed contracts are ready in `src/lib/caddy-domain.ts`; these tables and workflows are intentionally not created yet:

| Future data | Expected relationship |
| --- | --- |
| Courses | Curated course directory; each course owns tees. |
| Course tees | Course rating and slope; each tee owns its hole details. |
| Course holes | Hole number, par, stroke index, and tee-specific distance. |
| Rounds | Course and tee selection, owner, lifecycle status, and timestamps. |
| Round players | A round's participants, including non-account guests. |
| Hole scores | A participant's score for one hole. |
| Golf clubs | Owner-specific club type and measured carry distances. |
| Shot logs | Optional club and result detail linked to a round participant and hole. |
| Handicap records | Dated manual or calculated index history. |

Before a later phase creates these tables, define the account/guest access model, round invite lifecycle, course-data source, ownership policies, and score-validation rules together. Do not expose multiplayer records before those policies are tested.