# Ararat Studio

Local A6.1 foundation for the Alaska GSoC 2027 Idea #14 challenge. The startup page reads the bundled YAML and displays the workflow name and counts. The document session, membership editing and export are exercised through tests. The visual canvas is a later milestone.

## Local setup

Use a Linux Node installation with npm in WSL. The tested environment used Node 24.22.3 and npm 11.6.2. The lockfile pins the approved stack, including `yaml` 2.8.2.

```sh
npm ci
npm test
npm run build
npm run dev
```

The expected startup counts are six services, two hyperedges and eight membership connections. Use `npm run typecheck` for TypeScript alone and `npm run test:watch` during development.

## Parser-only integration

The verifier expects a sibling checkout of Ararat at `818ce26f73e6c39e2f47ad7ff29b499b800b48ca`. Set `ARARAT_REPO` to override the location. Run from the Studio directory with the existing Pixi environment. The shell below uses the default sibling location.

```sh
export ARARAT_REPO="$(realpath ../Ararat)"
export ARARAT_ENV="$ARARAT_REPO/.pixi/envs/default"
export PATH="$ARARAT_ENV/bin:$PATH"
export MODULAR_HOME="$ARARAT_ENV/share/max"
export MOJO_PYTHON_LIBRARY="$ARARAT_ENV/lib/libpython3.14.so"
npm run test:parser
```

The test generates temporary files through the TypeScript session. PyYAML compares every field, scalar type and ordered collection with an independently constructed expectation. The existing Mojo inspection fixture checks parser acceptance and the normalized projection. The harness checks each response marker, including three deliberate failures. It never starts a workflow or connects to Neo4j.

The bundled asset is a byte copy of [Ararat's multisource workflow](https://github.com/KathiraveluLab/Ararat/blob/818ce26/workflows/multisource_fusion.yaml). The included Apache 2.0 license accompanies that source material. The unit fixtures come from the local A3.1 and A3.2 research archive. Git treats YAML as binary for line-ending conversion so the CRLF and BOM tests retain their input bytes.

## Design decisions

- **Authored document.** `DocumentSession` owns a private byte copy, the original typed tree and the current YAML Document. The projection is a detached copy. A future canvas can hold its coordinates and selection independently.
- **Identity.** YAML integers use BigInt. Quoted decimal strings resolve through the same signed 64-bit bounds. A service and edge can share the number 1 because their keys are `node:1` and `edge:1`. New references copy the service ID's value and quoting style.
- **Membership.** An edge owns two ordered lists. Each membership yields one link to or from the junction. Commands use a revision, edge, side and service. Replace also names the previous member. A failed candidate leaves the session intact.
- **Undo and export.** Each edit keeps a previous snapshot and the authorized endpoint change. Undo restores the snapshot and advances the revision. Export reconstructs the expected tree from the baseline and changes. A typed match with the baseline returns original bytes. Otherwise the session serializes, reparses and checks the entire result before returning it.
- **Data awareness.** `configuredInput` counts distinct JSON producers and describes the conditional input form. A source appearing on two edges counts once. Delivery and service compatibility remain unknown.

## Limits

This is a bounded YAML subset. Legacy scalar sources, cycles, explicit feedback overrides, unknown fields, multiline scalars and endpoint comments are read-only. Ambiguous scalar spellings, unsupported structures and invalid graph fields are rejected. The browser-side checks cannot establish every PyYAML interpretation or the size of Python-serialized JSON. Edited files can change presentation. The parser-only tests cover the supplied corpus. Browser downloads, visual editing and cross-browser behavior remain future acceptance work.

## AI assistance

OpenAI Codex drafted the initial project configuration, document and domain code, test harness and this documentation, and ran the local verification commands. The design follows the applicant's approved research specifications. The applicant should review the implementation, repeat the tests personally and disclose actual assistance before any submission.
