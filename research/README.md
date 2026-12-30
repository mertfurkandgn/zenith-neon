# Research behind Zenith Neon

[`contrast.csv`](contrast.csv) holds the comment-contrast measurements for 17 popular dark themes, and [`contrast.js`](contrast.js) produces them.

## Research basis

Zenith Neon is built on what studies actually show, including where they disagree:

- **Contrast comes first.** Legibility depends above all on the luminance contrast between text and background, which is why every role meets the AAA threshold (WCAG 2.2, SC 1.4.6).
- **Light themes have a measured edge.** Dark text on a light background gives better proofreading and detail perception, largely because the screen is brighter (Buchner & Baumgartner, 2007; Buchner et al., 2009; Piepenbrock et al., 2013, 2014), although a study with novice programmers found no performance difference between editor background styles (Park et al., 2023). Zenith Neon is a dark theme for people who prefer one, and its high contrast is there to narrow that gap.
- **Syntax colour helps, modestly.** Findings are mixed: a small benefit in one eye-tracking study (Sarkar, 2015) and no significant effect in a larger study with novices (Hannebauer et al., 2018). Distinct roles are aimed at faster scanning; no claim of large effects is made.
- **No "focus colours".** The popular idea that red sharpens attention or blue boosts creativity (Mehta & Zhu, 2009) did not replicate (Steele, 2014; Gnambs, 2020), so colours here are chosen for clarity, not mood.
- **Hue alone has limits.** Only about seven colours can be picked out reliably at a glance (Healey, 1996). With 15 roles, bold and italic back up the most important ones.

### References

- Buchner, A., & Baumgartner, N. (2007). Text–background polarity affects performance irrespective of ambient illumination and colour contrast. *Ergonomics*, 50(7). https://doi.org/10.1080/00140130701306413
- Buchner, A., Mayr, S., & Brandt, M. (2009). The advantage of positive text–background polarity is due to high display luminance. *Ergonomics*, 52(7). https://doi.org/10.1080/00140130802641635
- Gnambs, T. (2020). Limited evidence for the effect of red color on cognitive performance: A meta-analysis. *Psychonomic Bulletin & Review*, 27. https://doi.org/10.3758/s13423-020-01772-1
- Hannebauer, C., Hesenius, M., & Gruhn, V. (2018). Does syntax highlighting help programming novices? *Empirical Software Engineering*, 23. https://doi.org/10.1007/s10664-017-9579-0
- Healey, C. G. (1996). Choosing effective colours for data visualization. *Proceedings of IEEE Visualization '96*. https://doi.org/10.1109/VISUAL.1996.568118
- Machado, G. M., Oliveira, M. M., & Fernandes, L. A. F. (2009). A physiologically-based model for simulation of color vision deficiency. *IEEE TVCG*, 15(6). https://doi.org/10.1109/TVCG.2009.113
- Mehta, R., & Zhu, R. (2009). Blue or red? Exploring the effect of color on cognitive task performances. *Science*, 323(5918). https://doi.org/10.1126/science.1169144
- Park, K., Weill-Tessier, P., Brown, N. C. C., Sharif, B., Jensen, N., & Kölling, M. (2023). An eye tracking study assessing the impact of background styling in code editors on novice programmers' code understanding. *ICER '23*. https://doi.org/10.1145/3568813.3600133
- Piepenbrock, C., Mayr, S., Mund, I., & Buchner, A. (2013). Positive display polarity is advantageous for both younger and older adults. *Ergonomics*, 56(7). https://doi.org/10.1080/00140139.2013.790485
- Piepenbrock, C., Mayr, S., & Buchner, A. (2014). Positive display polarity is particularly advantageous for small character sizes. *Human Factors*, 56(5). https://doi.org/10.1177/0018720813515509
- Piepenbrock, C., Mayr, S., & Buchner, A. (2014). Smaller pupil size and better proofreading performance with positive than with negative polarity displays. *Ergonomics*, 57(11). https://doi.org/10.1080/00140139.2014.948496
- Sarkar, A. (2015). The impact of syntax colouring on program comprehension. *PPIG 2015*. https://ppig.org/files/2015-PPIG-26th-Sarkar1.pdf
- Steele, K. M. (2014). Failure to replicate the Mehta and Zhu (2009) color-priming effect on anagram solution times. *Psychonomic Bulletin & Review*, 21. https://doi.org/10.3758/s13423-013-0548-3
- W3C (2023). Web Content Accessibility Guidelines 2.2, Success Criterion 1.4.6 Contrast (Enhanced). https://www.w3.org/TR/WCAG22/#contrast-enhanced
