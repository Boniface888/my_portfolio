---
title: "Forecasting student enrolment at the University of Ghana"
description: "I compared three growth models to find which best described 13 years of enrolment in the College of Basic and Applied Sciences."
date: "2026"
category: statistics
tags: ["R", "Excel", "Regression", "Forecasting"]
featured: true
image: "images/projects/cbas.jpg"
imageAlt: "CBAS enrolment rose from 4,905 students in 2012 to 12,547 in 2024"
---

## The planning question

How much teaching space will a growing college need? Enrolment at the College of Basic and Applied Sciences rose from 4,905 students in 2012 to 12,547 in 2024. Growth slowed in the later years, so extending the early trend could give planners a misleading picture.

## Comparing three models

For my final-year research, I used official University of Ghana enrolment statistics, Excel and R. I compared three assumptions about how the student population might grow.

- **Linear growth** adds a constant number of students each year.
- **Exponential growth** assumes a constant percentage increase.
- **Logistic growth** allows growth to slow as enrolment approaches an estimated upper limit.

I compared the models using R², adjusted R², root mean squared error, mean absolute error and mean absolute percentage error.

## What the results mean

The logistic model fit the historical data best. Its R² was 0.9604 and its root mean squared error was 586.36 students. The mean absolute error was 496 students, so the fitted enrolment figures differed from the observed counts by about 496 students on average.

## Using the model

The model gives planners a starting point for estimating demand for classrooms and staff. The fitted upper limit could change if the university expands facilities or changes admissions policy. I would compare each new intake with the forecast and update the model before using it for longer-term decisions.
