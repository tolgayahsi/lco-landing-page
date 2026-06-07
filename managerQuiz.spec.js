const { test, expect } = require('@playwright/test');

test('LCO Manager Quiz - Tactical Violence Test (Mourinho Route)', async ({ page }) => {
  // Canlıya alınan sitenin URL'sine git
  await page.goto('https://tolgayahsi.github.io/lco-landing-page/');

  // Sayfanın yüklendiğini doğrula
  await expect(page).toHaveTitle(/Legendary Club Owner/);

  // Quiz bölümüne kaydır
  const quizSection = page.locator('#quiz');
  await quizSection.scrollIntoViewIfNeeded();

  // Testi Mourinho (The Special One) sonuçlanacak şekilde çöz
  // Not: Butonların test etiketlerini (data-testid) buna göre özel ayarlamıştık.
  
  // Soru 1
  await page.click('[data-testid="answer-M"]');
  await page.waitForTimeout(600); // UI geçiş animasyonunu bekle

  // Soru 2
  await page.click('[data-testid="answer-M"]');
  await page.waitForTimeout(600);

  // Soru 3
  await page.click('[data-testid="answer-M"]');
  await page.waitForTimeout(600);

  // Soru 4
  await page.click('[data-testid="answer-M"]');

  // Sonuç ekranının görünür olduğunu doğrula
  const resultContainer = page.locator('#quiz-result');
  await expect(resultContainer).toBeVisible({ timeout: 2000 });

  // Çıkan sonucun "José Mourinho" olduğunu doğrula (Otomasyon başarıyla tamamlandı)
  const managerName = page.locator('#r-name');
  await expect(managerName).toHaveText('José Mourinho');
  
  console.log('✅ Test Passed: "The Special One" result verified successfully.');
});
