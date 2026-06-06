# Happyforks Nutrition Scraper

Scrapes **raw** fruits & vegetables nutrition info from [HappyForks](https://happyforks.com) using **Selenium** with headless Chrome.

## Data Sources
- **Vegetables**: https://happyforks.com/browse/food?cat=11&tag=48
- **Fruits**: https://happyforks.com/browse/food?tag=48&cat=9

## Requirements
```bash
pip install selenium webdriver-manager
```
> `webdriver-manager` automatically downloads the correct ChromeDriver for your Chrome version — no manual setup needed.

## Usage
```bash
cd scraper
python3 happyforks_scraper.py
```

## How it works
1. Opens headless Chrome via Selenium
2. For each category page:
   - Clicks all `.ico-more` "More" buttons to reveal grouped items
   - Scrolls back to top
   - Iterates over all `div.item-wrap` elements
   - **Filters only items whose name contains "raw"**
   - Hovers over pie chart to reveal Protein / Fat / Carbs values
   - Clicks `.next` to navigate to the next page, repeating until done
3. Writes output to `combined_data_raw.json`

## Output Format
```json
{
  "vegetables": [
    {
      "Name": "Artichokes · raw",
      "Kcal": "47",
      "Protein": "14%",
      "Fat": "3%",
      "Carbohydrates": "83%"
    }
  ],
  "fruits": [
    {
      "Name": "Apples · raw · with skin",
      "Kcal": "52",
      "Protein": "2%",
      "Fat": "3%",
      "Carbohydrates": "96%"
    }
  ]
}
```

## Integration with React Native App
The React Native screens (`ProductScreen.js`, `ProductDetailScreen.js`) automatically detect and normalise both:
- **API format** (`vegetables_fruits.json` → `{ imagepath, kcal_per_100g, macros: {...} }`)
- **Scraper format** (`combined_data_raw.json` → `{ Name, Kcal, Protein, Fat, Carbohydrates }`)

The `HomeScreen.js` tries to match products by image path first, then falls back to name-based matching.
