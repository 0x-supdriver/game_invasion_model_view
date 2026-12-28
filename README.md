# game_invasion_model_view

公开的静态 3D 预览器，只含软件本身，不存放游戏资产。

- 直接打开本地 `.bbmodel`（立方体、层级、贴图、基础数值动画）和自包含 `.glb`，或一次打开模型目录。
- BBModel 非立方体网格、复杂 MoLang、特殊渲染和高阶动画暂不支持；可用 Blockbench 导出自包含 GLB 预览对应模型。
- 私有 GitHub 仓库可使用仅目标仓库 Contents: read-only 的 fine-grained token 浏览，无需复制到公开仓库。默认令牌只在页面内存，刷新即失效；仓库和分支保存在浏览器本地。仅在主动勾选「记住本设备」并成功连接后，才将只读令牌保存在 localStorage，下次自动连接；断开或取消勾选即清除该令牌。不要在公共设备启用：同域名的其他页面脚本也可能读取本地存储。不使用 Cookie、URL、第三方脚本或后端传递令牌；资产请求仅访问 api.github.com。不要使用可写或全仓库令牌。
- 手机支持触控旋转、缩放；网格、线框、BBModel 骨骼节点与简单动画切换。

## 开发

`npm ci --ignore-scripts && npm test && npm run build`，构建结果位于 `dist/`。可使用本地静态 HTTP 服务进行预览。

## 发布

GitHub Settings → Pages → Source: GitHub Actions。推送 main 后自动构建并部署，仅上传 dist/。

## PBR 预览

默认使用本地生成的工作室环境与物理材质光照，可切换原始贴图。GLB 使用其原生材质；BBModel 可配同目录的 `materials.pbr.json`（version: 1, textures 按贴图文件名索引），每个材质可指定 metalness、roughness、normalScale、ormMap（G=粗糙度，B=金属度）、normalMap（OpenGL 切线空间），PNG 与模型同目录。所有贴图走原有本地或 GitHub 只读路径。直接打开本地完整目录，或同时选择模型、描述 JSON 和贴图。未配置描述的模型使用普通非金属光照；这不是具体 Minecraft 光影资源包格式。
