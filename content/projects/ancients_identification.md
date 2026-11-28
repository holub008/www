---
title: Ancient Coin Identification with LLMs
---

![Phraates III drachm](/images/coins/john_ii_hyperpyron.jpg)

*Byzantine Hyperpyron of John II*

Ancient coin identification is the practice of determining the origin, history, and sometimes catalogue number from a coin in hand or its photo.
It requires a mixed bag of knowledge and skill:

- Recognizing common portraits, symbology, and artistic style
- Reading legends, which are multilingual, crude, abbreviated, and worn
- Familiarity with common denominations and the ruling line of the empire that was minting

It increasingly seems that LLMs can solve any digital problem. Can they solve ancient coin identification?

## Eval

In this pilot study, 77 coins from the Parthian, Sasanian, and Byzantine empires were photographed, labelled, and fed to multimodal LLMs for classification.

Photos of the obverse and reverse were combined using a small, purpose-built library called [coinimg](https://github.com/holub008/coinimg).
These images were given directly to the LLM for prediction, and it was given no additional information about the coin.
I labelled each coin with its empire (straightforward), date range (mostly straightforward), ruler (controversial, especially for Parthians), and denomination (tricky).

Accuracy on the labels was measured: empire and date of minting are the most meaningful signals of performance for now.

### Examples

![Phraates III drachm](/images/coins/phraates_iii_drachm.jpg)

*Parthian Empire · Phraates III · 70–57 BC · Drachm*

![Vardanes II tetradrachm](/images/coins/vardanes_ii_tetradrachm.jpg)

*Parthian Empire · Vardanes II · AD 55–58 · Tetradrachm*

![Vologases III drachm](/images/coins/vologases_iii_drachm.jpg)

*Parthian Empire · Vologases III · AD 105–147 · Drachm*

![Ardashir I drachm](/images/coins/ardashir_i_drachm.jpg)

*Sasanian Empire · Ardashir I · AD 224–242 · Drachm*

![Shapur I drachm](/images/coins/shapur_i_drachm.jpg)

*Sasanian Empire · Shapur I · AD 240–270 · Drachm*

![Justinian I follis](/images/coins/justinian_i_follis.jpg)

*Byzantine Empire · Justinian I · AD 527–565 · Follis*

![Constans II hexagram](/images/coins/constans_ii_hexagram.jpg)

*Byzantine Empire · Constans II · AD 641–668 · Hexagram*

![Manuel I trachy](/images/coins/manuel_i_trachy.jpg)

*Byzantine Empire · Manuel I · AD 1143–1180 · Aspron Trachy*

## Results

| Metric | gpt-6-luna | gpt-6.1-sol |
| --- | ---: | ---: |
| Total | 77 | 77 |
| Empire accuracy | 70.13% | 96.1% |
| Ruler accuracy | 6.49% | 41.56% |
| Denomination accuracy | 62.34% | 88.31% |
| Years off | 170.9211 | 46.4935 |

### Notable misses

![Andronicus II & Michael IX](/images/coins/andronicus_ii_michael_ix_hyperpyron.jpg)
*Byzantine Empire · Andronicus II & Michael IX · Hyperpyron*
*-- Predicted as "Electrum aspron trachy"*

![Vonones I](/images/coins/vonones_i_drachm.jpg)
*Parthian Empire · Vonones I · Drachm*
*-- Predicted as "Indo-Parthian Empire"* (Vonones I was a Roman hostage; while this is a unique coin design amongst Parthians,
the LLM is conspicuously predicting the wrong end of the empire!)

![Osroes I](/images/coins/osroes_i_drachm.jpg)
*Parthian Empire · Osroes I · Chalkous*
*-- Predicted as an "AE Tetrachalkous"

## Discussion

1. There is a big step up from Luna to Sol, which I'm guessing boils down to Luna being optimized for speed, and thereby carrying
fewer parameters and baked in knowledge.
2. Relatively little stock should be put into ruler accuracy (it's an ambiguous task and many coins depict multiple rulers)
3. Most denomination prediction issues for Sol seem to be largely attributable to having no sense of scale (drachm vs tetradrachm misclassifications).

Overall Sol looks to be 90-95% reliable for this task, out of the box with no supplemental materials. Very admirable!

## Future

To become a tool I rely on, some further testing and information exposure is needed. In order of interest, extensions to implement:

1. I'd love to build a proper benchmark for this problem with 100s or 1000s of examples spanning a larger diversity of empires and coin conditions.
My dataset focused on VF+ coin condition and most notably omitted Roman & Greek coinage.
2. How would performance change if we exposed tool calls to query standard numismatic references? e.g. Sellwood for Parthians, Sear for Byzantines
3. Adding more coin data, namely its diameter and mass.
