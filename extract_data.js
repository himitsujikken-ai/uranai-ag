import fs from 'fs';

const content = fs.readFileSync('temp_source.html', 'utf-8');

// Regex to find data
const ichingMatch = content.match(/const ichingData = (\[.*?\]);/s);
const godsMatch = content.match(/const godsData = (\[.*?\]);/s);

if (ichingMatch && ichingMatch[1]) {
    const data = ichingMatch[1];
    // Write as TS
    const tsContent = `export interface IchingItem { k: string; r: string; d: string; }\n\nexport const ichingData: IchingItem[] = ${data};\n`;
    fs.writeFileSync('src/data/iching.ts', tsContent);
    console.log('Extracted iching.ts');
} else {
    console.log('Failed to find ichingData');
}

if (godsMatch && godsMatch[1]) {
    const data = godsMatch[1];
    const tsContent = `export interface GodItem { n: string; r: string; d: string; }\n\nexport const godsData: GodItem[] = ${data};\n`;
    fs.writeFileSync('src/data/gods.ts', tsContent);
    console.log('Extracted gods.ts');
} else {
    console.log('Failed to find godsData');
}
