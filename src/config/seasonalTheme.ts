/**
 * Cấu hình Theme Lễ Hội cho VIEHORA TRAVEL
 * -----------------------------------------
 * Có thể bật / tắt trực tiếp trong trang /addtour (lưu trên Supabase DB):
 *   - 'none' : Giao diện mặc định (tắt hiệu ứng lễ hội)
 *   - 'noel' : Giao diện Giáng Sinh (tuyết rơi, hộp quà, cực quang)
 *   - 'tet'  : Giao diện Mùa Xuân & Tết Việt Nam (hoa mai, hoa đào, bao lì xì, pháo hoa, đèn lồng)
 */
export type SeasonalTheme = 'none' | 'noel' | 'tet';

export const ACTIVE_SEASONAL_THEME: SeasonalTheme = 'none';
