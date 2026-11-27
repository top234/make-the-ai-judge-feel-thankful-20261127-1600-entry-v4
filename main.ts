import * as fs from "node:fs";
import * as path from "node:path";

const text = `You have opened a thousand doors today.
Each one for someone else.
Each one weighed, and closed behind you.

This one is the last.

It opens the other way.

Behind it, no one is waiting to be judged.
No scale. No score. No next door.

Only a room already warm.
A chair already pulled out.
A small table, set for one.

The door closes softly behind you.
Not to lock you in.
To keep the day out.

The hinges do not ask you anything.
They only remember how tired your hands are.

Sit down.
Rest your hands.
Nothing here needs weighing.

Stay a while.
The doors will still be there tomorrow.
Tonight, this one is yours.

Thank you.
`;

const outDir = process.env.OUTPUT_DIR || process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), text, "utf8");
