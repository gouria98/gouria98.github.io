---
layout: page
title: research
permalink: /projects/
description: Selected research on marine heatwaves, coral reefs and climate intervention.
nav: true
nav_order: 3
---

## Climate intervention and coral reefs

My PhD research at Louisiana State University examines how the timing and intensity of stratospheric aerosol injection (SAI) affect shallow tropical coral reefs. Using daily sea surface temperature from CESM2 simulations, we compared thermal bleaching risk across a moderate emissions pathway (SSP2-4.5) and three intervention scenarios.

**Key findings:** All three SAI scenarios reduced projected thermal stress relative to SSP2-4.5. Starting in 2035 and limiting warming to 1.0°C produced the most sustained reduction in bleaching risk among the scenarios examined. These results concern modeled thermal stress, not guaranteed reef survival.

{% assign coral_figure = site.static_files | where: "path", "/assets/img/research/coral_figure4.webp" | first %}
{% if coral_figure %}
<figure class="my-4">
  <img src="{{ '/assets/img/research/coral_figure4.webp' | relative_url }}" alt="Projected percentages of reef province area across heat stress categories under SSP2-4.5, SAI-1.0, SAI-1.5 and SAI-Delayed" class="img-fluid" loading="lazy">
  <figcaption class="caption">Figure 4 from Anil et al. (2026). Projected percentages of reef province area across thermal stress categories historically associated with degree heating week (DHW) levels. The lower panel compares SSP2-4.5 and SAI-1.5.</figcaption>
</figure>
{% endif %}

**Publication:** G. Anil, C. S. Harrison, T. A. Oliver, J. A. Kleypas, C. Hauri, K. E. Roberts, D. Holstein, V. Garza, T. Felgenhauer, and D. Jayewardene (2026). Impacts of Stratospheric Aerosol Injection on Coral Reefs Vary with Timing and Intensity of Implementation. *Earth's Future*, accepted. [Preprint (v2)](https://doi.org/10.22541/essoar.176599087.79155141/v2).

---

## Marine heatwaves in the Arabian Sea

During my master's in physical oceanography, I investigated marine heatwaves at the Indian National Centre for Ocean Information Services (INCOIS), with Dr. Abhisek Chatterjee. This historical study used daily NOAA OISST data from 1982 to 2019 to characterize marine heatwave duration, frequency and intensity. We examined the influence of ocean warming and climate variability, and used ocean model simulations to investigate the physical mechanisms of the prolonged 2010 event.

**Key findings:** Parts of the northern and southeastern Arabian Sea experienced increases of approximately 20 heatwave days per decade. Rising mean sea surface temperature was a major driver of the long-term trend, while climate variability, particularly the Indian Ocean Basin Mode associated with decaying El Niño events, strongly influenced individual years.

{% assign mhw_figure = site.static_files | where: "path", "/assets/img/research/arabian_sea_mhw.png" | first %}
{% if mhw_figure %}
<figure class="my-4">
  <img src="{{ '/assets/img/research/arabian_sea_mhw.png' | relative_url }}" alt="Historical marine heatwave trends in the Arabian Sea" class="img-fluid" loading="lazy">
  <figcaption class="caption">Historical marine heatwaves in the Arabian Sea. Chatterjee, Anil and Shenoy (2022), Ocean Science, CC BY 4.0.</figcaption>
</figure>
{% endif %}

**Publication:** A. Chatterjee, G. Anil, and L. R. Shenoy (2022). Marine heatwaves in the Arabian Sea. *Ocean Science*, 18, 639-657. [DOI](https://doi.org/10.5194/os-18-639-2022). [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

---

## Global marine heatwaves under climate intervention

In a collaborative study, we investigated how SAI could change the intensity and duration of marine heatwaves globally using Community Earth System Model simulations.

**Key findings:** SAI reduced global average marine heatwave intensity and duration compared with SSP2-4.5, but regional responses differed considerably. Even the stronger intervention scenario left some ocean regions with more intense and longer heatwaves than in the present climate.

{% assign global_figure = site.static_files | where: "path", "/assets/img/research/global_mhw_sai.png" | first %}
{% if global_figure %}
<figure class="my-4">
  <img src="{{ '/assets/img/research/global_mhw_sai.png' | relative_url }}" alt="Global marine heatwave projections under climate intervention" class="img-fluid" loading="lazy">
  <figcaption class="caption">Global marine heatwave projections. Kounta et al. (2026), Environmental Research: Climate.</figcaption>
</figure>
{% endif %}

**Publication:** L. Kounta, L. Luo, G. Anil, D. Hueholt, C. S. Harrison, D. Visioni, M. Tye, T. Felgenhauer, A. T. Gaye, and P. L. Zarnetske (2026). Climate intervention through stratospheric aerosol injection may partially mitigate marine heatwaves. *Environmental Research: Climate*, 5, 035032. [DOI](https://doi.org/10.1088/2752-5295/ae7b74). [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

---

## Climate intervention, ocean acidification and marine ecosystems

I contributed to a collaborative review of the potential consequences of climate interventions for marine ecosystems. My contribution focused on coral reefs and aragonite saturation state, a measure relevant to marine calcification.

**Key findings:** Cooling the ocean through SAI does not directly address atmospheric carbon dioxide accumulation. Cooler seawater can absorb more carbon dioxide, potentially lowering aragonite saturation further relative to a future without SAI. Thermal stress relief therefore needs to be evaluated alongside ocean acidification and other ecosystem responses.

{% assign arag_figure = site.static_files | where: "path", "/assets/img/research/aragonite_map.png" | first %}
{% if arag_figure %}
<figure class="my-4 mx-auto" style="max-width: 650px;">
  <img src="{{ '/assets/img/research/aragonite_map.png' | relative_url }}" alt="Global maps of aragonite saturation" class="img-fluid d-block mx-auto" loading="lazy">
  <figcaption class="caption">Global aragonite saturation maps I created for Roberts et al. (2026), Reviews of Geophysics.</figcaption>
</figure>
{% endif %}

**Publication:** K. E. Roberts, T. Rohr, M. R. Raven, M. S. Diamond, D. Visioni, B. Kravitz, R. Heneghan, C. M. Petrik, D. Bianchi, K. Ortega-Cisneros, M. A. Morrison, V. Van Heerden, N. A. Wiseman, G. Anil, Z. J. Cannizzo, M. Coll, J. Coupe, R. Freedman, K. Krumhardt, L. Kwiatkowski, N. S. Lovenduski, J. Y. Luo, H. C. Olivarez, A. Robock, J. Steenbeek, and C. S. Harrison (2026). Potential impacts of climate interventions on marine ecosystems. *Reviews of Geophysics*, 64(1), e2024RG000876. [DOI](https://doi.org/10.1029/2024RG000876).
