// Set PLAYWRIGHT_MODULE and CHROMIUM_EXECUTABLE to use an existing local browser runtime.
import assert from 'node:assert/strict';

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE, args: ['--mute-audio'] });
try {
    const page = await browser.newPage({ viewport: { width: 1120, height: 760 } });
    const errors = [];
    page.on('pageerror', err => errors.push(err.message));
    await page.goto(process.env.PAGE_URL || new URL('../index.html', import.meta.url).href);
    await page.locator('#info-btn').click();
    await page.getByText('Ambient work loosely based on the growth and life cycle of trees.', {exact:true}).waitFor();
    await page.locator('#info-close').click();
    await page.mouse.click(360,410);
    await page.waitForFunction(() => hasStarted && audioCtx?.state === 'running');
    await page.keyboard.press('p');
    const plant = await page.evaluate(() => getScreenCoords(-0.35, 0.74));
    const before = await page.evaluate(() => trees.length);
    await page.mouse.click(plant.x, plant.y, {delay:100});
    await page.waitForFunction(n => trees.length > n && trees.some(t=>t.root.progress > 0), before);
    if (!await page.evaluate(() => isMuted)) await page.keyboard.press('m');
    await page.locator('#pause-btn').click();
    await page.waitForFunction(() => isPaused && isMuted);
    const result = await page.evaluate(() => {
        const originalTrees = trees;
        const random = Math.random;
        let seed = 42;
        const resetSeed = () => {
            seed = 42;
            Math.random = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
        };
        try {
            trees = [];
            resetSeed();
            const sample = new InkTree(0, 0.65);
            updateTree(sample.root, 1000, sample);
            sample.state = 'resting';
            const crown = getTreeMetrics(sample);
            function fork(side, changes = {}) {
                resetSeed();
                const tree = new InkTree(0, 0.65);
                const angle = tree.root.angle;
                const tip = tree.root.getEnd(1);
                const reach = crown.canopyWidth * 0.55 + tree.root.length * 0.65;
                // Use the same developed canopy, mirrored about the tip in every trial.
                const neighbor = { ...sample, metrics: { ...crown, canopyCenterX: tip.x + side * reach * 0.33 }, ...changes };
                trees = side ? [neighbor, tree] : [tree];
                updateTree(tree.root, tree.root.length, tree);
                if (tree.root.angle !== angle) throw new Error('Established trunk moved');
                return tree.root.children[0].angle;
            }
            return {
                open: fork(0), left: fork(-1), right: fork(1), far: fork(8),
                otherDepth: fork(1, {z:0.1}), faded: fork(1, {state:'fading'}),
                small: fork(1, {root:{children:[]}}),
            };
        } finally {
            trees = originalTrees;
            Math.random = random;
        }
    });
    assert(result.left > result.open + 0.05, 'A left crown should turn the next shoot right');
    assert(result.right < result.open - 0.05, 'A right crown should turn the next shoot left');
    for (const key of ['far','otherDepth','faded','small']) assert.equal(result[key],result.open);
    await page.locator('#pause-btn').click();
    await page.waitForFunction(() => !isPaused);
    assert.deepEqual(errors, []);
    console.log('Normal start, audio, planting, pause, resume, and mirrored crown checks passed.');
    console.log('New leader angle against open ground (degrees)', {
        neighborOnLeft: +(180 * (result.left-result.open)/Math.PI).toFixed(2),
        neighborOnRight: +(180 * (result.right-result.open)/Math.PI).toFixed(2),
    });
} finally { await browser.close(); }
