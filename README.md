
# Gole Number System – Real Dataset Space Analysis

## 1. Project Overview

This project analyses how much text width the Gole Number System
can save when representing numerical values from a real-world dataset.

The NIFTY50 historical stock market dataset was used for this analysis.

## 2. Dataset Information

- Dataset: NIFTY50_all.csv
https://www.kaggle.com/datasets/rohanrao/nifty50-stock-market-data?utm_source=chatgpt.com
- Total rows: 235,192
- Numerical columns: 12
- Total numerical cells: 2,822,304
- Non-missing numerical values: 2,675,302
- Unique numerical values: 922,231

## 3. Tools and Technologies

- Python
- JavaScript
- Pandas 2.2.3
- Matplotlib 3.10.0
- Pillow 13.0.0
- Gole Core 1.0.0
- Gole Fonts 1.0.2

No official Python package was used for Gole conversion.
The official JavaScript package @gole-number-system/gole-core
was used for conversion.

## 4. Font Measurement

- Normal font: Liberation Sans Regular
- Gole font: GoleStandard PUA
- Font size: 16 px

Both fonts were measured using Pillow.

## 5. Main Results

- Overall text-width reduction: 30.12%
- Highest savings: Volume – 45.11%
- Lowest savings: Open – 19.67%
- Total Gole glyphs required: 9,979,785

## 6. Important Limitations

- Results depend on the selected fonts and font size.
- This analysis measures rendered text width, not CSV file size
  or actual disk-storage reduction.
- Missing numerical values were excluded.
- Decimal points were retained and were not counted as Gole glyphs.
- The Gole package's official conversion behaviour was used.

## 7. Licence and Attribution

Gole Number System™ by eSetu Solutions Pvt. Ltd.
https://esetu.in



