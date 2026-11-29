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
I labelled each coin with its empire (straightforward), date range in which it was struck (mostly straightforward), ruler (controversial, especially for Parthians), and denomination (mildly tricky);
many of these labels come from the original seller, which I validated.

The LLM was similarly asked to predict these labels. Accuracy on the labels was measured: empire and date of minting are the most meaningful signals of performance for now.

### Examples

If you're interested in seeing some example images and understanding how they can be identified and attributed, read on!
Else, jump to Results at the bottom.

![Phraates III drachm](/images/coins/phraates_iii_drachm.jpg)

*Parthian Empire · Phraates III · 70–57 BC · Drachm*

Parthian silver drachms are easily identified by the seated archer and square legend on the reverse.
The fineness of the obverse portrait makes it clear this is an early to mid period Parthian ruler, as the quality of portrait
degraded as the empire declined. Identifying the exact ruler would typically require use of a numismatic reference,
using the portrait, garb, and text of the reverse legends. In this case, Sellwood 36 is variously attributed to Darius or Phraates III.

![Vardanes II tetradrachm](/images/coins/vardanes_ii_tetradrachm.jpg)

*Parthian Empire · Vardanes II · AD 55–58 · Tetradrachm*

Parthian tetradrachms are similarly identified by common reverse designs and and distinctive portait styles.
In hand, tetradrachms are distinguishable from drachms on size and weight, which is a missing signal in this eval.
On vibes, this is a mid-empire edition, sporting a relatively fine portrait style and somewhat granular/debased silver. (Sellwood 69)

![Vologases III drachm](/images/coins/vologases_iii_drachm.jpg)

*Parthian Empire · Vologases III · AD 105–147 · Drachm*

The mid-late Parthian drachms (especially Sellwood 6x-7x) are distinctive for their line-based portaits.
This is a relatively clear strike, sporting the usual reverse design. (Sellwood 78)

![Ardashir I drachm](/images/coins/ardashir_i_drachm.jpg)

*Sasanian Empire · Ardashir I · AD 224–242 · Drachm*

Sasanian silver drachms are quite distinctive in hand, due to their thin, broad flans. From images,
the typical identicators of a Sasanian drachm are: shallow details, a large & emphasized crown, Pahlavi text, and
a fire-alter (often with attendants) reverse design.

![Shapur I drachm](/images/coins/shapur_i_drachm.jpg)

*Sasanian Empire · Shapur I · AD 240–270 · Drachm*

Each Sasanian ruler sports one or a few distinctive crown designs that can be used to readily identify them.
Despite reigning for 30 years, Shapur only appears on drachms (and the epic [Naqsh-e Rostam carvings](https://en.wikipedia.org/wiki/Shapur_I%27s_victory_relief_at_Naqsh-e_Rostam)) with 1 crown design:
crenellated, ribboned, and topped with a massive korymbos.

![Justinian I follis](/images/coins/justinian_i_follis.jpg)

*Byzantine Empire · Justinian I · AD 527–565 · Follis*

Byzantine bronze coins are mostly ugly due to crude engravings and worn dies. This also makes them highly distinctive.
In this case, the large M (a Greek numeral) on the back counts 40 nummi, conventionally called a Follis.
The facing observe portrait is basically non-distinct from any other early byzantine ruler, however the broken
"IVSTINI-ANVS" legend gives the attribution away.

![Constans II hexagram](/images/coins/constans_ii_hexagram.jpg)

*Byzantine Empire · Constans II · AD 641–668 · Hexagram*

Byzantine silver is relatively uncommon; in this case, we can partially read "ONSTANTINUS" from the obverse legend.
But more importantly, to anyone familiar, the portrait and especially hair style gives away Constans II.

![Manuel I trachy](/images/coins/manuel_i_trachy.jpg)

*Byzantine Empire · Manuel I · AD 1143–1180 · Aspron Trachy*

Late Byzantine (~1050AD onwards) coins were cupped (scyphate) as a product of how they were struck from dies. As I understand it,
there is no explanation why this was done. It led to weaker and doubled strikes. In this instance, the obverse (right) legends IC XC = Jesus Christ, and the
reverse (left) legends are partially legible to label the two figures. The obscured left legend should show "MANOVL" (Manuel) and the nimbate figure on the right is labelled as (Saint) Theodore.
Regardless, the obverse details are unusually strong, making an identification with prior knowledge of designs or a reference manual possible (Sear Byz 1959).

## Results

| Metric | GPT 6 Luna | GPT 6.1 Sol (medium) |
| --- | ---: | ---: |
| Empire Accuracy | 67.5% | 96.1% |
| Ruler Accuracy | 11.7% | 41.56% |
| Denomination Accuracy | 72.3% | 89.6% |
| Years Off | 142.0 | 46.5 |

Highlighting some details:

1. Ruler Accuracy is extremely conservative and should be treated as a directional signal, considering:
    1. Some coins display multiple rulers
    2. Name variations
    3. Contested attributions
2. Years Off is defined as 0 if the prediction occurred any time during the pictured ruler's reign. Certain coins will display
a regnal/exact year, but not all. Dates are often controversial, so it's not expected to see a score of 0 here.

### Misses

#### Luna

Luna made bad errors on about half of the coins, and many of the misses were substantial.

![Vardanes I](/images/coins/vardanes_i_drachm.jpg)
*Parthian Empire · Vardanes I · Drachm*

Predicted as an Alexander III Drachm. Wrong empire, era, style, etc. Alex III drachms are distinctive, and this is a bad miss.

![Parthamaspates](/images/coins/parthamaspates_drachm.jpg)
*Parthian Empire · Parthamaspates · Drachm*

Predicted as a [Khingila Alchon Huns Drachm](https://en.numista.com/150988). While the obverse portrait is somewhat similar, most details don't align.

#### Sol

Most 6.1 Sol misses are mundane:

- Predicting a tetradrachm instead of a drachm (6x), which is hardly a "miss" without proper context
- Predicting an electrum aspron trachy instead of a gold denomination (3x)

Below are some interesting failures.

![Andronicus II & Michael IX](/images/coins/andronicus_ii_michael_ix_hyperpyron.jpg)
*Byzantine Empire · Andronicus II & Michael IX · Hyperpyron*

Predicted as an electrum aspron trachy of John II Comnenus; I assume it may have been thinking [Sear Byz 1942](https://www.wildwinds.com/coins/byz/john_II/sb1942.jpg).
Overall this seems like a pretty bad miss on both era and ruler.

![Vonones I](/images/coins/vonones_i_drachm.jpg)
*Parthian Empire · Vonones I · Drachm*

Predicted as an Indo-Parthian drachm of Sanabares. This drachm is quite unique (Nike on reverse; field text on the obvserse).
So, while the Sanabares prediction is odd, not identifying it as Parthian is understandable.

_Note_: Vonones I was a Roman hostage for his early life; the LLM is conspicuously predicting the wrong end of the empire!

![Osroes I](/images/coins/osroes_i_drachm.jpg)
*Parthian Empire · Osroes I · Chalkous*

Predicted as a Seleucid AE Tetrachalkous of Antiochus IV. I don't know Seleucid coins, but this doesn't even seem to be a thing.

That said, this coin is a difficult identification because it's small with
blurry and limited details. This is a relatively rare coin with few photos online. I would have to have pored over Sellwood to identify it.

## Thoughts

1. There is a big step up from Luna to Sol, which I'm guessing boils down to Luna being optimized for speed, and thereby carrying
fewer parameters for baked-in knowledge.
2. Relatively little stock should be put into ruler accuracy (it's an ambiguous task and many coins depict multiple rulers)
3. Most denomination prediction issues for Sol seem to be largely attributable to having no sense of scale (drachm vs tetradrachm misclassifications).

Overall GPT 6.1 Sol looks to be 90-95% reliable for this task out of the box, with no supplemental materials. Very admirable!
Dealers and auction houses certainly couldn't use a system with this level of reliability; as such, this would only be viable for exploratoration and augmentation.

## Future

To become a tool I rely on, some further testing and information exposure is needed. In order of interest, extensions to implement:

1. Performance would likely massively improve if we exposed tool calls to query standard numismatic references (e.g. Sellwood for Parthians, Sear for Byzantines). Baked-in knowledge, especially for rare examples, is insufficient for consistently accurate identification.
It also makes attribution to a specification catalogue number possible.
2. I'd love to build a proper benchmark for this problem with 100s or 1000s of examples spanning a larger diversity of empires and coin conditions.
My dataset focused on VF+ coin condition and most notably omitted Roman & Greek coinage.
3. Adding more coin data, namely diameter and mass.
