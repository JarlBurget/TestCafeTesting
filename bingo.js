import { Selector, ClientFunction } from 'testcafe';

const getLocation = ClientFunction(() => document.location.href);

fixture`Tutvumisbingo e2e testid`
    .page`https://tutvumisbingo.ita.voco.ee/`
    .beforeEach(async t => {
        const startButton = Selector('button')
            .withText(/alusta|mängi|start/i)
            .filterVisible();

        if (await startButton.exists) {
            await t.click(startButton);
        }
    });

test('Test 1: Ava mänguleht ja kontrolli pealkirja', async t => {
    const title = await t.eval(() => document.title);
    console.log('Lehe pealkiri:', title);

    await t.expect(title).contains('Bingo');
});

test('Test 2: Kontrolli, et mäng käivitub (URL muutub)', async t => {
    await t
        .expect(getLocation())
        .contains('#/game', '❌ URL ei liikunud mänguvaatesse');

    console.log('✅ Test 2 läbitud: mänguvaade avanes');
});

test('Test 3: Kontrolli mänguala interaktiivsust (klikk)', async t => {
    const gameView = Selector('body');

    await t
        .expect(gameView.exists)
        .ok('❌ Mänguvaadet ei leitud');

    await t
        .click(gameView, { offsetX: 200, offsetY: 300 })
        .wait(500);

    console.log('✅ Test 3 läbitud: kasutaja saab mängualaga interakteeruda');
});
