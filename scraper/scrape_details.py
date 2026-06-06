import json
import requests
from bs4 import BeautifulSoup
from concurrent.futures import ThreadPoolExecutor, as_completed
import time
import os

def scrape_detail(item, category_name):
    url = item.get("detail_url")
    if not url:
        return None
    
    retries = 4
    delay = 2
    
    for attempt in range(retries):
        try:
            # Add a small delay between requests to be gentle
            time.sleep(0.5)
            r = requests.get(url, timeout=15, headers={"User-Agent": "Mozilla/5.0"})
            
            if r.status_code == 503:
                print(f"[503] Rate limited on {url}, retrying in {delay}s... (Attempt {attempt+1}/{retries})")
                time.sleep(delay)
                delay *= 2
                continue
                
            if r.status_code != 200:
                print(f"Failed to fetch {url}: status {r.status_code}")
                return None
            
            soup = BeautifulSoup(r.text, 'html.parser')
            
            # 1. Image
            image_url = None
            img_tag = soup.select_one("div.product-image figure.img-a img")
            if img_tag:
                img_src = img_tag.get("src")
                if img_src:
                    img_src_large = img_src.replace("/prod/m/", "/prod/l/").replace("/prod/s/", "/prod/l/")
                    image_url = "https://happyforks.com" + img_src_large
            
            # 2. License
            license_url = None
            lic_tag = soup.select_one("div.footer-a a[href*='wiki']")
            if not lic_tag:
                lic_tag = soup.select_one("div.footer-a a")
            if lic_tag:
                license_url = lic_tag.get("href")
                
            # 3. Calorie Breakdown
            calorie_breakdown = {}
            legend_lis = soup.select("div.chart-pie-legend ul li")
            for li in legend_lis:
                text = li.text.strip()
                if "Protein:" in text:
                    parts = text.split("Protein:")[-1].strip().split("%")
                    pct = parts[0].strip() + "%"
                    kcal = parts[1].strip() if len(parts) > 1 else ""
                    calorie_breakdown["protein"] = {"pct": pct, "kcal": kcal}
                elif "Fat:" in text:
                    parts = text.split("Fat:")[-1].strip().split("%")
                    pct = parts[0].strip() + "%"
                    kcal = parts[1].strip() if len(parts) > 1 else ""
                    calorie_breakdown["fat"] = {"pct": pct, "kcal": kcal}
                elif "Carbohydrates:" in text:
                    parts = text.split("Carbohydrates:")[-1].strip().split("%")
                    pct = parts[0].strip() + "%"
                    kcal = parts[1].strip() if len(parts) > 1 else ""
                    calorie_breakdown["carbs"] = {"pct": pct, "kcal": kcal}
                    
            # 4. Nutrients by category
            nutrients = {}
            sections = soup.select("section.info-list-a")
            for sec in sections:
                h3 = sec.find("h3")
                if not h3:
                    continue
                cat_title = h3.text.strip()
                nutrients[cat_title] = []
                
                lis = sec.select("ul li")
                for li in lis:
                    is_sub = "sub" in li.get("class", [])
                    h4 = li.find("h4")
                    val_p = li.find("p", class_="values")
                    
                    if h4 and val_p:
                        n_name = h4.text.strip()
                        n_val = val_p.text.strip()
                        
                        pct_span = li.select_one("span.chart span.value")
                        n_pct = pct_span.text.strip() if pct_span else None
                        
                        nutrients[cat_title].append({
                            "name": n_name,
                            "value": n_val,
                            "pct": n_pct,
                            "is_sub": is_sub
                        })
            
            # 5. Build output
            detail_data = {
                "id": item.get("id"),
                "name": item.get("name"),
                "category": category_name,
                "kcal_per_100g": item.get("kcal_per_100g"),
                "macros": item.get("macros"),
                "image_url": image_url or item.get("image_url"),
                "detail_url": url,
                "license_url": license_url,
                "calorie_breakdown": calorie_breakdown,
                "nutrients": nutrients
            }
            print(f"Successfully scraped: {item.get('name')}")
            return detail_data
            
        except Exception as e:
            print(f"Error scraping {url}: {e}")
            time.sleep(delay)
            delay *= 2
            
    print(f"Failed to scrape after multiple retries: {url}")
    return None

def main():
    detailed_file = "scraper/nutrition_detailed.json"
    results = {"fruits": [], "vegetables": []}
    scraped_urls = set()
    
    # Load already scraped items if the file exists
    if os.path.exists(detailed_file):
        try:
            with open(detailed_file, "r") as f:
                existing_data = json.load(f)
                results["fruits"] = existing_data.get("fruits", [])
                results["vegetables"] = existing_data.get("vegetables", [])
                
                for item in results["fruits"]:
                    if item.get("detail_url"):
                        scraped_urls.add(item["detail_url"])
                for item in results["vegetables"]:
                    if item.get("detail_url"):
                        scraped_urls.add(item["detail_url"])
                        
            print(f"Loaded {len(scraped_urls)} already scraped items from cache.")
        except Exception as e:
            print(f"Could not load cache: {e}")

    with open("scraper/nutrition_data.json", "r") as f:
        data = json.load(f)
        
    all_tasks = []
    
    for item in data.get("fruits", []):
        url = item.get("detail_url")
        if url not in scraped_urls:
            all_tasks.append((item, "fruits"))
    for item in data.get("vegetables", []):
        url = item.get("detail_url")
        if url not in scraped_urls:
            all_tasks.append((item, "vegetables"))
        
    if not all_tasks:
        print("All items are already scraped!")
        return
        
    print(f"Starting detail scraping for remaining {len(all_tasks)} items...")
    
    start_time = time.time()
    # Use fewer workers to avoid triggering 503 limits
    with ThreadPoolExecutor(max_workers=4) as executor:
        futures = {executor.submit(scrape_detail, item, cat): (item, cat) for item, cat in all_tasks}
        
        for future in as_completed(futures):
            item, cat = futures[future]
            res = future.result()
            if res:
                results[cat].append(res)
                # Save dynamically after each item to prevent progress loss
                with open(detailed_file, "w") as f:
                    json.dump(results, f, indent=4)
                
    end_time = time.time()
    print(f"Completed scraping in {end_time - start_time:.2f} seconds.")
    print(f"Total detailed items now: {len(results['fruits']) + len(results['vegetables'])}")

if __name__ == "__main__":
    main()
