# Fastest Bulk IBAN Checksum Validator in Node

make.fun bounty: **Fastest Bulk IBAN Checksum Validator in Node** ($2 pool, free entry).

Node program (`main.ts`, no dependencies) that validates bulk IBAN candidates with the ISO 13616 mod-97 checksum, printing `<CC> VALID` / `<CC> INVALID` per line (`XX INVALID` when fewer than two leading ASCII letters). Reads `/input/<id>.in` and writes `/output/<id>.out` in the harness; stdin to stdout locally (`node main.ts < sample.txt`).

[![make.fun](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9) ![rank](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/qvaultapp/makefun-iban-validator/rank.svg) ![reward](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/qvaultapp/makefun-iban-validator/reward.svg)

Entry for the [make.fun bounty](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9).
