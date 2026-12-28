# Changelog

## [0.47.3](https://github.com/thaynes43/cigar-journal/compare/v0.47.2...v0.47.3) (2026-12-28)


### Bug Fixes

* **crawler:** one failing shop no longer fails the whole fleet run (OP1545) ([#345](https://github.com/thaynes43/cigar-journal/issues/345)) ([91cb57a](https://github.com/thaynes43/cigar-journal/commit/91cb57a0f5267373151d99054955b16b68f76974))

## [0.47.2](https://github.com/thaynes43/cigar-journal/compare/v0.47.1...v0.47.2) (2026-09-23)


### Bug Fixes

* **mcp:** expire idle sessions and answer 404 for unknown session ids ([#340](https://github.com/thaynes43/cigar-journal/issues/340)) ([8363777](https://github.com/thaynes43/cigar-journal/commit/8363777dc2ea7d78abb3b447bda282762a69bff4))

## [0.47.1](https://github.com/thaynes43/cigar-journal/compare/v0.47.0...v0.47.1) (2026-09-22)


### Bug Fixes

* **web:** ash that reads as ash, and a share card with less dead orange ([#337](https://github.com/thaynes43/cigar-journal/issues/337)) ([25edc62](https://github.com/thaynes43/cigar-journal/commit/25edc628cb624b7bc0260ee8b6732dbec2c13376))

## [0.47.0](https://github.com/thaynes43/cigar-journal/compare/v0.46.1...v0.47.0) (2026-09-22)


### Features

* **web:** the house seal — brand token, favicon and app icon, header mark, burn line redraw with the seal on its band, and OpenGraph share cards ([#335](https://github.com/thaynes43/cigar-journal/issues/335)) ([6f46f4e](https://github.com/thaynes43/cigar-journal/commit/6f46f4ee9546d78be655cf2e41dc99725302da55))

## [0.46.1](https://github.com/thaynes43/cigar-journal/compare/v0.46.0...v0.46.1) (2026-09-22)


### Bug Fixes

* **mcp,web:** agents set approximatePosition from the user's framing; the burn line draws the positions it has ([#333](https://github.com/thaynes43/cigar-journal/issues/333)) ([bc24b37](https://github.com/thaynes43/cigar-journal/commit/bc24b370b6bbe3d9a668bf2b3a4de6efbceec37d))

## [0.46.0](https://github.com/thaynes43/cigar-journal/compare/v0.45.2...v0.46.0) (2026-09-19)


### Features

* **oauth:** service tokens can be minted with no expiry (ADR-011 amendment) ([#331](https://github.com/thaynes43/cigar-journal/issues/331)) ([d3ae586](https://github.com/thaynes43/cigar-journal/commit/d3ae58607b8d825d62aeb0f854504acd1cb9ecdc))


### Bug Fixes

* **photos:** a drop caption or kind change survives leaving the page ([#329](https://github.com/thaynes43/cigar-journal/issues/329)) ([eac9f14](https://github.com/thaynes43/cigar-journal/commit/eac9f14b1a8489bb5c6fd39b31585fabf7e43854))

## [0.45.2](https://github.com/thaynes43/cigar-journal/compare/v0.45.1...v0.45.2) (2026-09-11)


### Bug Fixes

* **photos:** align MCP file contract and handle malformed drop uploads ([#324](https://github.com/thaynes43/cigar-journal/issues/324)) ([dd954ee](https://github.com/thaynes43/cigar-journal/commit/dd954ee862e51d64fc51826955722164a2f31cfb))

## [0.45.1](https://github.com/thaynes43/cigar-journal/compare/v0.45.0...v0.45.1) (2026-09-10)


### Bug Fixes

* liked needs the user's words — the MCP drops an unevidenced liked, and ♥ means Favorite only ([#322](https://github.com/thaynes43/cigar-journal/issues/322)) ([2d4fc5f](https://github.com/thaynes43/cigar-journal/commit/2d4fc5fd83ea01be91bf0503f4af59f8d127f463))
* **mcp:** the image argument takes the local path a host asks for — ChatGPT Work uploads it, our copy forbade it ([#321](https://github.com/thaynes43/cigar-journal/issues/321)) ([40b2424](https://github.com/thaynes43/cigar-journal/commit/40b2424fdace8613918733b0af300f10ca362b46))

## [0.45.0](https://github.com/thaynes43/cigar-journal/compare/v0.44.2...v0.45.0) (2026-09-07)


### Features

* **photos:** a drop keeps every link it has issued — a continue mints, it no longer rotates ([#316](https://github.com/thaynes43/cigar-journal/issues/316)) ([#317](https://github.com/thaynes43/cigar-journal/issues/317)) ([143e7e0](https://github.com/thaynes43/cigar-journal/commit/143e7e0ba11f84663cd2bdca665b863f626f989a))

## [0.44.2](https://github.com/thaynes43/cigar-journal/compare/v0.44.1...v0.44.2) (2026-09-07)


### Bug Fixes

* **crawler:** vendor error lines carry the fetch cause chain (CERT_HAS_EXPIRED, not "fetch failed") ([#313](https://github.com/thaynes43/cigar-journal/issues/313)) ([897bbe1](https://github.com/thaynes43/cigar-journal/commit/897bbe1dc913f4c4958a533acd2c3d026a94fba3))
* **photos:** log every drop-link upload and correlate it with the MCP intake that minted the link ([#315](https://github.com/thaynes43/cigar-journal/issues/315)) ([276bec2](https://github.com/thaynes43/cigar-journal/commit/276bec223e82f4c668109aaca45b4fd21e9a3201))

## [0.44.1](https://github.com/thaynes43/cigar-journal/compare/v0.44.0...v0.44.1) (2026-09-07)


### Bug Fixes

* **mcp:** a forwarded attachment is a normal outcome now — copy stops saying no client forwards ([#202](https://github.com/thaynes43/cigar-journal/issues/202)) ([#311](https://github.com/thaynes43/cigar-journal/issues/311)) ([8f3642d](https://github.com/thaynes43/cigar-journal/commit/8f3642deb5b18224c4b4ed60f6a2d5152affac46))

## [0.44.0](https://github.com/thaynes43/cigar-journal/compare/v0.43.1...v0.44.0) (2026-09-07)


### Features

* **crawler:** the seed/offers walk resumes from vendors.crawl_cursor — a page budget is a chunk, not a wall ([#270](https://github.com/thaynes43/cigar-journal/issues/270)) ([#309](https://github.com/thaynes43/cigar-journal/issues/309)) ([5d63417](https://github.com/thaynes43/cigar-journal/commit/5d634170b0c963755cd4b1ae49abe4d657d2bf51))

## [0.43.1](https://github.com/thaynes43/cigar-journal/compare/v0.43.0...v0.43.1) (2026-09-06)


### Bug Fixes

* **crawler:** the fleet offers walk reported a spent page budget as thousands of fetch errors, hiding Small Batch's real zero ([#270](https://github.com/thaynes43/cigar-journal/issues/270)) ([#307](https://github.com/thaynes43/cigar-journal/issues/307)) ([a7ccc0c](https://github.com/thaynes43/cigar-journal/commit/a7ccc0c22a99e680f38367e8672669043e72f8f7))

## [0.43.0](https://github.com/thaynes43/cigar-journal/compare/v0.42.0...v0.43.0) (2026-09-06)


### Features

* **domain,mcp:** a photo drop is one session's; get_photo_drop reads without rotating; honest expiry copy ([#302](https://github.com/thaynes43/cigar-journal/issues/302)) ([#304](https://github.com/thaynes43/cigar-journal/issues/304)) ([6dc1e95](https://github.com/thaynes43/cigar-journal/commit/6dc1e956c0e0d2b218aeea7b1fa2d24d03d6589c))


### Bug Fixes

* **domain:** search_cigars resolves brand abbreviations through the registry aliases ([#303](https://github.com/thaynes43/cigar-journal/issues/303)) ([#305](https://github.com/thaynes43/cigar-journal/issues/305)) ([e070805](https://github.com/thaynes43/cigar-journal/commit/e07080579eac1e9fcbb4b83ea5c0a3040a4e4212))

## [0.42.0](https://github.com/thaynes43/cigar-journal/compare/v0.41.0...v0.42.0) (2026-09-03)


### Features

* **crawler,db:** reviewer archive cursor — the halfwheel back catalogue drains across nightly runs ([#199](https://github.com/thaynes43/cigar-journal/issues/199)) ([#299](https://github.com/thaynes43/cigar-journal/issues/299)) ([8f4e598](https://github.com/thaynes43/cigar-journal/commit/8f4e598f279bb80145aec17b01627c8732e4d94c))


### Bug Fixes

* **domain,crawler:** packaging never identity in the journal resolver; assortments refused ([#164](https://github.com/thaynes43/cigar-journal/issues/164)) ([#301](https://github.com/thaynes43/cigar-journal/issues/301)) ([f245da8](https://github.com/thaynes43/cigar-journal/commit/f245da828f4447ecdc79bbd7b0038730f253148d))

## [0.41.0](https://github.com/thaynes43/cigar-journal/compare/v0.40.1...v0.41.0) (2026-09-03)


### Features

* **crawler:** halfwheel reviewer adapter — review observations, no minting (ADR-013 slice 2a) ([#199](https://github.com/thaynes43/cigar-journal/issues/199)) ([#296](https://github.com/thaynes43/cigar-journal/issues/296)) ([00082d3](https://github.com/thaynes43/cigar-journal/commit/00082d33871d1fab2a76072b8f1ca58d83f0904d))
* **db,domain,mcp,web:** photos default to cigar, and the multi-photo review holds end to end ([#287](https://github.com/thaynes43/cigar-journal/issues/287), [#288](https://github.com/thaynes43/cigar-journal/issues/288)) ([#291](https://github.com/thaynes43/cigar-journal/issues/291)) ([e1498d8](https://github.com/thaynes43/cigar-journal/commit/e1498d8ef231dc8493bb185c09b28bfdb3bf128c))
* **db,domain,mcp,web:** smoke timing — startedAt/endedAt with a derived duration (ADR-016) ([#289](https://github.com/thaynes43/cigar-journal/issues/289)) ([#295](https://github.com/thaynes43/cigar-journal/issues/295)) ([5dfcb2a](https://github.com/thaynes43/cigar-journal/commit/5dfcb2a8dcf18dbaece69facb1b5b01585b78c31))
* **domain,mcp,web:** critic and journal score surfaces — labeled aggregates with counts (ADR-013 slice 2b, DESIGN-006) ([#199](https://github.com/thaynes43/cigar-journal/issues/199)) ([#297](https://github.com/thaynes43/cigar-journal/issues/297)) ([f36cb25](https://github.com/thaynes43/cigar-journal/commit/f36cb252dff660b1538761e438ee58cc4078c689))
* **domain,mcp:** family rows and vitola specialization; update_purchase re-point (ADR-017) ([#294](https://github.com/thaynes43/cigar-journal/issues/294)) ([b1c1a51](https://github.com/thaynes43/cigar-journal/commit/b1c1a5159bed8a855918d5d18b5f1834b040c1d6))


### Bug Fixes

* **crawler:** cigarworld page errors, small batch variant prices + enrich errors, posture alignment ([#270](https://github.com/thaynes43/cigar-journal/issues/270)) ([#298](https://github.com/thaynes43/cigar-journal/issues/298)) ([162f8f2](https://github.com/thaynes43/cigar-journal/commit/162f8f2b91c760840b0e88e70958f893b82928c2))
* **web:** ledger column rule and shelf-repeats-grid rule — go-live sweep residue ([#219](https://github.com/thaynes43/cigar-journal/issues/219)) ([#292](https://github.com/thaynes43/cigar-journal/issues/292)) ([08552ea](https://github.com/thaynes43/cigar-journal/commit/08552eaa557ac376da68d97068d189f268285bd5))

## [0.40.1](https://github.com/thaynes43/cigar-journal/compare/v0.40.0...v0.40.1) (2026-09-02)


### Bug Fixes

* **crawler,db:** a bare Fox/Cigarworld/J.J. Fox listing is a single — impliedPackaging + backfill 0035 (DESIGN-005) ([#282](https://github.com/thaynes43/cigar-journal/issues/282)) ([dbe8666](https://github.com/thaynes43/cigar-journal/commit/dbe866694ef10ce07d782a8b0ab55e1a858385d7))
* **db,crawler,mcp:** guard every pool against a Postgres that goes away; embedded-PG teardown cannot hang ([#284](https://github.com/thaynes43/cigar-journal/issues/284)) ([6d21da1](https://github.com/thaynes43/cigar-journal/commit/6d21da1))

## [0.40.0](https://github.com/thaynes43/cigar-journal/compare/v0.39.1...v0.40.0) (2026-09-02)


### Features

* **web,domain:** prices by packaging — tiered Price section, from-per-stick tiles, bestSingle (DESIGN-005) ([#280](https://github.com/thaynes43/cigar-journal/issues/280)) ([fa55c5f](https://github.com/thaynes43/cigar-journal/commit/fa55c5f536185a6acd958353998b4e3122eeb47c))

## [0.39.1](https://github.com/thaynes43/cigar-journal/compare/v0.39.0...v0.39.1) (2026-09-02)


### Bug Fixes

* **crawler:** probe-driven corrections — Montefortuna singles, J.J. Fox humidification, product-child probe bias, OpenGraph packaging ([#270](https://github.com/thaynes43/cigar-journal/issues/270)) ([#278](https://github.com/thaynes43/cigar-journal/issues/278)) ([23298c3](https://github.com/thaynes43/cigar-journal/commit/23298c3151c3b7cd4f189e7216c89d4bd84ba971))

## [0.39.0](https://github.com/thaynes43/cigar-journal/compare/v0.38.0...v0.39.0) (2026-09-02)


### Features

* **crawler:** Habanos picture sources — Montefortuna, EGM, Cigarworld.de, J.J. Fox (tiers 2–5); photo source/rewrite, ProductGroup, json-ld-category (ADR-015) ([#277](https://github.com/thaynes43/cigar-journal/issues/277)) ([e24ae43](https://github.com/thaynes43/cigar-journal/commit/e24ae431105432f6657980fe6f6b2e6d0491102c))
* **crawler:** vendor tiers — --all-enabled in tier order, tier-aware drain, higher-tier photo replacement, display gate (ADR-015) ([#275](https://github.com/thaynes43/cigar-journal/issues/275)) ([5b2a2d7](https://github.com/thaynes43/cigar-journal/commit/5b2a2d7664e4b010a468a6e41f2756949fcea722))

## [0.38.0](https://github.com/thaynes43/cigar-journal/compare/v0.37.0...v0.38.0) (2026-09-02)


### Features

* **crawler:** OpenGraph/microdata product extractor and keywords-meta category for 2 Guys ([#252](https://github.com/thaynes43/cigar-journal/issues/252)) ([#271](https://github.com/thaynes43/cigar-journal/issues/271)) ([4c122e8](https://github.com/thaynes43/cigar-journal/commit/4c122e8199131ed488b832917a0d6ba570c33b6d))


### Bug Fixes

* **crawler:** Small Batch adapter matches the live site; zero JSON-LD prices are unknown, not $0 ([#270](https://github.com/thaynes43/cigar-journal/issues/270)) ([#274](https://github.com/thaynes43/cigar-journal/issues/274)) ([08d99b2](https://github.com/thaynes43/cigar-journal/commit/08d99b2c8d633c6c2675a9322bf189fdb1dbc706))
* **domain:** deleteSmoke removes its photo objects; kind changes through the drop are audited ([#264](https://github.com/thaynes43/cigar-journal/issues/264), [#267](https://github.com/thaynes43/cigar-journal/issues/267)) ([#268](https://github.com/thaynes43/cigar-journal/issues/268)) ([853830d](https://github.com/thaynes43/cigar-journal/commit/853830d2763049f2b22f01b32dac44cf765dcb98))

## [0.37.0](https://github.com/thaynes43/cigar-journal/compare/v0.36.1...v0.37.0) (2026-09-02)


### Features

* photo drop (ADR-014) and the journal link verdict — Atabey Black Ritos ≠ Atabey Ritos ([#265](https://github.com/thaynes43/cigar-journal/issues/265)) ([11913db](https://github.com/thaynes43/cigar-journal/commit/11913db32b7c2295ab448ef9a6a51b3965b49386))

## [0.36.1](https://github.com/thaynes43/cigar-journal/compare/v0.36.0...v0.36.1) (2026-09-01)


### Bug Fixes

* **crawler:** a listing may not bind a sibling whose vitola it never compared ([#260](https://github.com/thaynes43/cigar-journal/issues/260)) ([0f487c3](https://github.com/thaynes43/cigar-journal/commit/0f487c3c480b704b63a0c8d1d1428f7462a3d583))

## [0.36.0](https://github.com/thaynes43/cigar-journal/compare/v0.35.0...v0.36.0) (2026-09-01)


### Features

* **mcp:** rename_registry_entity — an audited display-name fix for the registry ([#257](https://github.com/thaynes43/cigar-journal/issues/257)) ([b7cab36](https://github.com/thaynes43/cigar-journal/commit/b7cab36f0c0fcea0939d511ea86fc30f62c87787)), closes [#196](https://github.com/thaynes43/cigar-journal/issues/196)


### Bug Fixes

* **db:** 0031 returns the reasonless bulk agent verdicts to the crawler ([#245](https://github.com/thaynes43/cigar-journal/issues/245)) ([#259](https://github.com/thaynes43/cigar-journal/issues/259)) ([ddac78b](https://github.com/thaynes43/cigar-journal/commit/ddac78bb259f59828d015e307d60d4fdffd77889))

## [0.35.0](https://github.com/thaynes43/cigar-journal/compare/v0.34.0...v0.35.0) (2026-09-01)


### Features

* **mcp:** record_purchase_batch — one haul, per-item results ([#255](https://github.com/thaynes43/cigar-journal/issues/255)) ([bbae2e8](https://github.com/thaynes43/cigar-journal/commit/bbae2e853c0c67f764acb76a49bf94e152b33d70))
* **mcp:** set_listing_match_status records why a listing was unmatched ([#254](https://github.com/thaynes43/cigar-journal/issues/254)) ([444d9fc](https://github.com/thaynes43/cigar-journal/commit/444d9fc881795686ee063aec802b17336cceb15e))


### Bug Fixes

* **crawler:** 2 Guys products are root-level product-code slugs, not /store/ ([#250](https://github.com/thaynes43/cigar-journal/issues/250)) ([4945cbe](https://github.com/thaynes43/cigar-journal/commit/4945cbec20b791aa4a67d3da7e54d35d1a2187f2)), closes [#217](https://github.com/thaynes43/cigar-journal/issues/217)
* **domain:** the identity guard reads spellings, and the ranking stops demoting better matches ([#249](https://github.com/thaynes43/cigar-journal/issues/249)) ([67b0c1a](https://github.com/thaynes43/cigar-journal/commit/67b0c1ad22f3090cb8e15c613d468dcc24e71ac5)), closes [#237](https://github.com/thaynes43/cigar-journal/issues/237)
* **web:** name the public journal index in an h1 ([#253](https://github.com/thaynes43/cigar-journal/issues/253)) ([4e384d1](https://github.com/thaynes43/cigar-journal/commit/4e384d1055adbcacb924fe82427127faac1c9ef2))
* **web:** one hero plate for every cigar; honest empty-catalog line ([#256](https://github.com/thaynes43/cigar-journal/issues/256)) ([ebff43e](https://github.com/thaynes43/cigar-journal/commit/ebff43ecdf9f41e4a8e0e74b82599bdb237fc20a))

## [0.34.0](https://github.com/thaynes43/cigar-journal/compare/v0.33.0...v0.34.0) (2026-09-01)


### Features

* **crawler:** seed the Wikidata taxonomy from the 2026-09-01 prod probe ([#246](https://github.com/thaynes43/cigar-journal/issues/246)) ([648ff3c](https://github.com/thaynes43/cigar-journal/commit/648ff3c01fe8a24bd80a7a1c252122d63a5a79b6)), closes [#127](https://github.com/thaynes43/cigar-journal/issues/127)


### Bug Fixes

* **crawler:** the enrich drain may claim a reasonless agent unmatch ([#247](https://github.com/thaynes43/cigar-journal/issues/247)) ([e3d5607](https://github.com/thaynes43/cigar-journal/commit/e3d5607a240825284ca20c17bfac2c1813e09b3f)), closes [#245](https://github.com/thaynes43/cigar-journal/issues/245)
* **crawler:** the enrich prefilter joins matching v2; a zero-fetch look stops spending the vendor budget ([#244](https://github.com/thaynes43/cigar-journal/issues/244)) ([6bbd136](https://github.com/thaynes43/cigar-journal/commit/6bbd136aed6a7d48bc45cc6c2a3e79fa59e4c06a))
* **db:** ambient pool swallows teardown races like the test harness ([#174](https://github.com/thaynes43/cigar-journal/issues/174)) ([#238](https://github.com/thaynes43/cigar-journal/issues/238)) ([63b23a1](https://github.com/thaynes43/cigar-journal/commit/63b23a1a17454dc17c87f473cdf7b5f8a373b6ff))
* **domain:** the catalog cursor's ordering key is typed by its sort ([#229](https://github.com/thaynes43/cigar-journal/issues/229)) ([#242](https://github.com/thaynes43/cigar-journal/issues/242)) ([0e74318](https://github.com/thaynes43/cigar-journal/commit/0e743185c8ef84361af01bd740b8748903d8475c))
* **taxonomy:** resolve brandId in the ancestry check so an unknown marca is a field error ([#243](https://github.com/thaynes43/cigar-journal/issues/243)) ([da44fe4](https://github.com/thaynes43/cigar-journal/commit/da44fe4ffbfa71e4eff74ebaa78f87ed795af864))
* **web:** edge gate 307s the product-photo and brand-image routes ([#241](https://github.com/thaynes43/cigar-journal/issues/241)) ([f2b5284](https://github.com/thaynes43/cigar-journal/commit/f2b52843a1457cc48d9450651f4ea73fe5801d8a))
* **web:** the five independent [#219](https://github.com/thaynes43/cigar-journal/issues/219) deltas — offerHistory, journal h1, admin labels, dead tile, redirect test ([#248](https://github.com/thaynes43/cigar-journal/issues/248)) ([bbdb1d1](https://github.com/thaynes43/cigar-journal/commit/bbdb1d1f435aa0eb1dc468659ad68f5188c23f27))

## [0.33.0](https://github.com/thaynes43/cigar-journal/compare/v0.32.1...v0.33.0) (2026-09-01)


### Features

* **mcp:** record_purchase gains confirmedDistinct; photo guidance states the same-turn rule ([#232](https://github.com/thaynes43/cigar-journal/issues/232)) ([e89001b](https://github.com/thaynes43/cigar-journal/commit/e89001bc3077836870a3773901acda51f087ccd2))


### Bug Fixes

* **crawler:** enrich candidate matching rides matching v2; drain 10→50 ([#236](https://github.com/thaynes43/cigar-journal/issues/236)) ([b963954](https://github.com/thaynes43/cigar-journal/commit/b96395460b74b5fd7e5de9465e6a0d8894ae79ab))
* **domain:** word identity tokens never silently strong-link (Face≠Bride) ([#235](https://github.com/thaynes43/cigar-journal/issues/235)) ([b0043ae](https://github.com/thaynes43/cigar-journal/commit/b0043aeed18abcdbe7160523a3180eb33cde5ccc))

## [0.32.1](https://github.com/thaynes43/cigar-journal/compare/v0.32.0...v0.32.1) (2026-08-31)


### Bug Fixes

* **crawler:** approved-list import never asserts a market focus ([#210](https://github.com/thaynes43/cigar-journal/issues/210)) ([#225](https://github.com/thaynes43/cigar-journal/issues/225)) ([21d28a4](https://github.com/thaynes43/cigar-journal/commit/21d28a43b6f02752658d110f2e823d299ec0c099))
* **domain:** malformed external ids answer as not-found everywhere ([#206](https://github.com/thaynes43/cigar-journal/issues/206)) ([#228](https://github.com/thaynes43/cigar-journal/issues/228)) ([dd23d2a](https://github.com/thaynes43/cigar-journal/commit/dd23d2a33036b04bfbc7af0538912913e6cd876c))
* **taxonomy:** mint emits folded alias keys only; clean legacy keys and Padrón's slug (migration 0029) ([#227](https://github.com/thaynes43/cigar-journal/issues/227)) ([a2b0b9e](https://github.com/thaynes43/cigar-journal/commit/a2b0b9e0af058a61dedf85ec22e4f7cd7043f12d))

## [0.32.0](https://github.com/thaynes43/cigar-journal/compare/v0.31.1...v0.32.0) (2026-08-31)


### Features

* **reviews:** review observations, source kinds, blend aggregates (migration 0028, ADR-013 slice 1) ([#222](https://github.com/thaynes43/cigar-journal/issues/222)) ([dcebdb1](https://github.com/thaynes43/cigar-journal/commit/dcebdb1531971136965842e0b6960c0d681e1982))

## [0.31.1](https://github.com/thaynes43/cigar-journal/compare/v0.31.0...v0.31.1) (2026-08-31)


### Bug Fixes

* **taxonomy:** mint-time slugs fold accents — clean URL keys for new registry rows ([#220](https://github.com/thaynes43/cigar-journal/issues/220)) ([27f9f0b](https://github.com/thaynes43/cigar-journal/commit/27f9f0be3c54c5c034879f90b71a4f6d3680cab8))

## [0.31.0](https://github.com/thaynes43/cigar-journal/compare/v0.30.0...v0.31.0) (2026-08-31)


### Features

* **mcp:** taxonomy curation verbs — registry minting, assignment, worklists (ADR-012 Wave 3) ([#214](https://github.com/thaynes43/cigar-journal/issues/214)) ([1d77916](https://github.com/thaynes43/cigar-journal/commit/1d77916339fba38a81c8f0f16adabfdaeb4dd8e5))
* **web:** catalog hierarchy and slicing (DESIGN-004, ADR-012 Wave 4) ([#215](https://github.com/thaynes43/cigar-journal/issues/215)) ([acddde5](https://github.com/thaynes43/cigar-journal/commit/acddde5531bdb57373bccdcfec1942909295a023))

## [0.30.0](https://github.com/thaynes43/cigar-journal/compare/v0.29.0...v0.30.0) (2026-08-31)


### Features

* **catalog:** matching v2 — alias-anchored resolution and structured write paths (migration 0027, ADR-012 Wave 2) ([#212](https://github.com/thaynes43/cigar-journal/issues/212)) ([a7e950a](https://github.com/thaynes43/cigar-journal/commit/a7e950a452b50f440ea97ecf98e0563af5f7af93))

## [0.29.0](https://github.com/thaynes43/cigar-journal/compare/v0.28.1...v0.29.0) (2026-08-31)


### Features

* **db:** taxonomy registries — brands, lines, blends, blenders (migration 0026, ADR-012) ([#208](https://github.com/thaynes43/cigar-journal/issues/208)) ([94d39df](https://github.com/thaynes43/cigar-journal/commit/94d39df1009cc4efcce2bbf99ab87dca67b46913))


### Bug Fixes

* **enrichment:** evidenced market, write authority, lane lock, per-request liveness ([#170](https://github.com/thaynes43/cigar-journal/issues/170), [#157](https://github.com/thaynes43/cigar-journal/issues/157), [#155](https://github.com/thaynes43/cigar-journal/issues/155), [#185](https://github.com/thaynes43/cigar-journal/issues/185)) ([#192](https://github.com/thaynes43/cigar-journal/issues/192)) ([88196bc](https://github.com/thaynes43/cigar-journal/commit/88196bc8fb44000b664b5e31d3a79cedf8c2ddf7))
* **mcp,web:** malformed-id 404s on delete/get_smoke; strict published photo schema ([#202](https://github.com/thaynes43/cigar-journal/issues/202) exp 1) ([#204](https://github.com/thaynes43/cigar-journal/issues/204)) ([9177a1c](https://github.com/thaynes43/cigar-journal/commit/9177a1cc27ee151fe0825010e9ebe263b3e23b94))
* **mcp:** gap-fill invariant per [#177](https://github.com/thaynes43/cigar-journal/issues/177) ruling — two-call primary, entry never traded for enrichment ([#188](https://github.com/thaynes43/cigar-journal/issues/188)) ([54176cb](https://github.com/thaynes43/cigar-journal/commit/54176cb8232d13b6324cd4f8c448c58367f7ac74))

## [0.28.1](https://github.com/thaynes43/cigar-journal/compare/v0.28.0...v0.28.1) (2026-08-31)


### Bug Fixes

* **crawler:** bound brand-image downloads before buffering ([#197](https://github.com/thaynes43/cigar-journal/issues/197)) ([be15ac1](https://github.com/thaynes43/cigar-journal/commit/be15ac17021941241fedeb5db2c6c61aba988ed3))
* **mcp:** upload link is the photo flow — validate before consuming, 24h TTL, honest errors ([#203](https://github.com/thaynes43/cigar-journal/issues/203)) ([b212674](https://github.com/thaynes43/cigar-journal/commit/b21267451ec10a4c4698681c42167db18457d606))
* **web:** agent-run console pages past 100 rows ([#173](https://github.com/thaynes43/cigar-journal/issues/173)) ([#194](https://github.com/thaynes43/cigar-journal/issues/194)) ([d3ddfe5](https://github.com/thaynes43/cigar-journal/commit/d3ddfe5616947322c4705e2dc1b1df6451404001))
* **web:** malformed public ids 404; journal photo caching becomes revocable ([#200](https://github.com/thaynes43/cigar-journal/issues/200)) ([483b4e8](https://github.com/thaynes43/cigar-journal/commit/483b4e8bda0b05c1d0113d1903180d080c2ac5ad))

## [0.28.0](https://github.com/thaynes43/cigar-journal/compare/v0.27.1...v0.28.0) (2026-08-30)


### Features

* **crawler:** per-vendor enrichment budgets — a vendor's catalogue is partial ([#158](https://github.com/thaynes43/cigar-journal/issues/158)) ([#181](https://github.com/thaynes43/cigar-journal/issues/181)) ([25358e5](https://github.com/thaynes43/cigar-journal/commit/25358e548a63e8ffb2977e04fdb6a0e61076a5fd))
* **oauth:** mint curation-scoped service tokens behind --allow-curation ([#178](https://github.com/thaynes43/cigar-journal/issues/178)) ([6467b25](https://github.com/thaynes43/cigar-journal/commit/6467b259ffc4c39c04628e8596b35517b591b30a))


### Bug Fixes

* **crawler:** 2 Guys product gate matches gift-registry pages ([#179](https://github.com/thaynes43/cigar-journal/issues/179)) ([c09dba8](https://github.com/thaynes43/cigar-journal/commit/c09dba8f138eed3c1972ea8a153234f280cb52c4))
* **db:** swallow the embedded-Postgres teardown race that failed green runs ([#180](https://github.com/thaynes43/cigar-journal/issues/180)) ([6b07b22](https://github.com/thaynes43/cigar-journal/commit/6b07b22fbb725ddc24ed130f66866e3874dc66bf))
* **mcp:** diagnose add_smoke_photo delivery instead of silently falling back ([#184](https://github.com/thaynes43/cigar-journal/issues/184)) ([a0d8390](https://github.com/thaynes43/cigar-journal/commit/a0d8390587903e0888c1602d327d30f7009ec81f))

## [0.27.1](https://github.com/thaynes43/cigar-journal/compare/v0.27.0...v0.27.1) (2026-08-30)


### Bug Fixes

* **web:** acknowledge a display-name save and refresh the header at once ([#175](https://github.com/thaynes43/cigar-journal/issues/175)) ([ba291c4](https://github.com/thaynes43/cigar-journal/commit/ba291c484c2845289d2fb5aba56a94bd1baad089))

## [0.27.0](https://github.com/thaynes43/cigar-journal/compare/v0.26.1...v0.27.0) (2026-08-30)


### Features

* Authentik OIDC sign-in + invite system ([#46](https://github.com/thaynes43/cigar-journal/issues/46)) ([#168](https://github.com/thaynes43/cigar-journal/issues/168)) ([7d03d96](https://github.com/thaynes43/cigar-journal/commit/7d03d96d4787405dd47f784e3a767e8d36d81fe0))
* **catalog:** Wikidata brand imagery as wall-cover fallback ([#127](https://github.com/thaynes43/cigar-journal/issues/127)) ([#163](https://github.com/thaynes43/cigar-journal/issues/163)) ([b872fa0](https://github.com/thaynes43/cigar-journal/commit/b872fa09a9a6cab6ff7210e42e9569c385026926))
* **crawler:** sitemap sampling, root-slug product gate, multi-sample probe ([#127](https://github.com/thaynes43/cigar-journal/issues/127)) ([#160](https://github.com/thaynes43/cigar-journal/issues/160)) ([e821982](https://github.com/thaynes43/cigar-journal/commit/e821982d4c674514d9338b7879d4fed7e6861156))
* **curation:** bulk-enqueue enrichment for photoless holdings ([#167](https://github.com/thaynes43/cigar-journal/issues/167)) ([5f58213](https://github.com/thaynes43/cigar-journal/commit/5f58213b016d75033a06b4ff85de61f08aa3abfa))
* **curation:** unmerge bookkeeping + rename undo ([#45](https://github.com/thaynes43/cigar-journal/issues/45)) ([#162](https://github.com/thaynes43/cigar-journal/issues/162)) ([6e7c6d1](https://github.com/thaynes43/cigar-journal/commit/6e7c6d1d0ce158a2764e58ac2d915bfebd905128))
* **oauth:** operator-minted service tokens for browserless MCP clients ([#129](https://github.com/thaynes43/cigar-journal/issues/129)) ([#165](https://github.com/thaynes43/cigar-journal/issues/165)) ([ab58810](https://github.com/thaynes43/cigar-journal/commit/ab588102c6390cf0043bd1481dfa74b3a0487ada))


### Bug Fixes

* **web:** measured tobacco ramp, seal fit, chip legibility ([#49](https://github.com/thaynes43/cigar-journal/issues/49)) ([#171](https://github.com/thaynes43/cigar-journal/issues/171)) ([946ae6a](https://github.com/thaynes43/cigar-journal/commit/946ae6ac8e5f2fda315bcbd4c812f75c630943ad))

## [0.26.1](https://github.com/thaynes43/cigar-journal/compare/v0.26.0...v0.26.1) (2026-08-29)


### Bug Fixes

* **crawler:** probe-informed adapter corrections — 2 Guys /store/, Cuban Lou's product-only sitemap ([#150](https://github.com/thaynes43/cigar-journal/issues/150)) ([0c0a321](https://github.com/thaynes43/cigar-journal/commit/0c0a3216ab0ae88c892365e9ede7974282272c58))

## [0.26.0](https://github.com/thaynes43/cigar-journal/compare/v0.25.1...v0.26.0) (2026-08-29)


### Features

* **crawler:** vendor expansion — 2 Guys, Small Batch, Cuban Lou's (no-linkout posture), decided_by guard, approved-list import ([#127](https://github.com/thaynes43/cigar-journal/issues/127)) ([#147](https://github.com/thaynes43/cigar-journal/issues/147)) ([d0fa2ef](https://github.com/thaynes43/cigar-journal/commit/d0fa2ef0ba165adc38a36868fae9cbb4bced02ec))
* **ops:** Playwright e2e suite — auth, catalog, journal, admin, public ([#48](https://github.com/thaynes43/cigar-journal/issues/48)) ([#148](https://github.com/thaynes43/cigar-journal/issues/148)) ([13ef674](https://github.com/thaynes43/cigar-journal/commit/13ef67423e0bd4532b62f6b906051099290f08a6))
* **web:** catalog review console — agent runs, undo, cascade, rename (DESIGN-003 wave 4b) ([#126](https://github.com/thaynes43/cigar-journal/issues/126)) ([#149](https://github.com/thaynes43/cigar-journal/issues/149)) ([b7f3700](https://github.com/thaynes43/cigar-journal/commit/b7f37003f5fe526e54c99e78dcf130a670776c19))
* **web:** markdown fidelity — parse + sanitize original prose ([#128](https://github.com/thaynes43/cigar-journal/issues/128)) ([#146](https://github.com/thaynes43/cigar-journal/issues/146)) ([9002bc3](https://github.com/thaynes43/cigar-journal/commit/9002bc3400cff81f3be882ce6213281f94a3ab9a))


### Bug Fixes

* **oauth:** loopback redirect_uri matching (RFC 8252) + token-endpoint 400 on JSON body ([#144](https://github.com/thaynes43/cigar-journal/issues/144)) ([8ed885d](https://github.com/thaynes43/cigar-journal/commit/8ed885d0260a21286122650de1eb0808ce212486))

## [0.25.1](https://github.com/thaynes43/cigar-journal/compare/v0.25.0...v0.25.1) (2026-08-29)


### Bug Fixes

* **domain:** audit_log.run_id uuid→text — order-key run identities (migration 0016) ([#141](https://github.com/thaynes43/cigar-journal/issues/141)) ([0731f30](https://github.com/thaynes43/cigar-journal/commit/0731f304086ec26f45f9418c9ef22c0052677457))

## [0.25.0](https://github.com/thaynes43/cigar-journal/compare/v0.24.0...v0.25.0) (2026-08-29)


### Features

* **mcp:** curation tool surface — scope, queue reads, curator writes (DESIGN-003 wave 4a) ([#126](https://github.com/thaynes43/cigar-journal/issues/126)) ([#138](https://github.com/thaynes43/cigar-journal/issues/138)) ([0414a24](https://github.com/thaynes43/cigar-journal/commit/0414a2480399030097bd9a2b04e28b14dfa7a52b))
* **web:** catalog filter chips — brand, in stock, smoked, favorites (DESIGN-003 wave 6) ([#136](https://github.com/thaynes43/cigar-journal/issues/136)) ([a045921](https://github.com/thaynes43/cigar-journal/commit/a045921446b8ea2ec4f9e952ddafa5cc942d1f47))
* **web:** curator product-photo upload — direct, upload-link, missing-photos worklist ([#139](https://github.com/thaynes43/cigar-journal/issues/139)) ([2261955](https://github.com/thaynes43/cigar-journal/commit/22619559b1eb834a7a4b1ec2071238986ef3bd88))

## [0.24.0](https://github.com/thaynes43/cigar-journal/compare/v0.23.1...v0.24.0) (2026-08-29)


### Features

* **domain:** curation primitives — rights enforcement, match status, catalog_status, tombstone merge (DESIGN-003 wave 3) ([#131](https://github.com/thaynes43/cigar-journal/issues/131)) ([68589e2](https://github.com/thaynes43/cigar-journal/commit/68589e2b0e68d8d8d239d4767fc721b35e34c533))
* **web:** chrome — user menu, settings, catalog review move (DESIGN-003 wave 2) ([#125](https://github.com/thaynes43/cigar-journal/issues/125)) ([#133](https://github.com/thaynes43/cigar-journal/issues/133)) ([91f95ca](https://github.com/thaynes43/cigar-journal/commit/91f95ca52cd0ae1e474471be91b394d59847b45f))
* **web:** library catalog frame — full-bleed unified grid, shelves, rails (DESIGN-003 wave 1) ([#124](https://github.com/thaynes43/cigar-journal/issues/124)) ([#130](https://github.com/thaynes43/cigar-journal/issues/130)) ([37f3fb4](https://github.com/thaynes43/cigar-journal/commit/37f3fb418becde4138c5c168d792e48b5c7a43bf))


### Bug Fixes

* **mcp:** add_cigar escape hatch + strong-link guard for packaging/one-sided-number variants ([#134](https://github.com/thaynes43/cigar-journal/issues/134)) ([0ad744b](https://github.com/thaynes43/cigar-journal/commit/0ad744b20f378d24b47297bd6a9b7eadd8f115df))

## [0.23.1](https://github.com/thaynes43/cigar-journal/compare/v0.23.0...v0.23.1) (2026-08-29)


### Bug Fixes

* **web:** DESIGN-002 go-live sweep — tile badges, price heading, per-user dates, wait states ([#120](https://github.com/thaynes43/cigar-journal/issues/120)) ([c77882e](https://github.com/thaynes43/cigar-journal/commit/c77882e9fa72271a22a4c4ebdb5186fa27c3db1c))

## [0.23.0](https://github.com/thaynes43/cigar-journal/compare/v0.22.0...v0.23.0) (2026-08-29)


### Features

* **web:** public journal pages — anonymous read for public journals ([#96](https://github.com/thaynes43/cigar-journal/issues/96)) ([#118](https://github.com/thaynes43/cigar-journal/issues/118)) ([88822b1](https://github.com/thaynes43/cigar-journal/commit/88822b13b63ff3ad890e4e315e11642a6cca9bd0))

## [0.22.0](https://github.com/thaynes43/cigar-journal/compare/v0.21.0...v0.22.0) (2026-08-29)


### Features

* **mcp:** browse_catalog + get_offers tools; consolidate instructions & contract ([#94](https://github.com/thaynes43/cigar-journal/issues/94)) ([#117](https://github.com/thaynes43/cigar-journal/issues/117)) ([2637032](https://github.com/thaynes43/cigar-journal/commit/2637032a2262f1a59949cecf7019db43b268b125))
* **web:** complete cigar detail rebuild ([#92](https://github.com/thaynes43/cigar-journal/issues/92)) ([#115](https://github.com/thaynes43/cigar-journal/issues/115)) ([6b0fba6](https://github.com/thaynes43/cigar-journal/commit/6b0fba66d47c7abbfbf7f941ee6cc45467bad07a))

## [0.21.0](https://github.com/thaynes43/cigar-journal/compare/v0.20.0...v0.21.0) (2026-08-29)


### Features

* catalog repair + price observations ([#101](https://github.com/thaynes43/cigar-journal/issues/101), ADR-009) ([#113](https://github.com/thaynes43/cigar-journal/issues/113)) ([09ecad9](https://github.com/thaynes43/cigar-journal/commit/09ecad96806755be7f10c247e6aee35c45b69892))

## [0.20.0](https://github.com/thaynes43/cigar-journal/compare/v0.19.0...v0.20.0) (2026-08-29)


### Features

* favorites — the second cigar-level mark ([#108](https://github.com/thaynes43/cigar-journal/issues/108)) ([#111](https://github.com/thaynes43/cigar-journal/issues/111)) ([cf61e2b](https://github.com/thaynes43/cigar-journal/commit/cf61e2b78f43eaeb9254aa350423912ba78a3137))

## [0.19.0](https://github.com/thaynes43/cigar-journal/compare/v0.18.0...v0.19.0) (2026-08-29)


### Features

* the unified catalog — one surface, ownership facets, ledger view ([#90](https://github.com/thaynes43/cigar-journal/issues/90)) ([#109](https://github.com/thaynes43/cigar-journal/issues/109)) ([5cff7e0](https://github.com/thaynes43/cigar-journal/commit/5cff7e0bdee366be171b292c0660e5c2e3a72889))

## [0.18.0](https://github.com/thaynes43/cigar-journal/compare/v0.17.0...v0.18.0) (2026-08-29)


### Features

* explicit consumption — a smoke deducts by link ([#88](https://github.com/thaynes43/cigar-journal/issues/88), ADR-008) ([#106](https://github.com/thaynes43/cigar-journal/issues/106)) ([04e3248](https://github.com/thaynes43/cigar-journal/commit/04e3248bc162c02d050d9ee4f4833203a5045bdd))
* want v1 — the independent mark ([#105](https://github.com/thaynes43/cigar-journal/issues/105)) ([f6fc29f](https://github.com/thaynes43/cigar-journal/commit/f6fc29f5b4e5237505a6cec11b37ea451608a674))


### Bug Fixes

* **web:** wait states on photo tiles, exit after upload ([#102](https://github.com/thaynes43/cigar-journal/issues/102)) ([3548075](https://github.com/thaynes43/cigar-journal/commit/3548075ac36840a245a2fff39d1d8bfbf3f2b7c7))

## [0.17.0](https://github.com/thaynes43/cigar-journal/compare/v0.16.0...v0.17.0) (2026-08-28)


### Features

* **web:** market prices on the cigar page ([#86](https://github.com/thaynes43/cigar-journal/issues/86)) ([c74b026](https://github.com/thaynes43/cigar-journal/commit/c74b0268cd6c0fc44fb3db4ac11913a4436592ec))

## [0.16.0](https://github.com/thaynes43/cigar-journal/compare/v0.15.0...v0.16.0) (2026-08-28)


### Features

* **web:** brand and line tiles borrow a representative product photo ([#84](https://github.com/thaynes43/cigar-journal/issues/84)) ([b848a8c](https://github.com/thaynes43/cigar-journal/commit/b848a8ced16200d2578806e6b34a0a2116eba1f9))

## [0.15.0](https://github.com/thaynes43/cigar-journal/compare/v0.14.0...v0.15.0) (2026-08-28)


### Features

* **curation:** number-token guard + "not duplicates" dismissal for the queue ([#82](https://github.com/thaynes43/cigar-journal/issues/82)) ([b334e16](https://github.com/thaynes43/cigar-journal/commit/b334e16fbc5fbb3f66a9df8f4a85a04a990caabb))

## [0.14.0](https://github.com/thaynes43/cigar-journal/compare/v0.13.1...v0.14.0) (2026-08-28)


### Features

* add_smoke_photo — dual-mode MCP photo intake ([#44](https://github.com/thaynes43/cigar-journal/issues/44)) ([#80](https://github.com/thaynes43/cigar-journal/issues/80)) ([99a814f](https://github.com/thaynes43/cigar-journal/commit/99a814ff15b35bd2870ca7971cd1dbabe3795092))
* curation queue — merge duplicates, verify cigars ([#45](https://github.com/thaynes43/cigar-journal/issues/45)) ([#78](https://github.com/thaynes43/cigar-journal/issues/78)) ([053b9e8](https://github.com/thaynes43/cigar-journal/commit/053b9e803a64fb85d0c354e74730682aff0a05c3))

## [0.13.1](https://github.com/thaynes43/cigar-journal/compare/v0.13.0...v0.13.1) (2026-08-28)


### Bug Fixes

* **crawler:** decode entities, exclude sets/kits by name before seeding ([#74](https://github.com/thaynes43/cigar-journal/issues/74)) ([6c85fbf](https://github.com/thaynes43/cigar-journal/commit/6c85fbff28467fb9025b546926a1c44b9f48c956))
* **web:** burn line — name it, stagger and cull crowded stage labels ([#76](https://github.com/thaynes43/cigar-journal/issues/76)) ([6bb9e65](https://github.com/thaynes43/cigar-journal/commit/6bb9e650584b0134a811e03af545565087216ffb))

## [0.13.0](https://github.com/thaynes43/cigar-journal/compare/v0.12.0...v0.13.0) (2026-08-28)


### Features

* crawler substrate + Fox Cigar adapter ([#43](https://github.com/thaynes43/cigar-journal/issues/43)) ([#72](https://github.com/thaynes43/cigar-journal/issues/72)) ([6790d65](https://github.com/thaynes43/cigar-journal/commit/6790d6572739999f78d807f77fe4d26fba6caa7b))
* **db:** market substrate schema — product photos, crawl runs, enrichment queue ([#68](https://github.com/thaynes43/cigar-journal/issues/68)) ([57da597](https://github.com/thaynes43/cigar-journal/commit/57da59770a8098694612ef168134f6d35eac0103))
* MCP gap-fill — add_cigar and record_purchase ([#71](https://github.com/thaynes43/cigar-journal/issues/71)) ([fbf031a](https://github.com/thaynes43/cigar-journal/commit/fbf031a2c3e14a0216b2ab00fb76c169d2228b78))


### Bug Fixes

* **web:** favicon — the burn-line stick on the Humidor ground ([#70](https://github.com/thaynes43/cigar-journal/issues/70)) ([9c77a93](https://github.com/thaynes43/cigar-journal/commit/9c77a93945d9a23144ce2a2752b44cdb6086c7e1))

## [0.12.0](https://github.com/thaynes43/cigar-journal/compare/v0.11.0...v0.12.0) (2026-08-28)


### Features

* catalog poster library — brand wall, line sections, still tiles ([#59](https://github.com/thaynes43/cigar-journal/issues/59)) ([#66](https://github.com/thaynes43/cigar-journal/issues/66)) ([2a717ae](https://github.com/thaynes43/cigar-journal/commit/2a717aeecfc0bddb76827f92c1663449da0e8e42))

## [0.11.0](https://github.com/thaynes43/cigar-journal/compare/v0.10.0...v0.11.0) (2026-08-28)


### Features

* inventory MVP — holdings view, /inventory page, get_my_inventory (PRD-002 phase 1) ([#64](https://github.com/thaynes43/cigar-journal/issues/64)) ([397bc36](https://github.com/thaynes43/cigar-journal/commit/397bc36ac809363c59a44e650ff7a7dbe39409fd))


### Bug Fixes

* one-tap photo upload on the smoke page ([#63](https://github.com/thaynes43/cigar-journal/issues/63)) ([658feb6](https://github.com/thaynes43/cigar-journal/commit/658feb6ab4a337ccaa2d544a319f98e17fc7d294))

## [0.10.0](https://github.com/thaynes43/cigar-journal/compare/v0.9.0...v0.10.0) (2026-08-28)


### Features

* smoke-photo substrate — storage, pipeline, upload, display (ADR-007) ([#60](https://github.com/thaynes43/cigar-journal/issues/60)) ([d0aa90b](https://github.com/thaynes43/cigar-journal/commit/d0aa90bd7b8962d75df180cbdb40fe57c6d15aa7))

## [0.9.0](https://github.com/thaynes43/cigar-journal/compare/v0.8.0...v0.9.0) (2026-08-28)


### Features

* **web:** labeled strength meter on journal cards ([#55](https://github.com/thaynes43/cigar-journal/issues/55)) ([7b4bf92](https://github.com/thaynes43/cigar-journal/commit/7b4bf92c1b2a052e5760d31c58cd196629b2e99c))

## [0.8.0](https://github.com/thaynes43/cigar-journal/compare/v0.7.0...v0.8.0) (2026-08-28)


### Features

* MCP hardening from the codex adversarial iteration ([#52](https://github.com/thaynes43/cigar-journal/issues/52)) ([73c2c5a](https://github.com/thaynes43/cigar-journal/commit/73c2c5a20e778269255b52916d1974c7d5351eb6))

## [0.7.0](https://github.com/thaynes43/cigar-journal/compare/v0.6.0...v0.7.0) (2026-08-27)


### Features

* **web:** catalog browse, journal sparkline, smoke-title nit, doc fix ([#40](https://github.com/thaynes43/cigar-journal/issues/40)) ([2c2dedb](https://github.com/thaynes43/cigar-journal/commit/2c2dedbb1eb8d4d8110b4e3c87dd6691745cc88b))

## [0.6.0](https://github.com/thaynes43/cigar-journal/compare/v0.5.0...v0.6.0) (2026-08-27)


### Features

* **mcp:** match provenance on text search + title-is-metadata visibility + docs truth-up ([#37](https://github.com/thaynes43/cigar-journal/issues/37)) ([6910f8f](https://github.com/thaynes43/cigar-journal/commit/6910f8f974dab9fd53af130925dce51b461dc4de))

## [0.5.0](https://github.com/thaynes43/cigar-journal/compare/v0.4.2...v0.5.0) (2026-08-27)


### Features

* **archive:** ledger Purchases snapshot (2026-08-27) + R13 seed note ([#31](https://github.com/thaynes43/cigar-journal/issues/31)) ([02ea5a0](https://github.com/thaynes43/cigar-journal/commit/02ea5a00a574ee8d4cec103767591533d878a345))
* **importer:** ledger reconciliation subcommand ([#34](https://github.com/thaynes43/cigar-journal/issues/34)) ([3940512](https://github.com/thaynes43/cigar-journal/commit/3940512e838746daa7e2f58f47b978b9f1120b10))
* MCP field-test fixes — search coverage, match guard, guidance ([#35](https://github.com/thaynes43/cigar-journal/issues/35)) ([f02470b](https://github.com/thaynes43/cigar-journal/commit/f02470ba3362eac304e9dffa098171841b7010ad))

## [0.4.2](https://github.com/thaynes43/cigar-journal/compare/v0.4.1...v0.4.2) (2026-08-27)


### Bug Fixes

* **oauth:** consent Approve registered as deny — bind the decision ([#29](https://github.com/thaynes43/cigar-journal/issues/29)) ([0c48953](https://github.com/thaynes43/cigar-journal/commit/0c48953b02e0e342d626022ba27450229ec3176e))

## [0.4.1](https://github.com/thaynes43/cigar-journal/compare/v0.4.0...v0.4.1) (2026-08-27)


### Bug Fixes

* **web:** root-path OAuth aliases for stale client caches ([#25](https://github.com/thaynes43/cigar-journal/issues/25)) ([52583e6](https://github.com/thaynes43/cigar-journal/commit/52583e6547ca8f9885b57daa0ccac292b1a8523d))

## [0.4.0](https://github.com/thaynes43/cigar-journal/compare/v0.3.0...v0.4.0) (2026-08-27)


### Features

* MCP adapter — the six-tool journal surface (@cj/mcp) ([#24](https://github.com/thaynes43/cigar-journal/issues/24)) ([c5e2bcd](https://github.com/thaynes43/cigar-journal/commit/c5e2bcd195ce2d80b7b70036f37f5cb5a24e3664))


### Bug Fixes

* **image:** ship workspace-dep sources in the import role ([#20](https://github.com/thaynes43/cigar-journal/issues/20)) ([b8d1965](https://github.com/thaynes43/cigar-journal/commit/b8d19652beea97fb9a29e7f6fceb3b377add14cf))

## [0.3.0](https://github.com/thaynes43/cigar-journal/compare/v0.2.0...v0.3.0) (2026-08-27)


### Features

* legacy archive importer (@cj/importer) ([#19](https://github.com/thaynes43/cigar-journal/issues/19)) ([763985b](https://github.com/thaynes43/cigar-journal/commit/763985b32013d02a12dc2cf28d71f874533c5284))
* OAuth 2.1 authorization server (@cj/oauth) ([#18](https://github.com/thaynes43/cigar-journal/issues/18)) ([111b2d4](https://github.com/thaynes43/cigar-journal/commit/111b2d47840f6ebf7805f94dfd22e085c433e294))


### Bug Fixes

* **web:** record-form usability from first live use ([#16](https://github.com/thaynes43/cigar-journal/issues/16)) ([5779baf](https://github.com/thaynes43/cigar-journal/commit/5779baf77669409d0b21be6410249b7f6789623f))

## [0.2.0](https://github.com/thaynes43/cigar-journal/compare/v0.1.0...v0.2.0) (2026-08-27)


### Features

* multi-role production image and signed publishing ([#13](https://github.com/thaynes43/cigar-journal/issues/13)) ([403d78b](https://github.com/thaynes43/cigar-journal/commit/403d78be2da138fd769eed4f6e7ace071e13aafb))
* Phase 0 MCP compatibility spike server ([#4](https://github.com/thaynes43/cigar-journal/issues/4)) ([077115f](https://github.com/thaynes43/cigar-journal/commit/077115f2757ff1b09b2da7f173172df72da07f54))
* Phase 1 local auth — Better Auth on the app's users table ([#11](https://github.com/thaynes43/cigar-journal/issues/11)) ([22e9576](https://github.com/thaynes43/cigar-journal/commit/22e95769c321aff9623eaec013cbb062bedc7a08))
* Phase 1 monorepo scaffold ([#9](https://github.com/thaynes43/cigar-journal/issues/9)) ([8a5815b](https://github.com/thaynes43/cigar-journal/commit/8a5815bdd60a3a7b8e64c897fd096e48734ffa2d))
* Phase 1 schema and domain model ([#10](https://github.com/thaynes43/cigar-journal/issues/10)) ([f00d9fb](https://github.com/thaynes43/cigar-journal/commit/f00d9fbabb3e23b1bd723331da9350a2f5a79c4e))
* Phase 1 web CRUD — tRPC API and journal pages ([#12](https://github.com/thaynes43/cigar-journal/issues/12)) ([8fff235](https://github.com/thaynes43/cigar-journal/commit/8fff2352c79ac405379ec353abf572065ac17f77))
