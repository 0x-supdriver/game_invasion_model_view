# game_invasion_model_view

公开的静态 3D 预览器，只含软件本身，不存放游戏资产。

- 直接打开本地 `.bbmodel`（立方体、层级、贴图、基础数值动画）和自包含 `.glb`，或一次打开模型目录。
- BBModel 非立方体网格、复杂 MoLang、特殊渲染和高阶动画暂不支持；可用 Blockbench 导出自包含 GLB 预览对应模型。
- 私有 GitHub 仓库可使用仅目标仓库 Contents: read-only 的 fine-grained token 浏览，无需复制到公开仓库。令牌只在页面内存，不使用 URL、持久存储、第三方脚本或后端；刷新即失效。资产请求仅访问 api.github.com。不要使用可写或全仓库令牌。
- 手机支持触控旋转、缩放；网格、线框、BBModel 骨骼节点与简单动画切换。

## 开发

`npm ci --ignore-scripts && npm test && npm run build`，构建结果位于 `dist/`。可使用本地静态 HTTP 服务进行预览。

## 发布

GitHub Settings → Pages → Source: GitHub Actions。推送 main 后自动构建并部署，仅上传 dist/。
