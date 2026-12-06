---
layout: about
title: about
permalink: /
subtitle: "<a href='https://chsharrison.wordpress.com/' target='_blank'>Biophysical Ocean Modeling Lab</a>."


profile:
  align: right
  image: prof_pic.jpg
  image_circular: false # crops the image to make it circular
selected_papers: false # includes a list of papers marked as "selected={true}"
social: true # includes social icons at the bottom of the page

announcements:
  enabled: false # includes a list of news items
  scrollable: true # adds a vertical scroll bar if there are more than 3 news items
  limit: 1 # leave blank to include all the news in the `_news` folder

latest_posts:
  enabled: true
  scrollable: true # adds a vertical scroll bar if there are more than 3 new posts items
  limit: 5  # leave blank to include all the blog posts
---
I graduated with a PhD in Oceanography from Louisiana State University in August 2026. For my PhD, I studied the impacts of solar climate intervention strategies, particularly, Stratospheric Aerosol Injection or SAI, on global coral reefs and other marine ecosystems. My overarching goal with my research is to generate policy relevant research on climate intervention to inform scenario design and decision making.

I am currently working on developing a predictive model incorporating both heat and light stress data to improve projections of bleaching under model simulations of climate change and intervention. To build this model, I am using Bayesian Hierarchical Model and a machine learning ensemble method (Boosted Regression Trees).

I have a masters in physical oceanography from Cochin University of Science and Technology and completed my thesis research at the Indian National Centre for Ocean Information Services. My work was on understanding the nature of marine heatwaves in the Arabian Sea region.

Our manuscript, *Impacts of Stratospheric Aerosol Injection on Coral Reefs Vary with Timing and Intensity of Implementation*, has been **accepted for publication in Earth's Future (2026)**. <a href="https://doi.org/10.22541/essoar.176599087.79155141/v2" target="_blank" rel="noopener noreferrer" style="color: #145a9c; background-color: #eaf4ff; padding: 0.12em 0.35em; border-radius: 0.25em; font-weight: 600; text-decoration: underline;">Read the preprint</a>.

### A little about my background

I grew up by a river in Kerala, India, where seasonal flooding was a part of our everyday lives. Living so close to water made the connections between weather, rivers, and communities tangible to me from an early age. Those experiences helped inspire my interest in climate science and oceanography, and they continue to shape my motivation to understand how a changing climate affects ecosystems and the people who depend on them.

{% assign childhood_photo = site.static_files | where: "path", "/assets/img/100_1757.webp" | first %}
{% if childhood_photo %}
<figure class="mx-auto my-3" style="max-width: 460px;">
  <img src="{{ '/assets/img/100_1757.webp' | relative_url }}" alt="Me standing in floodwater near my childhood home in Kerala, India" class="img-fluid rounded" loading="lazy" width="1408" height="1056">
  <figcaption class="caption text-center">Growing up by a river in Kerala, where seasonal flooding was part of life.</figcaption>
</figure>
{% endif %}
