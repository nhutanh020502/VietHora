/**
 * Cấu hình Theme Lễ Hội cho VIEHORA TRAVEL
 * -----------------------------------------
 * Đổi giá trị `ACTIVE_SEASONAL_THEME` để bật / tắt giao diện theo mùa:
 *   - 'none' : Giao diện mặc định (tắt theme lễ hội)
 *   - 'noel' : Giao diện Giáng Sinh (tuyết rơi, đèn trang trí, tông xanh thông - đỏ - vàng)
 *   - (Sau này có thể mở rộng thêm 'tet', 'trung-thu', ...)
 */
export type SeasonalTheme = 'none' | 'noel';

export const ACTIVE_SEASONAL_THEME: SeasonalTheme = 'noel';
