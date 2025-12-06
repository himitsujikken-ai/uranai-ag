import re
import json
import os

def extract_data():
    with open('temp_source.html', 'r', encoding='utf-8') as f:
        content = f.read()

    # Regex to find ichingData
    # Look for: const ichingData = [...];
    # We need to handle the fact that it might be multiline
    iching_match = re.search(r'const ichingData = (\[.*?\]);', content, re.DOTALL)
    gods_match = re.search(r'const godsData = (\[.*?\]);', content, re.DOTALL)

    if iching_match:
        iching_json_str = iching_match.group(1)
        # The JS object keys might not be quoted (k: "val"). JSON requires quoted keys ("k": "val").
        # We can try to use a simple node script to output it as proper JSON, or fix it with regex.
        # Let's simple regex fix: replace " word:" with " "word":"
        # key pattern: \s*(\w+):
        
        # Actually simplest is to just write the JS content to the TS file directly as it is valid TS/JS.
        # "export const ichingData = [...]"
        
        with open('src/data/iching.ts', 'w', encoding='utf-8') as f:
            f.write("export const ichingData = " + iching_json_str + ";\n")
            print("Extracted iching.ts")

    if gods_match:
        gods_json_str = gods_match.group(1)
        with open('src/data/gods.ts', 'w', encoding='utf-8') as f:
            f.write("export const godsData = " + gods_json_str + ";\n")
            print("Extracted gods.ts")

if __name__ == "__main__":
    extract_data()
