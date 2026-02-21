import { Webtoon } from './types';
import fs from 'fs';
import path from 'path';

export function getWebtoons(): Webtoon[] {
    const filePath = path.join(process.cwd(), '..', 'data', 'webtoons.json');
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(fileContent);
}
