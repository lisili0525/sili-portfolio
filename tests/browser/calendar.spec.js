import { test, expect } from '@playwright/test';

test('life calendar turns at the top, supports interruption, drag, reduced motion and reopening',async({page},info)=>{
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('/');
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.getByRole('button',{name:'Explore',exact:true}).click();
  await page.locator('#destinations').getByRole('button',{name:'Pages on the calendar',exact:true}).click();
  const calendar=page.getByRole('region',{name:'Life calendar'});
  await expect(calendar).toBeVisible();
  await expect(page.getByRole('heading',{name:'A new chapter in New Jersey',exact:true})).toBeVisible();
  const next=page.getByRole('button',{name:'Next',exact:true}),prev=page.getByRole('button',{name:'Previous',exact:true});
  await expect(prev).toBeDisabled();
  await page.screenshot({path:`tmp/calendar/${info.project.name}-first.png`});
  await next.click();await next.click();
  await expect(page.getByRole('heading',{name:'Finding my place at Madison',exact:true})).toBeVisible();
  await page.screenshot({path:`tmp/calendar/${info.project.name}-madison.png`});
  await page.emulateMedia({reducedMotion:'no-preference'});
  await next.click();
  await expect(page.locator('.calendar-turn')).toBeVisible();
  await page.waitForTimeout(400);
  const towardViewer=await page.locator('.calendar-turn>.calendar-leaf-segment').first().evaluate(el=>{
    const matrix=new DOMMatrix(getComputedStyle(el).transform);
    return new DOMPoint(0,el.clientHeight,0).matrixTransform(matrix).z;
  });
  expect(towardViewer).toBeGreaterThan(0);
  const bends=await page.locator('.calendar-turn .calendar-leaf-segment').evaluateAll(elements=>elements.map(el=>getComputedStyle(el).transform));
  expect(bends).toHaveLength(18);expect(new Set(bends).size).toBeGreaterThan(5);
  await page.screenshot({path:`tmp/calendar/${info.project.name}-turn.png`});
  await next.click();
  await expect(page.getByRole('heading',{name:'Graduating from UW–Madison',exact:true})).toBeVisible();
  await expect(page.locator('.calendar-turn')).toHaveCount(0);
  // A short upward drag returns to its original page.
  const handle=await page.locator('.calendar-drag').boundingBox();
  await page.mouse.move(handle.x+handle.width/2,handle.y+10);await page.mouse.down();await page.mouse.move(handle.x+handle.width/2,handle.y-15,{steps:4});await expect(page.locator('.calendar-turn')).toBeVisible();await page.mouse.up();
  await expect(page.locator('.calendar-turn')).toHaveCount(0);
  await expect(page.getByRole('heading',{name:'Graduating from UW–Madison',exact:true})).toBeVisible();
  // A committed upward drag turns the page.
  const box=await page.locator('.calendar-drag').boundingBox();
  await page.mouse.move(box.x+box.width/2,box.y+10);await page.mouse.down();await page.mouse.move(box.x+box.width/2,box.y-180,{steps:12});await expect(page.locator('.calendar-turn')).toBeVisible();await page.screenshot({path:`tmp/calendar/${info.project.name}-held-curl.png`});await page.mouse.up();
  await expect(page.locator('.calendar-turn')).toHaveCount(0);
  await expect(next).toBeDisabled();
  await prev.click();await expect(page.locator('.calendar-turn')).toHaveCount(0);
  await calendar.focus();await page.keyboard.press('ArrowUp');
  await page.emulateMedia({reducedMotion:'reduce'});
  await expect(page.getByRole('heading',{name:'Building reliability at Artify',exact:true})).toBeVisible();
  await expect(next).toBeDisabled();
  await prev.click();
  await page.getByRole('button',{name:'Close and return to the room'}).click();
  await expect(page.getByRole('button',{name:'Explore',exact:true})).toBeFocused();
  await page.getByRole('button',{name:'Explore',exact:true}).click();
  await page.locator('#destinations').getByRole('button',{name:'Pages on the calendar',exact:true}).click();
  await expect(page.getByRole('heading',{name:'Graduating from UW–Madison',exact:true})).toBeVisible();
  const geometry=await calendar.evaluate(el=>({width:el.getBoundingClientRect().width,screen:innerWidth,paragraphs:el.querySelectorAll('.calendar-page-content p').length}));
  expect(geometry.width).toBeLessThanOrEqual(geometry.screen);expect(geometry.paragraphs).toBe(1);
  await page.keyboard.press('Escape');await expect(page.getByRole('dialog')).not.toBeVisible();
  expect(errors).toEqual([]);
});

test('all six paragraphs fit readable calendar pages',async({page},info)=>{
  await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');
  await page.getByRole('button',{name:'Explore',exact:true}).click();
  await page.locator('#destinations').getByRole('button',{name:'Pages on the calendar',exact:true}).click();
  await expect(page.locator('.life-calendar')).toBeVisible();
  for(let i=0;i<6;i++){
    const image=page.locator('.calendar-page-content .calendar-art');
    await image.evaluate(el=>el.decode());
    const ratio=await image.evaluate(el=>({source:el.naturalWidth/el.naturalHeight,display:el.clientWidth/el.clientHeight,fit:getComputedStyle(el).objectFit}));
    expect(Math.abs(ratio.source-2.4)).toBeLessThan(.03);
    expect(Math.abs(ratio.display-2.4)).toBeLessThan(.03);expect(ratio.fit).toBe('cover');
    const copy=page.locator('.calendar-page-content .calendar-copy');
    const fits=await copy.evaluate(el=>{const p=el.querySelector('p').getBoundingClientRect(),nav=document.querySelector('.calendar-navigation').getBoundingClientRect();return {bottom:p.bottom,limit:nav.top,font:parseFloat(getComputedStyle(el.querySelector('p')).fontSize)};});
    expect(fits.font).toBeGreaterThanOrEqual(16);expect(fits.bottom).toBeLessThanOrEqual(fits.limit);
    if(i===3)await page.screenshot({path:`tmp/calendar/${info.project.name}-research.png`});
    if(i<5)await page.getByRole('button',{name:'Next',exact:true}).click();
  }
});
