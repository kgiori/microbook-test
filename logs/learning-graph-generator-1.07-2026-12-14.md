# Learning Graph Generator Session Log

- **Skill:** learning-graph-generator v1.07
- **Date:** 2026-12-14
- **Book:** Learning MicroBlocks

## Program versions

- `csv-to-json.py` v1.05
- `analyze-graph.py`, `taxonomy-distribution.py`, `add-taxonomy.py`,
  `validate-learning-graph.py`: copied from the skill package (no version
  string in the files)
- Python 3 (system) for the scripts; `jsonschema` in a temporary virtual
  environment for schema validation

## Steps

1. Course description check skipped: `quality_score: 98` (above 85).
2. Generated 318 concepts in `concept-list.md`. The user reviewed the list
   and approved it unchanged.
3. Wrote dependencies and taxonomy IDs into `learning-graph.csv`. The
   taxonomy was assigned at the same time as dependencies, so
   `add-taxonomy.py` was not needed.
4. `analyze-graph.py`: valid DAG, 0 cycles, 0 self-dependencies, 0 orphans,
   1 connected component, 13 foundational concepts, 48 terminal nodes
   (15.1%), 554 edges, average 1.82 dependencies, longest chain 19.
5. Taxonomy: 15 categories, largest is Sensors and Inputs at 10.1%.
6. Wrote `taxonomy-names.json`, `color-config.json` and `metadata.json`.
7. `csv-to-json.py` produced `learning-graph.json` with CIS scores. Top CIS
   concepts are foundational (Computer, Program, Microcontroller,
   Programming Language, Blocks-Based Language), so edge direction is
   correct.
8. `validate-learning-graph.py` passed against `learning-graph-schema.json`.
9. `taxonomy-distribution.py` wrote `taxonomy-distribution.md`.
10. Wrote `index.md` from the skill template and added the reports to the
    `mkdocs.yml` nav.
