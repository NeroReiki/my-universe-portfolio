
import type { Project } from "../projectTypes";

// #region STAT STUDIO PROJECT

const imagePath = "/images/projects";

export const statStudioProject: Project = {
  slug: "stat-studio",

  title: "Stat Studio — Data Analytics Workspace",

  category: "Data Analytics",

  description:
    "An integrated statistical analytics platform built with React and R, combining data profiling, intelligent data cleaning, transformation, statistical modelling and prediction within a unified interactive workspace.",

  tools: [
    "React",
    "TypeScript",
    "Vite",
    "R",
    "Plumber API",
    "DuckDB",
    "Statistical Modelling",
    "Data Engineering",
    "Data Cleaning",
    "API Development",
  ],

  image: `${imagePath}/stat-studio-cover.png`,
  githubUrl: "https://github.com/NeroReiki/analytics-workspace",

  sections: [
    {
      title: "Project Overview",

      content:
        "Stat Studio is a self-developed full-stack analytics application designed to simplify the journey from raw datasets to meaningful statistical insights. It integrates data preparation, quality assessment, statistical analysis and predictive modelling into a single interactive workspace.",

      bullets: [
        "End-to-end analytical workflow.",
        "Interactive and user-friendly interface.",
        "R-powered statistical computing.",
        "Non-destructive data preparation.",
        "Designed for flexible dataset exploration.",
      ],
    },

    {
      title: "Problem Statement",

      content:
        "Traditional data analysis often involves switching between spreadsheets, programming environments and statistical software. This creates fragmented workflows and makes data cleaning, statistical method selection and result interpretation more challenging. Stat Studio was developed to bring these processes together.",
    },

    {
      title: "01 — Dataset Import",

      content:
        "Stat Studio provides a flexible data import interface supporting spreadsheet, delimited text and Parquet datasets. Users can select worksheets and initiate analysis without modifying their original source files.",

      bullets: [
        "Excel XLSX, XLS and XLSM support.",
        "CSV and TSV support.",
        "Parquet file support.",
        "Automatic worksheet detection.",
        "Preservation of original source files.",
      ],

      image: `${imagePath}/stat-studio-import.png`,
    },

    {
      title: "02 — Automated Data Profiling",

      content:
        "The profiling engine automatically identifies dataset dimensions, variable types, missing observations and duplicate records. Users can understand the structure and quality of their datasets before performing statistical analysis.",

      bullets: [
        "Automatic column type detection.",
        "Numerical, categorical and date variables.",
        "Missing value identification.",
        "Duplicate record detection.",
        "Interactive column inventory.",
      ],

      image: `${imagePath}/stat-studio-cover.png`,
    },

    {
      title: "03 — Descriptive Statistics",

      content:
        "The descriptive statistics module provides an organized overview of numerical distributions, categorical frequencies and date ranges. It allows users to explore the characteristics of individual variables before selecting more advanced analytical methods.",

      bullets: [
        "Mean and median.",
        "Standard deviation.",
        "Numerical distributions.",
        "Categorical frequency analysis.",
        "Valid and missing observations.",
        "Date range summaries.",
      ],

      image: `${imagePath}/stat-studio-statistics.png`,
    },

    {
      title: "04 — Intelligent Data Cleaning",

      content:
        "The data cleaning centre identifies potential data-quality issues and allows users to review affected records before applying corrections. All confirmed changes are applied to a working dataset while preserving the original source file.",

      bullets: [
        "Missing values.",
        "Duplicate records.",
        "Smart validation.",
        "Inconsistent text detection.",
        "Unusual values and outliers.",
        "Empty, constant and duplicate columns.",
        "User-defined validation rules.",
        "Change review and preparation history.",
      ],

      image: `${imagePath}/stat-studio-cleaning.png`,
    },

    {
      title: "05 — Data Transformation",

      content:
        "Stat Studio includes a dedicated transformation workspace that separates dataset preparation from statistical analysis. This allows users to prepare a working dataset while retaining access to its original structure and preparation history.",
    },

    {
      title: "06 — Statistical Analysis Engine",

      content:
        "The statistical analysis engine uses R to perform analytical calculations. Users can select suitable methods, configure variables and review statistical readiness information before running their analysis.",

      bullets: [
        "Descriptive statistics and distributions.",
        "Shapiro-Wilk normality test.",
        "Pearson, Spearman and Kendall correlation.",
        "Welch and paired samples t-tests.",
        "Mann-Whitney and Wilcoxon tests.",
        "Kruskal-Wallis test.",
        "Chi-square test.",
        "Fisher's exact test.",
        "Analysis of variance (ANOVA).",
        "Multiple linear regression.",
        "Classification and logistic regression.",
        "Exploratory time trend analysis.",
      ],

      image: `${imagePath}/stat-studio-analysis.png`,
    },

    {
      title: "07 — Model Interpretation and Prediction",

      content:
        "The modelling workspace allows users to examine fitted statistical models, review model assumptions and generate predictions using selected predictor values. Statistical explanations are designed to help users understand results and their limitations.",

      bullets: [
        "Model coefficients and significance.",
        "Overall model significance.",
        "Reference categories.",
        "Model performance and assumptions.",
        "Review of non-estimable coefficients.",
        "Interactive prediction inputs.",
        "Prediction intervals for supported models.",
        "Simple and Detailed statistical explanations.",
      ],

      image: `${imagePath}/stat-studio-prediction.png`,
    },

    {
      title: "08 — Large Dataset Demonstration",

      content:
        "Stat Studio was demonstrated using a synthetic dataset containing one million records and 16 variables. The application generated dataset profiles and identified multiple categories of potential data-quality issues, demonstrating its ability to explore larger datasets.",

      bullets: [
        "1,000,000 records loaded.",
        "16 variables profiled.",
        "7 numerical variables.",
        "8 categorical variables.",
        "1 date variable.",
        "1,750 missing cells identified.",
        "500 duplicate rows identified.",
        "1,050 smart validation findings.",
        "500,600 inconsistent text findings.",
        "16,130 unusual value findings.",
      ],
    },

    {
      title: "Technical Architecture",

      content:
        "Stat Studio follows a modular full-stack architecture. The React frontend handles user interactions and analytical result presentation, while an R-powered backend performs data processing and statistical computations through a Plumber REST API. DuckDB is incorporated into the data-processing architecture to support efficient analytical workflows.",

      bullets: [
        "Frontend — React, TypeScript and Vite.",
        "Backend — R statistical computing.",
        "API layer — Plumber REST API.",
        "Data processing — DuckDB.",
        "Statistical methods — R analytical packages.",
        "Local analytical workspace.",
      ],
    },

    {
      title: "Development Challenges",

      content:
        "The development of Stat Studio involved combining statistical accuracy, flexible dataset handling and application performance while maintaining an accessible user interface.",

      bullets: [
        "Supporting different dataset structures and formats.",
        "Handling large datasets efficiently.",
        "Maintaining statistical validity.",
        "Preserving original data during cleaning.",
        "Presenting complex statistical results clearly.",
        "Integrating frontend interactions with backend calculations.",
      ],
    },

    {
      title: "Future Development",

      content:
        "Stat Studio remains an evolving personal development project. Future improvements focus on performance optimization, expanded statistical capabilities and more accessible analytical workflows.",

      bullets: [
        "Additional performance benchmarking.",
        "Expanded statistical and machine learning methods.",
        "Enhanced analytical visualizations.",
        "Reusable project workflows.",
        "Deployment and accessibility improvements.",
      ],
    },

    {
      title: "Project Outcome",

      content:
        "Stat Studio demonstrates my ability to combine statistical knowledge, data engineering and software development into a practical analytical application. The project reflects my interest in building tools that make data analysis more efficient, transparent and accessible.",
    },
  ],
};

// #endregion
