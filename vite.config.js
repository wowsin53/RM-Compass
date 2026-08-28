// 让 Vite 构建产物使用相对路径，从而兼容任意子路径（GitHub Pages 子路径部署、用户自定义域名、本地预览等场景）
// 同时不破坏现有 Vercel 根域名部署
export default {
  base: './'
}
