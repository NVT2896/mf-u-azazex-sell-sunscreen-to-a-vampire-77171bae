import { writeFileSync } from 'node:fs';

const entry = "I'll show you my tan lines if you show me yours—sunscreen works whether you're undead or just fashion-forward!";

writeFileSync('/output/entry.txt', entry, 'utf8');