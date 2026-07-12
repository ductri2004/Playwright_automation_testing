import { test, expect } from '@playwright/test';

test('Tìm kiếm bài viết về Việt Nam trên Wikipedia', async ({ page }) => {
  // Bước 1: Truy cập trang
  await page.goto('https://vi.wikipedia.org/');

  // Bước 2: Thêm .first() để giải quyết việc Wikipedia có nhiều ô tìm kiếm ẩn
  const searchInput = page.getByPlaceholder('Tìm kiếm trên Wikipedia').first();
  await searchInput.fill('Việt Nam');
  
  // Bước 3: Nhấn Enter
  await searchInput.press('Enter');

  // Bước 4: Kiểm tra kết quả
  const firstHeading = page.locator('h1#firstHeading');
  await expect(firstHeading).toHaveText('Việt Nam');
});