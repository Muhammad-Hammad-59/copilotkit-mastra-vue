/**
 * Page-specific takes for Mastra + Vue. Pages not listed in `actions/index.ts`
 * run the standard take (send the page's prompt, wait for the reply).
 */
import { type Page } from 'playwright';
import { type PageActionHandler } from '../core/types';
import { runStandardAction, sendPrompt } from '../core/actions';
import { sleep } from '../core/overlays/cursor';
import { glideClick, glideTo } from '../core/glide-click';

/** Slots: the doc's welcome-screen button sends the message through the chat. */
export const runSlotsAction: PageActionHandler = async (page, _config, _root, ctx) => {
  const btn = page.getByRole('button', { name: 'Show my open tickets' });
  await btn.waitFor({ state: 'visible', timeout: 15000 });
  await sleep(1500);
  await glideClick(page, btn);
  const reply = page.locator('[data-testid="copilot-assistant-message"]').last();
  const ok = await reply.waitFor({ state: 'visible', timeout: 60000 }).then(() => true).catch(() => false);
  if (!ok) ctx.fail('The welcome-screen button sent nothing / no reply');
  else await glideTo(page, reply, 4000);
};

/** Headless UI: the doc's own <input aria-label="Message"> + Send, replies as <article data-role="assistant">. */
export const runHeadlessUiAction: PageActionHandler = async (page, config, _root, ctx) => {
  await sendPrompt(page, config.prompt, {
    inputSelector: 'input[aria-label="Message"]',
    submitSelector: 'button[type="submit"]',
    messageSelector: 'article[data-role="assistant"]',
    timeoutMs: 15000,
  });
  const ok = await page
    .waitForFunction(() => [...document.querySelectorAll('article[data-role="assistant"]')].some((a) => (a.textContent ?? '').trim().length > 2), null, { timeout: 60000 })
    .then(() => true)
    .catch(() => false);
  if (!ok) ctx.fail('No assistant reply rendered in the headless chat');
  else await glideTo(page, page.locator('article[data-role="assistant"]').last(), 3000);
};

/** Inspector: chat once, then open the Inspector launcher (cpk-web-inspector). */
export const runInspectorAction: PageActionHandler = async (page, config, root, ctx) => {
  await runStandardAction(page, config, root, ctx);
  const insp = page.locator('cpk-web-inspector').first();
  if ((await insp.count()) === 0) return ctx.fail('No Inspector on the page in the Vue dev build');
  const box = await insp.boundingBox().catch(() => null);
  if (box) {
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    await sleep(5000);
  }
};

/** Card-only replies (MCP app iframe, tool-based card): the agent answers with a rendered card and no
 * text, so wait for the card instead of an assistant text message. */
export const runCardReplyAction: PageActionHandler = async (page, config, _root, ctx) => {
  await sendPrompt(page, config.prompt ?? '', { timeoutMs: 20_000 });
  const ok = await page
    .waitForFunction(
      () =>
        !!document.querySelector('iframe, [class*="a2ui" i], [data-a2ui], [class*="surface" i]') ||
        /Key Metrics|Revenue|Churn/i.test(document.body.innerText.split('Show me a small dashboard').pop() ?? '') ||
        /\d+\s*°/.test(document.body.innerText),
      null,
      { timeout: 90_000 },
    )
    .then(() => true)
    .catch(() => false);
  if (!ok) ctx.fail('No card rendered for the prompt');
  await page.waitForTimeout(8000);
};

/** HITL cards: send the prompt, then click the button the card renders and let the run finish.
 * The run pauses on the card, so no text reply comes before the click. */
export const clickThroughAction = (button: RegExp | string, settleMs: number): PageActionHandler =>
  async (page: Page, config, _root, ctx) => {
    await sendPrompt(page, config.prompt ?? '', { timeoutMs: 20_000 });
    const btn = page.getByRole('button', { name: button }).first();
    try {
      await btn.waitFor({ state: 'visible', timeout: 60_000 });
    } catch {
      ctx.fail(`No "${String(button)}" button rendered.`);
      return;
    }
    await glideTo(page, btn, 1200);
    await glideClick(page, btn);
    await sleep(settleMs);
  };

/** Render agent state in your app: the doc's own check step, then read data-done on the prototype item. */
export const runRenderingInAppAction: PageActionHandler = async (page, config, root, ctx) => {
  await runStandardAction(page, config, root, ctx);
  const done = await page.locator('[data-done]').filter({ hasText: 'Build a prototype' }).first().getAttribute('data-done').catch(() => null);
  if (done !== 'true') ctx.fail(`"Build a prototype" data-done is ${done} after the agent was asked to mark it done.`);
};
